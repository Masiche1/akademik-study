import {
  Bullets,
  LegalHeader,
  LegalPage,
  Numbered,
  Section,
  SubSection,
} from "./_layout.tsx";

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" path="/terms">
      <LegalHeader
        title="Terms of Service"
        effective="22 November 2026"
        updated="22 November 2026"
      />

      <Section n="1" title="Introduction">
        <p>Welcome to Akademik Study.</p>
        <p>
          Akademik Study is a digital educational platform operated by{" "}
          <strong>Akademik Scholars</strong>, a private limited company (PLC)
          operating in Kenya.
        </p>
        <p>
          The Platform provides digital learning, revision and educational
          practice resources focused on Kenya&apos;s Competency-Based Education
          (CBE) and Competency-Based Curriculum (CBC) environment.
        </p>
        <p>These Terms govern your access to and use of Akademik Study.</p>
        <p>
          By registering an account, accessing learning resources, purchasing a
          subscription or using the Platform, you agree to these Terms.
        </p>
        <p>If you do not agree, you must not use the Platform.</p>
        <p>
          Where a learner is below the age of legal capacity to enter into a
          binding agreement, a parent or legal guardian must review and accept
          these Terms on the learner&apos;s behalf where required by law.
        </p>
      </Section>

      <Section n="2" title="Definitions">
        <Bullets
          items={[
            <>
              <strong>Akademik Scholars:</strong> The business operating
              Akademik Study.
            </>,
            <>
              <strong>Akademik Study or Platform:</strong> The Kenyan CBE/CBC
              educational learning and revision service.
            </>,
            <>
              <strong>User:</strong> Any individual accessing or using the
              Platform.
            </>,
            <>
              <strong>Learner:</strong> A student using the Platform.
            </>,
            <>
              <strong>Parent or Guardian:</strong> An adult legally responsible
              for a learner.
            </>,
            <>
              <strong>Teacher:</strong> An educator authorised to use relevant
              educational features.
            </>,
            <>
              <strong>School or Institution:</strong> An educational institution
              using or providing access to the Platform.
            </>,
            <>
              <strong>Content:</strong> Lessons, notes, questions, explanations,
              assessments, videos, graphics and other educational resources.
            </>,
            <>
              <strong>Subscription:</strong> A paid plan granting access to
              specified features for a defined period.
            </>,
            <>
              <strong>Account:</strong> A registered user profile used to access
              the Platform.
            </>,
          ]}
        />
      </Section>

      <Section n="3" title="About Akademik Study">
        <p>
          Akademik Study provides digital educational resources and tools
          intended to support learning within Kenya&apos;s CBE/CBC environment.
        </p>
        <p>The Platform may include:</p>
        <Bullets
          items={[
            "Curriculum-aligned learning resources.",
            "Lessons, topics and learning notes.",
            "Interactive practice questions.",
            "Quizzes and assessments.",
            "Worked solutions and explanations.",
            "Performance and progress tracking.",
            "Competency and skills development activities.",
            "Parent and guardian features where available.",
            "Teacher, class and institutional features where available.",
            "AI-assisted educational support where enabled.",
          ]}
        />
        <p>
          The exact subjects, grades, pathways and resources available may
          change as the Platform develops.
        </p>
        <p>
          Akademik Study is an independent educational service and is not an
          official government platform or an official representative of the
          Ministry of Education, Kenya National Examinations Council (KNEC),
          Kenya Institute of Curriculum Development (KICD) or any other
          government agency unless expressly stated in a written agreement.
        </p>
      </Section>

      <Section n="4" title="Eligibility and Account Registration">
        <p>
          You must provide accurate and current information when registering.
        </p>
        <p>You agree to:</p>
        <Bullets
          items={[
            "Use a valid email address or supported authentication method.",
            "Keep account details accurate.",
            "Protect your login credentials.",
            "Avoid sharing accounts in ways that violate subscription or access restrictions.",
            "Notify us of suspected unauthorised access.",
            "Use the Platform only for lawful educational purposes.",
          ]}
        />
        <p>
          We may restrict accounts involved in fraud, misuse, security threats
          or material violations of these Terms.
        </p>
        <SubSection title="4.1 Learners under 18">
          <p>Akademik Study may be used by children and young learners.</p>
          <p>
            Where required by law, a parent or legal guardian must authorise the
            learner&apos;s use and may be required to create or supervise the
            account.
          </p>
          <p>
            Parents and guardians are responsible for ensuring that a
            learner&apos;s use of the Platform is appropriately authorised.
          </p>
        </SubSection>
        <SubSection title="4.2 Schools and institutions">
          <p>
            Where a school or institution provides access to learners, the
            school must have appropriate authority and legal grounds to provide
            relevant learner information and facilitate access.
          </p>
          <p>Additional institutional agreements may apply.</p>
        </SubSection>
      </Section>

      <Section n="5" title="Educational Services">
        <p>
          Akademik Study is designed to support learning and revision through
          digital educational resources.
        </p>
        <p>We may provide:</p>
        <Bullets
          items={[
            "Learning content and notes.",
            "Curriculum-based lessons.",
            "Practice questions.",
            "Quizzes and assessments.",
            "Explanations and worked solutions.",
            "Learning progress and performance tools.",
            "AI-assisted learning support where available.",
            "Parent, guardian and teacher functionality where available.",
          ]}
        />
        <p>
          We may update, improve or modify the Platform as part of ongoing
          development.
        </p>
        <p>
          The availability of particular grades, subjects, pathways, lessons or
          features may vary.
        </p>
        <p>
          Users should review the available content and features before
          purchasing a subscription.
        </p>
      </Section>

      <Section n="6" title="Educational Disclaimer">
        <p>Akademik Study is a supplementary educational resource.</p>
        <p>
          Although we aim to provide accurate and useful learning materials, we
          do not guarantee:
        </p>
        <Bullets
          items={[
            "A particular examination result.",
            "A specific assessment score.",
            "Automatic improvement in academic performance.",
            "Admission to any school or institution.",
            "That every resource will be accepted as an official curriculum publication.",
            "That all content will always be error-free or fully reflect every subsequent curriculum update.",
          ]}
        />
        <p>
          Learners should follow official curriculum guidance, school
          instructions, teacher recommendations and applicable examination
          requirements.
        </p>
      </Section>

      <Section n="7" title="AI-Assisted Learning">
        <p>
          Where AI features are available, they may provide explanations, hints,
          feedback, generated practice questions or other educational support.
        </p>
        <p>
          Users acknowledge that AI-generated responses may contain errors or
          omissions.
        </p>
        <p>
          AI outputs should be treated as supplementary educational assistance
          and should be checked where accuracy is important.
        </p>
        <p>Users must not use AI features to:</p>
        <Bullets
          items={[
            "Cheat in assessments.",
            "Impersonate another learner.",
            "Falsify academic work.",
            "Generate harmful or unlawful content.",
            "Submit confidential information or unnecessary sensitive personal data.",
          ]}
        />
        <p>
          We may apply fair-use limits, quotas or access restrictions to AI
          features.
        </p>
      </Section>

      <Section n="8" title="Accounts and Responsibilities">
        <p>
          You are responsible for activities conducted through your account,
          subject to applicable law.
        </p>
        <p>You must not:</p>
        <Bullets
          items={[
            "Access another person's account without permission.",
            "Share credentials in violation of account restrictions.",
            "Misrepresent your identity or age.",
            "Attempt to bypass access controls.",
            "Disrupt the Platform.",
            "Upload malware or malicious files.",
            "Use the Platform for unlawful purposes.",
            "Harass, threaten or exploit other users.",
            "Attempt to compromise Platform security.",
          ]}
        />
        <p>We may investigate suspected misuse and take appropriate action.</p>
      </Section>

      <Section n="9" title="Subscriptions, Pricing and Payments">
        <p>
          Akademik Study may offer free resources, paid subscriptions,
          promotional access and other plans.
        </p>
        <p>
          The applicable price, billing interval, features and payment currency
          will be shown before purchase.
        </p>
        <p>
          Prices may be displayed and charged in Kenyan shillings (KES), or
          another currency where expressly supported.
        </p>
        <p>
          The amount and currency shown at checkout will govern the transaction.
        </p>
        <p>
          Payments may be processed by third-party providers, including Paystack
          where available.
        </p>
        <p>
          By completing a purchase, you authorise the relevant payment provider
          to process the transaction under its applicable terms.
        </p>
        <p>
          We do not intend to store full payment card numbers or card security
          codes on our own systems.
        </p>
      </Section>

      <Section n="10" title="Subscription Activation">
        <p>
          Access to paid features will ordinarily be activated after
          confirmation of successful payment.
        </p>
        <p>
          We may delay activation where a payment is pending, reversed,
          disputed, fraudulent or otherwise unconfirmed.
        </p>
        <p>
          A subscription grants access only to the features and resources
          included in the purchased plan.
        </p>
      </Section>

      <Section n="11" title="Renewals and Cancellation">
        <p>
          Subscriptions may be offered monthly, termly, annually or through
          other billing periods.
        </p>
        <p>
          Where automatic recurring billing is supported and enabled, the
          subscription may renew at the disclosed price and interval until
          cancelled.
        </p>
        <p>
          Where a plan requires manual renewal, access will expire at the end of
          the purchased period unless renewed.
        </p>
        <p>
          You may cancel an eligible recurring subscription through the
          available account controls or by contacting support.
        </p>
        <p>
          Cancellation prevents future renewals but does not ordinarily reverse
          a valid payment already made for the current subscription period.
        </p>
        <p>
          If a payment method does not support automatic renewal, we may provide
          a manual renewal process.
        </p>
      </Section>

      <Section n="12" title="Refunds">
        <p>We aim to resolve billing concerns fairly.</p>
        <p>
          Unless required otherwise by applicable law or stated in a particular
          offer:
        </p>
        <Bullets
          items={[
            "A completed subscription purchase grants access for the purchased period.",
            "Cancellation does not automatically entitle a user to a refund for an unused portion of the subscription.",
            "Duplicate payments and confirmed billing errors will be investigated.",
            "Unauthorised transactions will be investigated in accordance with applicable payment rules.",
            "Where we materially fail to provide a purchased service for reasons within our control, we will consider an appropriate remedy.",
          ]}
        />
        <p>Nothing in these Terms removes mandatory consumer rights.</p>
        <p>
          To request a refund or report a billing issue, email{" "}
          revisionhub@gmail.com with the account email and transaction
          reference.
        </p>
        <p>
          Approved refunds will ordinarily be returned through the original
          payment method where supported.
        </p>
      </Section>

      <Section n="13" title="Promotions and Discounts">
        <p>
          We may offer coupons, discounts, free trials and promotional
          subscriptions.
        </p>
        <p>
          Promotional offers may have eligibility requirements, expiry dates and
          usage limits.
        </p>
        <p>
          We may withdraw or restrict an offer where fraud, abuse or technical
          error is reasonably suspected.
        </p>
        <p>
          Where a free trial converts to a paid subscription, the applicable
          renewal amount, billing date and cancellation terms must be disclosed
          before enrolment.
        </p>
      </Section>

      <Section n="14" title="Acceptable Use of Educational Resources">
        <p>
          You may use Akademik Study resources for personal learning and other
          expressly authorised educational purposes.
        </p>
        <p>Unless we provide written permission, you must not:</p>
        <Bullets
          items={[
            "Reproduce or distribute substantial portions of our resources.",
            "Sell or commercially redistribute learning materials.",
            "Scrape or systematically extract questions and answers.",
            "Copy content into a competing commercial platform.",
            "Remove copyright notices.",
            "Circumvent subscription restrictions.",
            "Reverse-engineer the Platform.",
            "Use our resources in a way that infringes third-party rights.",
          ]}
        />
        <p>
          Teachers and institutions seeking to reproduce or distribute resources
          to groups should obtain the relevant permissions or institutional
          licence.
        </p>
      </Section>

      <Section n="15" title="Intellectual Property">
        <p>
          The Platform&apos;s software, design, branding, interface, original
          educational materials, graphics, videos, databases and other
          proprietary content are owned by or licensed to Akademik Scholars or
          the relevant rights holders.
        </p>
        <p>
          Subject to these Terms, we grant you a limited, non-exclusive,
          non-transferable and revocable licence to access the Platform for
          permitted educational use.
        </p>
        <p>No ownership rights are transferred to you.</p>
        <p>All rights not expressly granted are reserved.</p>
      </Section>

      <Section n="16" title="User-Submitted Materials">
        <p>
          Where the Platform allows users to submit answers, assignments,
          comments, documents or other materials, you retain ownership of any
          rights you already hold in those submissions.
        </p>
        <p>
          You grant Akademik Scholars a limited licence to host, store, process,
          display and use submitted materials as reasonably necessary to provide
          the service, facilitate educational activities, support authorised
          teachers or parents, maintain security and comply with law.
        </p>
        <p>
          You confirm that you have the right to submit the material and that it
          does not unlawfully infringe another person&apos;s rights.
        </p>
        <p>
          We may remove material that violates these Terms or applicable law.
        </p>
      </Section>

      <Section n="17" title="Academic Integrity">
        <p>
          Akademik Study should be used to support genuine learning and skill
          development.
        </p>
        <p>You must not use the Platform to:</p>
        <Bullets
          items={[
            "Impersonate another learner.",
            "Falsify learning records or assessment results.",
            "Misrepresent another person's work as your own.",
            "Circumvent school or teacher assessment rules.",
            "Facilitate examination malpractice or academic fraud.",
          ]}
        />
        <p>
          Where a school or teacher administers an assessment through the
          Platform, the relevant academic-integrity rules also apply.
        </p>
      </Section>

      <Section n="18" title="Schools and Institutional Use">
        <p>
          Schools and other institutions may use the Platform subject to any
          applicable institutional agreement.
        </p>
        <p>An institutional agreement may specify:</p>
        <Bullets
          items={[
            "Number of authorised learners.",
            "Subscription or licensing fees.",
            "Teacher and administrator access.",
            "Permitted use of educational content.",
            "Learner data responsibilities.",
            "Reporting and account-management arrangements.",
            "Payment and renewal terms.",
          ]}
        />
        <p>
          Where an institutional agreement conflicts with these general Terms,
          the institutional agreement will prevail to the extent of the specific
          conflict.
        </p>
      </Section>

      <Section n="19" title="Third-Party Services">
        <p>
          The Platform may integrate with or link to independent third-party
          services, including payment, authentication, hosting, AI and
          communication providers.
        </p>
        <p>Those services may have separate terms and privacy policies.</p>
        <p>
          We are not responsible for independent third-party services except to
          the extent required by law.
        </p>
      </Section>

      <Section n="20" title="Availability and Maintenance">
        <p>
          We aim to provide reliable access to Akademik Study but cannot
          guarantee uninterrupted or error-free operation.
        </p>
        <p>The Platform may be temporarily unavailable because of:</p>
        <Bullets
          items={[
            "Maintenance.",
            "Software updates.",
            "Infrastructure failures.",
            "Network interruptions.",
            "Security incidents.",
            "Third-party service failures.",
            "Circumstances outside our reasonable control.",
          ]}
        />
        <p>
          We may modify or discontinue features where reasonably necessary,
          while taking appropriate steps concerning paid subscriptions and
          applicable consumer rights.
        </p>
      </Section>

      <Section n="21" title="Suspension and Termination">
        <p>You may stop using the Platform at any time.</p>
        <p>We may suspend or terminate access where:</p>
        <Bullets
          items={[
            "You materially breach these Terms.",
            "Your account is used for unlawful activity.",
            "Your conduct creates a security or operational risk.",
            "A payment is reversed or confirmed fraudulent.",
            "We are legally required to do so.",
          ]}
        />
        <p>
          Where reasonably possible, we will provide notice and an opportunity
          to resolve the issue.
        </p>
        <p>
          Termination does not remove obligations or liabilities that arose
          before termination.
        </p>
      </Section>

      <Section n="22" title="Privacy">
        <p>
          Your use of Akademik Study is also governed by the Akademik Study
          Privacy Policy.
        </p>
        <p>
          We process personal information as described in that Policy and in
          accordance with applicable data protection law.
        </p>
      </Section>

      <Section n="23" title="Disclaimers">
        <p>
          To the maximum extent permitted by law, the Platform is provided on an
          &ldquo;as available&rdquo; basis.
        </p>
        <p>We do not warrant that:</p>
        <Bullets
          items={[
            "The Platform will always be available.",
            "All content will be free from errors.",
            "Every device or browser will be compatible.",
            "AI-generated material will always be accurate.",
            "Every curriculum requirement will be covered.",
            "Use of the Platform will produce a particular educational result.",
          ]}
        />
        <p>
          Nothing in these Terms excludes any warranty or consumer right that
          cannot lawfully be excluded.
        </p>
      </Section>

      <Section n="24" title="Limitation of Liability">
        <p>
          To the extent permitted by applicable law, Akademik Scholars will not
          be liable for indirect, incidental, special or consequential losses
          arising from the use of the Platform.
        </p>
        <p>
          We are not responsible for losses caused by circumstances outside our
          reasonable control, including third-party network failures,
          payment-provider interruptions or unauthorised account access
          resulting from a user&apos;s failure to protect their credentials.
        </p>
        <p>
          Nothing in these Terms excludes or limits liability for fraud, wilful
          misconduct, death or personal injury caused by negligence, or any
          liability that cannot lawfully be excluded or limited.
        </p>
        <p>
          Where liability may lawfully be limited, our aggregate liability
          arising from a paid subscription will not exceed the amount paid by
          the affected user for the relevant subscription during the twelve
          months preceding the event giving rise to the claim.
        </p>
        <p>This provision does not affect mandatory statutory rights.</p>
      </Section>

      <Section n="25" title="Indemnity">
        <p>
          To the extent permitted by law, you are responsible for losses
          reasonably arising from your unlawful use of the Platform,
          infringement of third-party rights or material breach of these Terms.
        </p>
        <p>
          This does not apply to the extent that a loss results from our own
          breach of law or other conduct for which we are legally responsible.
        </p>
      </Section>

      <Section n="26" title="Changes to These Terms">
        <p>
          We may update these Terms to reflect changes in the Platform, pricing,
          technology, business operations or legal requirements.
        </p>
        <p>
          Material changes will be communicated through the Platform or another
          reasonable method.
        </p>
        <p>The updated version will include a revised effective date.</p>
        <p>
          Where applicable law requires affirmative consent, we will request it.
        </p>
      </Section>

      <Section n="27" title="Governing Law and Disputes">
        <p>
          These Terms are primarily governed by the laws of Kenya, subject to
          mandatory consumer protection and other applicable laws.
        </p>
        <p>
          We encourage users to contact us first so that complaints and disputes
          can be resolved amicably.
        </p>
        <p>
          Where a dispute cannot be resolved informally, it may be referred to
          the competent courts or dispute-resolution mechanisms having
          jurisdiction under applicable law.
        </p>
        <p>Nothing in these Terms removes mandatory consumer rights.</p>
      </Section>

      <Section n="28" title="Contact Information">
        <p>
          <strong>Akademik Scholars</strong>
          <br />
          Operator of Akademik Study
          <br />
          Email: revisionhub@gmail.com
          <br />
          Telephone: +254143328640
          <br />
          Postal address: P.O. Box 77507-00611, Nairobi, Kenya
          <br />
          Business location: BH, Juja Road, Nairobi, Kenya
        </p>
        <p>
          For account, subscription, technical, educational or legal enquiries,
          contact us using the details above.
        </p>
      </Section>

      <Section n="29" title="Entire Agreement">
        <p>
          These Terms, together with the Akademik Study Privacy Policy and any
          applicable subscription or institutional agreement, govern your use of
          the Platform.
        </p>
        <p>
          If any provision is found unenforceable, the remaining provisions will
          continue to apply to the extent permitted by law.
        </p>
      </Section>
    </LegalPage>
  );
}
