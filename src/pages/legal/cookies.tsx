import { Bullets, LegalHeader, LegalPage, Section } from "./_layout.tsx";

export default function CookiePolicyPage() {
  return (
    <LegalPage title="Cookie Policy" path="/cookie-policy">
      <LegalHeader
        title="Cookie Policy"
        effective="22 November 2026"
        updated="22 November 2026"
      />

      <Section n="1" title="What Are Cookies">
        <p>
          Cookies are small text files stored on your device when you visit a
          website. They help the site remember information about your visit,
          such as your preferences or whether you are signed in.
        </p>
        <p>
          Akademik Study may also use similar technologies such as local storage
          and session storage. This Policy refers to all of these together as
          &ldquo;cookies&rdquo;.
        </p>
      </Section>

      <Section n="2" title="How We Use Cookies">
        <p>We use cookies for the following purposes:</p>
        <Bullets
          items={[
            <>
              <strong>Essential cookies</strong> — required for the Platform to
              function, including authentication, session management and
              security. These cannot be disabled.
            </>,
            <>
              <strong>Preference cookies</strong> — remember settings such as
              your theme or display preferences.
            </>,
            <>
              <strong>Analytics cookies</strong> — help us understand how the
              Platform is used so we can improve it. These are used only where
              permitted by law.
            </>,
          ]}
        />
      </Section>

      <Section n="3" title="Third-Party Cookies">
        <p>
          Some cookies may be set by third-party services we use, such as
          authentication providers, payment processors or analytics tools. These
          providers may process your information under their own privacy
          policies.
        </p>
      </Section>

      <Section n="4" title="Managing Cookies">
        <p>
          You can control or delete cookies through your browser settings. Most
          browsers allow you to block or delete cookies, although doing so may
          affect the functionality of the Platform — for example, you may need
          to sign in again or some features may not work as expected.
        </p>
        <p>
          Where required by law, we will seek your consent before setting
          non-essential cookies, and you can withdraw that consent at any time
          through the mechanisms we provide.
        </p>
      </Section>

      <Section n="5" title="Changes to This Policy">
        <p>
          We may update this Cookie Policy from time to time to reflect changes
          in the technologies we use or applicable law. The latest version will
          be published on this page with a revised update date.
        </p>
      </Section>

      <Section n="6" title="Contact Us">
        <p>
          If you have questions about our use of cookies, contact{" "}
          <strong>Akademik Scholars</strong>, operator of Akademik Study, at
          revisionhub@gmail.com or +254143328640.
        </p>
      </Section>
    </LegalPage>
  );
}
