import {
  Bullets,
  LegalHeader,
  LegalPage,
  Numbered,
  Section,
  SubSection,
} from "./_layout.tsx";

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy">
      <LegalHeader
        title="Privacy Policy"
        effective="22 November 2026"
        updated="22 November 2026"
      />

      <Section n="1" title="Introduction">
        <p>Welcome to Akademik Study.</p>
        <p>
          Akademik Study is a digital learning, revision and educational
          practice platform focused on the Kenyan Competency-Based Education
          (CBE) and Competency-Based Curriculum (CBC) learning environment,
          together with related Kenyan educational pathways and resources.
        </p>
        <p>
          The platform is operated by <strong>Akademik Scholars</strong>, a
          private limited company (PLC) operating in Kenya.
        </p>
        <p>
          This Privacy Policy explains how we collect, use, store, share and
          protect personal information when learners, parents, guardians,
          teachers and other authorised users access Akademik Study.
        </p>
        <p>
          We recognise that the Platform may be used by children and young
          learners. Protecting children&apos;s personal information and ensuring
          that educational data is handled responsibly are important priorities.
        </p>
      </Section>

      <Section n="2" title="Who We Are">
        <Bullets
          items={[
            <>
              <strong>Data controller:</strong> Akademik Scholars
            </>,
            <>
              <strong>Platform:</strong> Akademik Study
            </>,
            <>
              <strong>Website:</strong> akademik.study
            </>,
            <>
              <strong>Business location:</strong> BH, Juja Road, Nairobi, Kenya
            </>,
            <>
              <strong>Postal address:</strong> P.O. Box 77507-00611, Nairobi,
              Kenya
            </>,
            <>
              <strong>Email:</strong> revisionhub@gmail.com
            </>,
            <>
              <strong>Telephone:</strong> +254143328640
            </>,
          ]}
        />
        <p>
          For purposes of this Policy, &ldquo;we&rdquo;, &ldquo;us&rdquo; and
          &ldquo;our&rdquo; refer to Akademik Scholars.
        </p>
        <p>
          Where a school or other institution determines the purposes and means
          of processing student information, that institution may act as the
          data controller and Akademik Scholars may act as its data processor
          under an appropriate agreement.
        </p>
      </Section>

      <Section n="3" title="Scope of This Policy">
        <p>This Policy applies to personal information collected through:</p>
        <Bullets
          items={[
            "The Akademik Study website and web application.",
            "Student account registration and authentication.",
            "CBE/CBC learning and revision resources.",
            "Lessons, notes, topics and learning activities.",
            "Interactive questions, quizzes and assessments.",
            "Student answers, marks and performance records.",
            "Learning progress and competency tracking.",
            "Parent and guardian accounts or features where available.",
            "Teacher, class and institutional features where available.",
            "Subscription and payment services.",
            "AI-assisted learning features where enabled.",
            "Customer support and communications.",
          ]}
        />
        <p>
          This Policy does not govern independent third-party websites or
          applications linked from Akademik Study.
        </p>
      </Section>

      <Section n="4" title="Information We Collect">
        <p>
          The information we collect depends on the services and features used.
        </p>
        <SubSection title="4.1 Account information">
          <p>We may collect:</p>
          <Bullets
            items={[
              "Full name.",
              "Email address.",
              "Username or account identifier.",
              "Authentication information.",
              "Account type or role.",
              "Country or region.",
              "Age or date-of-birth information where necessary.",
              "Parent or guardian contact information where required.",
            ]}
          />
          <p>
            Where authentication is managed through a third-party service,
            relevant account information may be processed by that provider.
          </p>
        </SubSection>
        <SubSection title="4.2 Learner and educational information">
          <p>We may collect:</p>
          <Bullets
            items={[
              "Learner name and profile details.",
              "Grade, class or learning level.",
              "Selected subjects and learning pathways.",
              "Lessons and topics accessed.",
              "Practice-question attempts.",
              "Submitted answers.",
              "Quiz and assessment results.",
              "Marks, feedback and corrections.",
              "Learning progress and completion records.",
              "Competency or skill indicators.",
              "Saved learning materials.",
              "Assignment information where supported.",
            ]}
          />
          <p>
            We use this information to provide learning services and support
            educational progress.
          </p>
        </SubSection>
        <SubSection title="4.3 Parent and guardian information">
          <p>
            Where parent or guardian functionality is available, we may collect:
          </p>
          <Bullets
            items={[
              "Parent or guardian name.",
              "Contact details.",
              "Relationship to the learner.",
              "Linked learner account information.",
              "Subscription and payment information.",
              "Learning progress or reports accessed through authorised features.",
              "Support communications.",
            ]}
          />
        </SubSection>
        <SubSection title="4.4 Teacher and institutional information">
          <p>Where teacher or school features are available, we may collect:</p>
          <Bullets
            items={[
              "Teacher or administrator name.",
              "Email address and contact information.",
              "School or institution name.",
              "Class and group details.",
              "Learner enrolment information.",
              "Assignment and assessment information.",
              "Learning reports and administrative activity.",
            ]}
          />
          <p>
            Schools and other institutions should ensure they have appropriate
            authority to provide learner information to the Platform.
          </p>
        </SubSection>
        <SubSection title="4.5 Payment information">
          <p>For paid services, we may collect:</p>
          <Bullets
            items={[
              "Subscription plan.",
              "Amount and payment currency.",
              "Payment status.",
              "Transaction reference.",
              "Billing dates.",
              "Renewal and expiry information.",
              "Refund and dispute records.",
            ]}
          />
          <p>
            Payments may be processed by third-party payment providers,
            including Paystack where used.
          </p>
          <p>
            We do not intend to store full payment card numbers or card security
            codes on our own systems.
          </p>
        </SubSection>
        <SubSection title="4.6 Technical and usage information">
          <p>We may automatically collect:</p>
          <Bullets
            items={[
              "IP address.",
              "Browser and device information.",
              "Operating system.",
              "Session and device identifiers.",
              "Pages and learning features accessed.",
              "Access timestamps.",
              "Technical errors and diagnostic logs.",
              "Security and authentication events.",
            ]}
          />
          <p>
            This information supports platform operation, troubleshooting,
            analytics and security.
          </p>
        </SubSection>
        <SubSection title="4.7 AI-assisted learning information">
          <p>
            Where AI-assisted learning features are available, we may process:
          </p>
          <Bullets
            items={[
              "Learner questions.",
              "Submitted answers.",
              "Requests for explanations and hints.",
              "Relevant learning context.",
              "Educational interaction history.",
            ]}
          />
          <p>
            Information may be shared with authorised AI service providers to
            generate educational assistance.
          </p>
          <p>
            Users should not submit passwords, payment details, government
            identification numbers or unnecessary sensitive information into AI
            prompts.
          </p>
        </SubSection>
      </Section>

      <Section n="5" title="Why We Process Personal Information">
        <p>We may process personal information to:</p>
        <Numbered
          items={[
            "Create and manage learner and adult accounts.",
            "Provide access to CBE/CBC learning resources.",
            "Deliver lessons, practice activities and assessments.",
            "Record learning progress and performance.",
            "Support personalised learning experiences.",
            "Provide AI-assisted educational support where enabled.",
            "Support parent, guardian and teacher functionality.",
            "Process subscriptions and payments.",
            "Respond to support enquiries and complaints.",
            "Maintain platform security and prevent abuse.",
            "Improve educational resources and platform performance.",
            "Meet legal, tax, accounting and regulatory obligations.",
            "Send essential account and service communications.",
            "Send promotional communications where permitted by law.",
          ]}
        />
        <p>
          We aim to use learner information for legitimate educational and
          operational purposes.
        </p>
      </Section>

      <Section n="6" title="Legal Basis for Processing">
        <p>
          Where required by applicable law, we rely on one or more lawful bases,
          including:
        </p>
        <Bullets
          items={[
            "Performance of a contract or steps requested before entering into a contract.",
            "Valid consent.",
            "Compliance with legal obligations.",
            "Legitimate interests that do not override the individual's rights and freedoms.",
            "Other lawful grounds recognised by applicable legislation.",
          ]}
        />
        <p>
          Where consent is used, it must be informed, specific and freely given.
          Consent may be withdrawn where permitted by law.
        </p>
      </Section>

      <Section n="7" title="Children's Data and Parental or Guardian Consent">
        <p>
          Akademik Study is designed for a learning environment that includes
          children.
        </p>
        <p>
          Under section 33 of Kenya&apos;s Data Protection Act, 2019, personal
          data relating to a child must not be processed unless parental or
          guardian consent has been obtained and the processing protects and
          advances the child&apos;s rights and best interests.
        </p>
        <p>We therefore aim to apply the following safeguards:</p>
        <Bullets
          items={[
            "Appropriate age-verification mechanisms.",
            "Parent or guardian authorisation where required.",
            "Reasonable verification of parental or guardian authority.",
            "Collection of only the information reasonably necessary for educational services.",
            "Restricted access to children's learning records.",
            "Appropriate security and privacy controls.",
            "Procedures for parents and guardians to request access, correction or deletion.",
            "Appropriate handling of children's information in AI-assisted features.",
          ]}
        />
        <p>
          A child should not provide unnecessary personal or sensitive
          information to use ordinary learning features.
        </p>
        <p>
          Where a school provides access to learners, the school must have an
          appropriate legal basis and authority for providing the relevant
          information. The school and Akademik Scholars should document their
          respective data protection responsibilities.
        </p>
        <p>
          Parents and guardians may contact us regarding a child&apos;s personal
          information at revisionhub@gmail.com.
        </p>
      </Section>

      <Section n="8" title="How We Share Personal Information">
        <p>
          We may share personal information only where reasonably necessary and
          subject to appropriate safeguards.
        </p>
        <SubSection title="8.1 Technology providers">
          <p>These may include providers of:</p>
          <Bullets
            items={[
              "Hosting and cloud infrastructure.",
              "Databases and storage.",
              "Authentication.",
              "Website security and delivery.",
              "Email and communications.",
              "Backups and technical monitoring.",
            ]}
          />
        </SubSection>
        <SubSection title="8.2 Payment providers">
          <p>
            Payment providers process payment information to complete
            transactions, manage disputes and meet applicable financial
            obligations.
          </p>
        </SubSection>
        <SubSection title="8.3 AI service providers">
          <p>
            Where AI features are enabled, relevant learning prompts, answers
            and context may be processed by authorised AI providers.
          </p>
        </SubSection>
        <SubSection title="8.4 Parents, guardians and teachers">
          <p>
            Where authorised, relevant learning records may be made available to
            parents, guardians, teachers or school administrators for
            educational and account-management purposes.
          </p>
        </SubSection>
        <SubSection title="8.5 Professional advisers and authorities">
          <p>
            We may disclose information to professional advisers, regulators,
            courts or public authorities where necessary or legally required.
          </p>
        </SubSection>
        <SubSection title="8.6 Business transfers">
          <p>
            Where a lawful business transfer or restructuring occurs, relevant
            information may be transferred subject to applicable legal
            safeguards.
          </p>
        </SubSection>
        <p>
          We do not intend to make children&apos;s educational information
          available for unrelated commercial advertising.
        </p>
      </Section>

      <Section n="9" title="Data Sharing With Schools and Institutions">
        <p>
          Where Akademik Study is used through a school, institution or
          organised learning arrangement, the institution may provide
          information about learners and authorised users.
        </p>
        <p>Depending on the arrangement:</p>
        <Bullets
          items={[
            "The institution may determine the purposes of processing and act as controller.",
            "Akademik Scholars may process information on behalf of the institution.",
            "The institution may receive reports and information about its authorised learners.",
            "The institution may be responsible for obtaining necessary permissions and informing parents or guardians.",
          ]}
        />
        <p>
          The specific roles and responsibilities should be documented in a
          separate data processing or institutional agreement where appropriate.
        </p>
      </Section>

      <Section n="10" title="International Data Transfers">
        <p>
          Although Akademik Study primarily serves the Kenyan learning
          environment, some infrastructure, technology or service providers may
          process information outside Kenya.
        </p>
        <p>
          Where personal data is transferred outside Kenya, we will take steps
          required by the Data Protection Act and applicable regulations,
          including assessing the destination, recipient and applicable
          safeguards.
        </p>
        <p>
          Where necessary, we may use appropriate contractual safeguards,
          recognised transfer mechanisms or other legally permitted grounds.
        </p>
      </Section>

      <Section n="11" title="Data Retention">
        <p>
          We retain personal information only for as long as reasonably
          necessary for educational services, account management, security,
          legal compliance and dispute resolution.
        </p>
        <p>Different information may be retained for different periods:</p>
        <Bullets
          items={[
            "Account information: while the account remains active and for a reasonable period after closure where necessary.",
            "Learning records: while required to provide learning history, progress tracking and educational functionality.",
            "Payment records: for applicable tax, accounting and legal retention requirements.",
            "Support records: for a reasonable period after resolution.",
            "Security records: for a period appropriate to security and incident investigations.",
            "Backups: until the relevant backup cycle expires or the information is otherwise securely removed.",
          ]}
        />
        <p>
          We will take reasonable steps to delete, anonymise or securely dispose
          of information when it is no longer required.
        </p>
        <p>
          Information may be retained where necessary to comply with law or
          establish, exercise or defend legal claims.
        </p>
      </Section>

      <Section n="12" title="Data Security">
        <p>
          We use reasonable technical and organisational safeguards designed to
          protect personal information.
        </p>
        <p>Depending on the systems in use, these may include:</p>
        <Bullets
          items={[
            "Role-based access restrictions.",
            "Authentication and account security.",
            "Encryption in transit where supported.",
            "Secure infrastructure and database access.",
            "Monitoring and diagnostic logs.",
            "Backups and recovery processes.",
            "Restricted administrative access.",
            "Security updates and maintenance.",
          ]}
        />
        <p>
          No digital system can guarantee absolute security. Users should
          protect their login credentials and report suspected account
          compromise promptly.
        </p>
      </Section>

      <Section n="13" title="Cookies and Similar Technologies">
        <p>
          Akademik Study may use cookies, local storage and similar technologies
          for:
        </p>
        <Bullets
          items={[
            "Authentication and session management.",
            "User preferences.",
            "Essential platform functionality.",
            "Security.",
            "Website performance and analytics.",
          ]}
        />
        <p>
          Where applicable law requires consent for non-essential technologies,
          we will seek consent through an appropriate mechanism.
        </p>
        <p>
          Users may manage cookies through browser settings, although disabling
          certain cookies may affect functionality.
        </p>
      </Section>

      <Section n="14" title="Your Data Protection Rights">
        <p>Subject to applicable law, you may request:</p>
        <Bullets
          items={[
            "Information about how your data is used.",
            "Access to personal information.",
            "Correction of inaccurate information.",
            "Deletion where legally permissible.",
            "Restriction of processing where applicable.",
            "Objection to certain processing.",
            "Withdrawal of consent.",
            "Other rights recognised under applicable data protection law.",
          ]}
        />
        <p>
          Parents or guardians may exercise applicable rights on behalf of
          children where legally authorised.
        </p>
        <p>
          Requests should be sent to revisionhub@gmail.com. We may verify your
          identity or authority before acting on a request.
        </p>
      </Section>

      <Section n="15" title="Marketing and Communications">
        <p>We may send necessary service messages, including:</p>
        <Bullets
          items={[
            "Account verification.",
            "Security alerts.",
            "Payment confirmations.",
            "Subscription reminders.",
            "Important service announcements.",
          ]}
        />
        <p>
          Marketing communications will be sent in accordance with applicable
          law. You may opt out of promotional communications using the
          unsubscribe mechanism or by contacting us.
        </p>
      </Section>

      <Section n="16" title="Third-Party Services">
        <p>Akademik Study may contain third-party links or integrations.</p>
        <p>
          We do not control the privacy practices of independent third parties.
          Users should review the relevant third-party privacy policies before
          using their services.
        </p>
      </Section>

      <Section n="17" title="Automated Systems and AI">
        <p>
          Where AI-assisted features are available, automated systems may
          generate explanations, practice materials, feedback or learning
          assistance.
        </p>
        <p>
          AI-generated material may contain errors. It is intended as
          educational assistance and should be reviewed where accuracy is
          important.
        </p>
        <p>
          We do not intend to make decisions producing legal or similarly
          significant effects about users solely through automated processing.
        </p>
      </Section>

      <Section n="18" title="Personal Data Breaches">
        <p>
          If we become aware of a personal data breach, we will assess it and
          take appropriate steps under applicable law, including notifying
          affected individuals and the relevant authority where required.
        </p>
      </Section>

      <Section n="19" title="Policy Updates">
        <p>
          We may update this Policy to reflect changes in our services,
          technology, business practices or legal requirements.
        </p>
        <p>
          The latest version will be published on akademik.study with a revised
          update date.
        </p>
        <p>
          Where changes materially affect users&apos; privacy rights or
          processing arrangements, we will take reasonable steps to notify
          affected users and obtain consent where required.
        </p>
      </Section>

      <Section n="20" title="Contact and Complaints">
        <p>For privacy enquiries, requests or complaints, contact:</p>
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
          If you are dissatisfied with our response, you may lodge a complaint
          with the Office of the Data Protection Commissioner in Kenya.
        </p>
      </Section>

      <Section n="21" title="Applicable Privacy Law">
        <p>
          This Policy is primarily based on the Kenyan Data Protection Act, 2019
          and applicable regulations.
        </p>
        <p>
          Where users access Akademik Study from other jurisdictions, additional
          data protection laws may apply.
        </p>
        <p>
          Nothing in this Policy is intended to exclude rights that cannot
          lawfully be excluded.
        </p>
      </Section>
    </LegalPage>
  );
}
