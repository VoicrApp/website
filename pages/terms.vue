<script setup lang="ts">
useSeo({
  title: 'Terms of Use — Voicr',
  description: 'Terms governing the free, local-first Voicr 3 macOS app and voicr.pro.',
})

const highlights = [
  { label: 'Voicr 3.0', value: 'Free to use' },
  { label: 'Account', value: 'Not required' },
  { label: 'Requirements', value: 'macOS 14+ · Apple Silicon' },
]
</script>

<template>
  <LegalPageShell
    title="Terms of Use"
    subtitle="The terms for using the free, local-first Voicr 3 app and the Voicr website."
    updated-at="December 14, 2026"
    :highlights="highlights"
  >
    <div class="principle-block">
      <strong>The important part</strong>
      <p>Voicr 3 works without an account, subscription, usage meter, or Voicr backend. Your content stays on your Mac unless you choose a cloud AI provider. In that case, the relevant text goes directly to that provider using your own credentials; audio is never sent.</p>
    </div>

    <section>
      <h2>1. Agreement</h2>
      <p>These Terms of Use ("Terms") govern your use of the Voicr macOS application (the "App") and voicr.pro (the "Website"), operated by Aleksandr Shelestov PR JustOneDev ("we", "our", or "us"). By downloading, installing, or using the App or Website, you agree to these Terms.</p>
      <p>If you do not agree, do not use the App or Website.</p>
    </section>

    <section>
      <h2>2. What Voicr Provides</h2>
      <p>Voicr 3.0 is a free macOS utility for on-device dictation, voice notes, and text rewriting. It does not require registration and does not include a Voicr account, subscription, word limit, or cloud content service.</p>
      <p>Transcription runs on your Mac. AI rewriting is optional: you may use Apple Intelligence or Ollama locally, configure a supported cloud provider with your own credentials, or use no AI engine and insert the raw transcript.</p>
      <p>Voicr 3 requires macOS 14 or later and an Apple Silicon Mac. Individual engines and features may have additional system requirements.</p>
    </section>

    <section>
      <h2>3. Licence</h2>
      <p>The App is open source. Its source code is published at <a href="https://github.com/VoicrApp/voicr">github.com/VoicrApp/voicr</a> under the MIT License, which governs your use, copying, modification, and distribution of that code. The Voicr name, logo, and app icon are not covered by the MIT License; the project's <a href="https://github.com/VoicrApp/voicr/blob/master/TRADEMARKS.md">trademark notes</a> explain how they may be used.</p>
      <p>You may not interfere with the App or Website, use them to violate law or another person's rights, or falsely represent that you are affiliated with Voicr.</p>
    </section>

    <section>
      <h2>4. Your Content and Responsibilities</h2>
      <p>You retain ownership of your recordings, transcripts, notes, history, snippets, rules, corrections, prompts, and other content. We do not claim ownership of it and, while it remains on your Mac, we cannot access it.</p>
      <p>You are responsible for the content you record or process, for having any permissions or consents required to record speech or process another person's information, and for complying with applicable law and the rights of others.</p>
      <p>You must review transcription, translation, and AI output before using or sharing it. You are also responsible for securing your Mac, local backups, Keychain, and any API keys or credentials you add to the App.</p>
    </section>

    <section>
      <h2>5. Local and Cloud AI Engines</h2>
      <p>Apple Intelligence and Ollama can process text locally. If you configure a cloud AI provider and request a rewrite, you authorise the App to send the relevant text and instruction directly to that provider using the API key, credentials, endpoint, and settings you supply. The request is not routed through our server, we do not receive a copy, and the App does not send microphone audio.</p>
      <p>Your use of Apple software, Ollama, speech models, cloud providers, or custom endpoints is also governed by their own terms, privacy policies, licences, availability, pricing, and usage restrictions. You are responsible for any provider account, permissions, usage, and charges.</p>
      <p>We do not control and are not responsible for a third party's output, outages, model changes, security, retention, or data practices. Review the provider's documents before processing personal, confidential, or regulated information.</p>
    </section>

    <section>
      <h2>6. Privacy</h2>
      <p>The App has no Voicr content backend and does not send your audio or local content to us. Limited update checks, user-initiated model downloads, optional cloud-provider requests, Website traffic, and support communications are described in our <NuxtLink to="/privacy/">Privacy Policy</NuxtLink>, which forms part of these Terms.</p>
    </section>

    <section>
      <h2>7. Updates and Availability</h2>
      <p>We may modify, update, replace, or discontinue the App, Website, compatibility, download, or features. Updates may be necessary for continued compatibility or security.</p>
      <p>We do not guarantee that the App, Website, a local model, operating-system feature, or third-party engine will always be available, error-free, or compatible with every Mac or application.</p>
    </section>

    <section>
      <h2>8. Disclaimer</h2>
      <p>The App and Website are provided <strong>"as is"</strong> and <strong>"as available"</strong>, without warranties of any kind to the fullest extent permitted by law. Transcription, translation, and AI output may be incomplete, inaccurate, offensive, or unsuitable for your intended use.</p>
      <p>Voicr is a productivity tool, not professional advice. Do not rely on its output without appropriate human review in medical, legal, financial, safety-critical, or other high-stakes contexts.</p>
    </section>

    <section>
      <h2>9. Limitation of Liability</h2>
      <p>To the fullest extent permitted by law, Aleksandr Shelestov PR JustOneDev will not be liable for indirect, incidental, special, consequential, exemplary, or punitive damages, or for loss of content, data, profits, business, or opportunity arising from the App, Website, local software, or third-party services.</p>
      <p>Nothing in these Terms excludes or limits liability that cannot lawfully be excluded or limited, including mandatory consumer rights that apply to you.</p>
    </section>

    <section>
      <h2>10. Governing Law</h2>
      <p>These Terms are governed by the laws of the Republic of Serbia, without regard to conflict-of-law rules. Courts in the Republic of Serbia have jurisdiction, subject to any mandatory consumer protections or rights to bring a claim elsewhere that apply where you live.</p>
    </section>

    <section>
      <h2>11. General</h2>
      <p>If a provision of these Terms is unenforceable, the remaining provisions remain in effect. A failure to enforce a provision is not a waiver. You may not assign these Terms without our consent; we may assign them as part of a business transfer or reorganisation.</p>
      <p>These Terms and the <NuxtLink to="/privacy/">Privacy Policy</NuxtLink> form the agreement between you and us concerning the App and Website.</p>
    </section>

    <section>
      <h2>12. Changes and Contact</h2>
      <p>We may update these Terms when the App, Website, or applicable requirements change. The revised date above shows when the current version took effect. If a change is material, we may also provide notice in the App or release notes.</p>
      <div class="info-block">
        <strong>Aleksandr Shelestov PR JustOneDev</strong><br>
        Belgrade, Republic of Serbia<br>
        Email: <a href="mailto:a@shelestov.com">a@shelestov.com</a>
      </div>
    </section>
  </LegalPageShell>
</template>
