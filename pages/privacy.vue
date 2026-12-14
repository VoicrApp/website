<script setup lang="ts">
useSeo({
  title: 'Privacy Policy — Voicr',
  description: 'How the local-first Voicr 3 macOS app and voicr.pro handle data.',
})

const highlights = [
  { label: 'App processing', value: 'On your Mac' },
  { label: 'Voicr backend', value: 'None' },
  { label: 'Optional cloud AI', value: 'Your provider · Your key' },
]
</script>

<template>
  <LegalPageShell
    title="Privacy Policy"
    subtitle="Voicr 3 keeps your voice and content on your Mac. This policy explains the narrow exceptions you control."
    updated-at="August 1, 2026"
    :highlights="highlights"
  >
    <div class="principle-block">
      <strong>The short version</strong>
      <p>Voicr has no account system and no application backend. We do not receive your audio, transcripts, notes, history, snippets, rules, corrections, or prompts. Only if you choose a cloud AI provider does the relevant text go directly from your Mac to that provider, using your own API key or credentials. Audio is never sent.</p>
    </div>

    <section>
      <h2>1. Scope</h2>
      <p>This Privacy Policy explains how Voicr, operated by Aleksandr Shelestov PR JustOneDev ("we", "our", or "us"), handles information when you use the Voicr macOS application (the "App"), visit voicr.pro (the "Website"), or contact us for support.</p>
      <p>This policy applies to Voicr Desktop 3.0 and later versions that use the same local-first architecture.</p>
    </section>

    <section>
      <h2>2. Who We Are</h2>
      <p>We are the data controller for the limited Website and support information described below. We are not able to access content that remains only in the App on your Mac.</p>
      <div class="info-block">
        <strong>Aleksandr Shelestov PR JustOneDev</strong><br>
        Belgrade, Republic of Serbia<br>
        Email: <a href="mailto:a@shelestov.com">a@shelestov.com</a>
      </div>
    </section>

    <section>
      <h2>3. What Stays on Your Mac</h2>
      <p>Speech is transcribed on your Mac using a locally installed Whisper model or Apple's on-device Speech engine. Your microphone audio is not uploaded to us or to a cloud AI provider.</p>
      <p>Recordings, transcripts, notes, history, snippets, writing rules, corrections, preferences, and search data are stored locally on your Mac. We do not receive a copy and cannot view, recover, or delete this content for you.</p>
      <p>If you configure an AI engine, its API key or credentials are stored in the macOS Keychain. They are not sent to Voicr or JustOneDev.</p>
    </section>

    <section>
      <h2>4. When Text Can Leave Your Mac</h2>
      <p>AI rewriting is optional. Apple Intelligence and Ollama process text locally. You can also use Voicr without any AI engine, in which case the App inserts the raw on-device transcript.</p>
      <p>If you deliberately configure and select a cloud AI provider, the App sends the text needed for the requested rewrite, together with your instruction, directly to that provider. The request uses the API key, credentials, endpoint, and settings you supply. It is not routed through a Voicr server, and we do not receive a copy.</p>
      <p>The cloud provider's terms, privacy policy, retention practices, security, location, and charges apply to that processing. Review them before sending personal, confidential, or regulated information. You can stop future cloud processing by switching to a local engine, removing the provider, or using Voicr without AI.</p>
    </section>

    <section>
      <h2>5. Other App Network Connections</h2>
      <p>The App does not send your content to us. It makes only these product-related connections on its own:</p>
      <ul>
        <li>A daily request for a static version file to check whether an update is available.</li>
        <li>A speech-model download when you explicitly choose to download that model.</li>
      </ul>
      <p>Those services may receive ordinary technical request data, such as an IP address, user agent, requested file, and timestamp, as required to deliver and secure the file. These requests do not contain your audio, transcript, notes, or other App content.</p>
    </section>

    <section>
      <h2>6. Website and Support Data</h2>
      <p>The Website has no registration, account, payment, or authentication flow. It uses Plausible Analytics for cookie-free aggregate traffic measurement and Google Fonts to deliver its typography. Our Website hosting and content-delivery providers, Plausible, and Google may process ordinary technical request data such as an IP address, browser type, requested page or file, referrer, and timestamp to deliver and protect the Website and understand aggregate usage.</p>
      <p>If you email us, we receive the address, message, attachments, and any other information you choose to provide. We use it to respond to your request and maintain support records. Please do not send App content unless it is necessary and you are comfortable sharing it.</p>
      <p>We use this limited information for our legitimate interests in operating, securing, improving, and supporting the Website and App, and where necessary to take steps you request or comply with law. We do not sell personal data, build advertising profiles, or use it for behavioural advertising.</p>
    </section>

    <section>
      <h2>7. Retention, Security, and Transfers</h2>
      <p>App content remains on your Mac until you remove it using the App or macOS. Website logs, aggregate analytics, and support correspondence are retained only for as long as reasonably needed for delivery, security, support, record-keeping, and legal obligations.</p>
      <p>We use reasonable technical and organisational safeguards. You are responsible for protecting your Mac, macOS account, Keychain, local backups, and any third-party credentials you configure.</p>
      <p>Website service providers and any cloud AI provider you choose may process data in other countries. Their documentation explains where they process data and which transfer safeguards they use.</p>
    </section>

    <section>
      <h2>8. Your Rights</h2>
      <p>Depending on where you live, you may have rights to access, correct, erase, restrict, port, or object to our processing of personal data. Most App content must be managed directly on your Mac because we never receive it.</p>
      <p>To exercise a right concerning Website or support information, email <a href="mailto:a@shelestov.com">a@shelestov.com</a>. You may also lodge a complaint with the competent data-protection authority where you live.</p>
    </section>

    <section>
      <h2>9. Children</h2>
      <p>Voicr is not directed to children below the minimum age required by applicable law. We do not knowingly collect children's App content because the App has no content backend.</p>
    </section>

    <section>
      <h2>10. Changes and Contact</h2>
      <p>We may update this policy when the App, Website, or applicable requirements change. We will revise the date above and may provide an in-app or release-note notice for material changes.</p>
      <p>Questions about privacy can be sent to <a href="mailto:a@shelestov.com">a@shelestov.com</a>.</p>
    </section>
  </LegalPageShell>
</template>
