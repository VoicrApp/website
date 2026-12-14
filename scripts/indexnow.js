import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SITE_URL = 'https://voicr.pro';
const HOST = new URL(SITE_URL).host;
const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const OUTPUT_PUBLIC_DIR = path.join(__dirname, '..', '.output', 'public');
const SITEMAP_PATH = path.join(PUBLIC_DIR, 'sitemap.xml');
const STATE_PATH = path.join(__dirname, '..', 'indexnow.json');

const API_ENDPOINT = 'https://api.indexnow.org/indexnow';
// IndexNow rejects payloads above 10,000 URLs.
const BATCH_SIZE = 10000;
const KEY_FILE_RE = /^[0-9a-f]{32}\.txt$/;

function parseArgs(args) {
  const result = { dryRun: false, all: false };

  for (const arg of args) {
    if (arg === '--dry-run') {
      result.dryRun = true;
    } else if (arg === '--all') {
      result.all = true;
    } else {
      console.error(`❌ Unknown flag: ${arg}`);
      console.error('   Usage: npm run indexnow [-- --dry-run] [-- --all]');
      process.exit(1);
    }
  }

  return result;
}

// The key is public by design — engines fetch it to prove we own the host — so
// it lives in public/ under its own name rather than in .env. The filename is
// the only place it needs to persist; indexnow.json stays a pure url->date map.
function resolveKey() {
  const envKey = process.env.INDEXNOW_KEY;
  if (envKey) {
    if (!/^[0-9a-f]{32}$/i.test(envKey)) {
      console.error('❌ INDEXNOW_KEY must be 32 hex characters');
      process.exit(1);
    }
    return { key: envKey.toLowerCase(), created: false };
  }

  const existing = fs.readdirSync(PUBLIC_DIR).filter(f => KEY_FILE_RE.test(f));
  if (existing.length > 1) {
    console.error(`❌ Multiple IndexNow key files in public/: ${existing.join(', ')}`);
    console.error('   Delete all but one so the key served is unambiguous.');
    process.exit(1);
  }
  if (existing.length === 1) {
    return { key: existing[0].replace('.txt', ''), created: false };
  }

  return { key: crypto.randomBytes(16).toString('hex'), created: true };
}

function writeKeyFile(key) {
  const targets = [PUBLIC_DIR];
  if (fs.existsSync(OUTPUT_PUBLIC_DIR)) targets.push(OUTPUT_PUBLIC_DIR);
  for (const dir of targets) {
    fs.writeFileSync(path.join(dir, `${key}.txt`), key);
  }
  return targets.length;
}

function decodeEntities(value) {
  return value
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&');
}

// Reads URLs from the sitemap rather than re-deriving routes, so new pages are
// picked up automatically. Both <loc> values and hreflang <xhtml:link> alternates
// count — alternates are how localized variants get submitted when they are not
// listed as their own <loc>.
function extractSitemapUrls(xml) {
  const found = [];

  for (const match of xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)) {
    found.push(decodeEntities(match[1]));
  }

  for (const match of xml.matchAll(/<xhtml:link\b[^>]*>/g)) {
    const tag = match[0];
    if (!/\brel\s*=\s*["']alternate["']/.test(tag)) continue;
    const href = tag.match(/\bhref\s*=\s*["']([^"']+)["']/);
    if (href) found.push(decodeEntities(href[1]));
  }

  const onHost = [];
  let offHost = 0;
  for (const url of found) {
    try {
      if (new URL(url).host === HOST) onHost.push(url);
      else offHost += 1;
    } catch {
      offHost += 1;
    }
  }

  return { urls: [...new Set(onHost)].sort(), offHost };
}

function loadState(force) {
  if (force || !fs.existsSync(STATE_PATH)) return {};
  try {
    return JSON.parse(fs.readFileSync(STATE_PATH, 'utf-8'));
  } catch (error) {
    console.error(`❌ Could not parse ${path.basename(STATE_PATH)}: ${error.message}`);
    console.error('   Fix or delete it, then re-run.');
    process.exit(1);
  }
}

// Sorted keys keep git diffs to just the URLs that were actually submitted.
function saveState(state) {
  const sorted = {};
  for (const url of Object.keys(state).sort()) sorted[url] = state[url];
  fs.writeFileSync(STATE_PATH, `${JSON.stringify(sorted, null, 2)}\n`);
}

function explainStatus(status, keyLocation) {
  switch (status) {
    case 400:
      return 'Bad request — the payload or key format was rejected. The key must be 8–128 hex characters.';
    case 403:
      return `Forbidden — engines could not verify ${keyLocation}. The file must serve the key as plain text from the live site.`;
    case 422:
      return `Unprocessable — the URLs do not all belong to ${HOST}, or they do not match the key at ${keyLocation}.`;
    case 429:
      return 'Rate limited — too many submissions in a short window. Wait and re-run; already-submitted URLs are recorded and will be skipped.';
    default:
      return `Unexpected response (HTTP ${status}).`;
  }
}

// A missing or undeployed key file is the most common failure, and the API
// answers it with a bare 403. Checking first turns that into a real message.
async function verifyKeyLocation(keyLocation, key) {
  let response;
  try {
    response = await fetch(keyLocation);
  } catch (error) {
    console.error(`❌ Could not reach ${keyLocation}: ${error.message}`);
    return false;
  }

  if (!response.ok) {
    console.error(`❌ ${keyLocation} returned HTTP ${response.status}`);
    console.error('   The key file is not live yet. Commit it and deploy, then re-run.');
    return false;
  }

  const body = (await response.text()).trim();
  if (body !== key) {
    console.error(`❌ ${keyLocation} served an unexpected value.`);
    console.error(`   Expected: ${key}`);
    console.error(`   Got:      ${body.slice(0, 80) || '(empty)'}`);
    console.error('   The deployed key file is stale — deploy the current one, then re-run.');
    return false;
  }

  return true;
}

async function submitBatch(urls, key, keyLocation) {
  const response = await fetch(API_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key,
      keyLocation,
      urlList: urls,
    }),
  });

  // 200 = accepted, 202 = accepted pending key validation. Both mean success.
  if (response.status === 200 || response.status === 202) return;

  throw new Error(explainStatus(response.status, keyLocation));
}

async function submitUrls(args) {
  if (!fs.existsSync(SITEMAP_PATH)) {
    console.error(`❌ No sitemap at ${SITEMAP_PATH}`);
    console.error('   Run `npm run sitemap` first.');
    process.exit(1);
  }

  const { key, created } = resolveKey();
  const keyLocation = `${SITE_URL}/${key}.txt`;
  const keyFilePath = path.join(PUBLIC_DIR, `${key}.txt`);

  if (!fs.existsSync(keyFilePath)) {
    const written = writeKeyFile(key);
    console.log(`🔑 ${created ? 'Generated' : 'Restored'} key file: public/${key}.txt (${written} location(s))`);
    console.log('   Commit this file — engines must fetch it to verify ownership.');
  }

  const { urls, offHost } = extractSitemapUrls(fs.readFileSync(SITEMAP_PATH, 'utf-8'));
  if (offHost > 0) {
    console.log(`ℹ️  Skipped ${offHost} sitemap URL(s) not on ${HOST}`);
  }
  if (urls.length === 0) {
    console.error(`❌ Sitemap contained no URLs on ${HOST}`);
    process.exit(1);
  }

  const state = loadState(args.all);
  const pending = urls.filter(url => !state[url]);

  console.log(`📄 Sitemap: ${urls.length} URL(s) on ${HOST}`);
  console.log(`📬 To submit: ${pending.length}${args.all ? ' (--all: ignoring previous submissions)' : ` (${urls.length - pending.length} already submitted)`}`);

  if (pending.length === 0) {
    console.log('✅ Nothing new to submit.');
    return;
  }

  if (args.dryRun) {
    for (const url of pending) console.log(`   ${url}`);
    console.log(`🔍 Dry run — no API call made. ${pending.length} URL(s) would go to ${API_ENDPOINT}`);
    console.log(`   keyLocation: ${keyLocation}`);
    return;
  }

  if (!(await verifyKeyLocation(keyLocation, key))) {
    process.exit(1);
  }
  console.log(`✅ Verified keyLocation: ${keyLocation}`);

  const batches = [];
  for (let i = 0; i < pending.length; i += BATCH_SIZE) {
    batches.push(pending.slice(i, i + BATCH_SIZE));
  }

  const submittedAt = new Date().toISOString();
  let submitted = 0;

  for (const [index, batch] of batches.entries()) {
    try {
      await submitBatch(batch, key, keyLocation);
    } catch (error) {
      // Persist what already landed so a re-run resumes instead of resubmitting.
      if (submitted > 0) saveState(state);
      console.error(`❌ Batch ${index + 1}/${batches.length} failed: ${error.message}`);
      if (submitted > 0) {
        console.error(`   Recorded the ${submitted} URL(s) that did land — re-run to submit the rest.`);
      }
      process.exit(1);
    }

    for (const url of batch) state[url] = submittedAt;
    submitted += batch.length;
    if (batches.length > 1) {
      console.log(`   Batch ${index + 1}/${batches.length}: ${batch.length} URL(s) accepted`);
    }
  }

  saveState(state);
  console.log(`✅ Submitted ${submitted} URL(s) to IndexNow`);
  console.log(`   Commit ${path.basename(STATE_PATH)} so these are not resubmitted.`);
}

const args = parseArgs(process.argv.slice(2));

submitUrls(args);
