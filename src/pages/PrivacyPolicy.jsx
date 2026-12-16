
import { Helmet } from "react-helmet-async";

const sections = [
  { id: "introduction", title: "Introduction" },
  { id: "information", title: "Information We Collect" },
  { id: "use", title: "How We Use Information" },
  { id: "sharing", title: "When We Share Information" },
  { id: "payments", title: "Payments and Bookings" },
  { id: "cookies", title: "Cookies and Analytics" },
  { id: "advertising", title: "Google AdSense and Advertising" },
  { id: "retention", title: "Data Retention and Security" },
  { id: "rights", title: "Your Privacy Choices and Rights" },
  { id: "children", title: "Children's Privacy" },
  { id: "transfers", title: "Third-Party Services" },
  { id: "changes", title: "Policy Updates" },
  { id: "contact", title: "Contact and Grievances" },
];

function Section({ id, number, title, children }) {
  return (
    <section
      id={id}
      className="scroll-mt-28 border-b border-slate-100 py-8 last:border-0"
    >
      <div className="mb-4 flex items-start gap-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-sm font-bold text-orange-600">
          {number}
        </span>

        <h2 className="pt-1 text-xl font-bold tracking-tight text-slate-900 md:text-2xl">
          {title}
        </h2>
      </div>

      <div className="space-y-4 pl-0 text-[15px] leading-7 text-slate-600 md:pl-[52px]">
        {children}
      </div>
    </section>
  );
}

function PrivacyPolicy() {
  const lastUpdated = "16 December 2026";

  return (
    <>
      <Helmet>
        <title>Privacy Policy | ServoraCare</title>

        <meta
          name="description"
          content="Read the ServoraCare Privacy Policy to understand how personal information relating to accounts, home-service bookings, payments, customer support and advertising is handled."
        />

        <meta name="robots" content="index, follow" />

        <link
          rel="canonical"
          href="https://www.servoracare.in/privacy-policy"
        />

        <meta
          property="og:title"
          content="Privacy Policy | ServoraCare"
        />

        <meta
          property="og:description"
          content="Learn how ServoraCare handles personal information, bookings, payment references, cookies and advertising."
        />

        <meta
          property="og:url"
          content="https://www.servoracare.in/privacy-policy"
        />

        <meta property="og:type" content="website" />
      </Helmet>

      <main className="min-h-screen bg-slate-50 pb-16">

        {/* HERO */}

        <div className="relative overflow-hidden bg-blue-950 px-4 py-16 text-white md:py-20">

          <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />

          <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative mx-auto max-w-6xl">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-blue-100">
              <span className="h-2 w-2 rounded-full bg-orange-400" />
              Your privacy matters
            </div>

            <h1 className="max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl">
              Privacy Policy
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100 md:text-lg">
              We believe trust starts with transparency. This policy
              explains how ServoraCare handles information when you
              visit our website, create an account, request a home
              service or contact our team.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-blue-100">

              <span className="rounded-lg bg-white/10 px-4 py-2">
                Last updated: {lastUpdated}
              </span>

              <span className="rounded-lg bg-white/10 px-4 py-2">
                ServoraCare, India
              </span>

            </div>

          </div>
        </div>

        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:py-14">

          {/* TABLE OF CONTENTS */}

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24">

            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-900">
              On this page
            </h2>

            <nav aria-label="Privacy policy sections" className="space-y-1">

              {sections.map((section, index) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-orange-50 hover:text-orange-700"
                >
                  <span className="mr-2 text-xs text-slate-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {section.title}
                </a>
              ))}

            </nav>

            <div className="mt-6 rounded-xl bg-blue-50 p-4">

              <p className="text-sm font-semibold text-blue-950">
                Have a privacy question?
              </p>

              <a
                href="mailto:support@servoracare.in?subject=Privacy%20Request"
                className="mt-2 inline-block text-sm font-semibold text-orange-600 hover:underline"
              >
                Contact our team
              </a>

            </div>

          </aside>

          {/* POLICY CONTENT */}

          <article className="min-w-0 rounded-2xl border border-slate-200 bg-white px-5 py-7 shadow-sm md:px-10 md:py-10">

            <div className="mb-8 rounded-xl border border-orange-100 bg-orange-50/70 p-5">

              <p className="font-semibold text-slate-900">
                Our approach to privacy
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                ServoraCare uses information to manage accounts,
                process service requests, coordinate bookings,
                communicate with customers and technicians, and
                maintain the website. We aim to handle information
                responsibly and use it for legitimate platform
                purposes.
              </p>

            </div>

            {/* 01 INTRODUCTION */}

            <Section
              id="introduction"
              number="01"
              title="Introduction"
            >

              <p>
                Welcome to ServoraCare. We operate
                <a
                  href="https://www.servoracare.in"
                  className="font-semibold text-orange-600 hover:underline"
                >
                  {" "}www.servoracare.in
                </a>
                , an online home-services platform serving customers
                in Gwalior, Madhya Pradesh, India.
              </p>

              <p>
                This Privacy Policy explains how information may be
                collected, used, stored and shared when you visit our
                website, register an account, request a service,
                register as a service professional or contact us.
              </p>

              <p>
                By using our website, you acknowledge that you have
                had an opportunity to read this policy. Where consent
                is required under applicable law, we will seek it
                through an appropriate method.
              </p>

              <p>
                ServoraCare aims to handle personal information in
                accordance with applicable Indian laws, including
                the Digital Personal Data Protection Act, 2023 and
                rules and provisions applicable to our activities.
              </p>

            </Section>

            {/* 02 INFORMATION */}

            <Section
              id="information"
              number="02"
              title="Information We Collect"
            >

              <p>
                The information involved depends on how you use
                ServoraCare. It may include the following categories:
              </p>

              <ul className="list-disc space-y-2 pl-6 marker:text-orange-500">

                <li>
                  <strong className="text-slate-800">
                    Account information:
                  </strong>{" "}
                  Name, email address, mobile number, account role
                  and authentication-related information.
                </li>

                <li>
                  <strong className="text-slate-800">
                    Booking information:
                  </strong>{" "}
                  Selected service, service address, booking
                  instructions, booking date or time where provided,
                  and booking status.
                </li>

                <li>
                  <strong className="text-slate-800">
                    Technician information:
                  </strong>{" "}
                  Contact details, service specialisation,
                  availability and information provided during
                  technician registration or onboarding.
                </li>

                <li>
                  <strong className="text-slate-800">
                    Payment information:
                  </strong>{" "}
                  Payment status, transaction reference number or
                  UTR details submitted for payment verification.
                </li>

                <li>
                  <strong className="text-slate-800">
                    Customer support information:
                  </strong>{" "}
                  Enquiries, messages, feedback, complaints and
                  other information you provide when contacting us.
                </li>

                <li>
                  <strong className="text-slate-800">
                    Technical information:
                  </strong>{" "}
                  Information such as browser type, device
                  information, IP address, server logs and website
                  usage information, where collected by our systems
                  or enabled service providers.
                </li>

              </ul>

              <p>
                Please do not share your account password, login OTP,
                UPI PIN, card PIN, banking password or other
                confidential authentication information with us.
                We do not need your UPI PIN or card PIN to check a
                submitted payment reference.
              </p>

            </Section>

            {/* 03 USE OF INFORMATION */}

            <Section
              id="use"
              number="03"
              title="How We Use Information"
            >

              <p>
                Information may be used for purposes including:
              </p>

              <ul className="list-disc space-y-2 pl-6 marker:text-orange-500">

                <li>Creating and managing customer and technician accounts.</li>

                <li>Receiving and processing home-service booking requests.</li>

                <li>Coordinating accepted bookings with available service professionals.</li>

                <li>Communicating booking confirmations, status changes and service-related updates.</li>

                <li>Reviewing submitted transaction references and maintaining payment records.</li>

                <li>Responding to customer enquiries, feedback and complaints.</li>

                <li>Maintaining website functionality, security and account access.</li>

                <li>Detecting suspicious activity, fraud, misuse or unauthorised access.</li>

                <li>Understanding website performance and improving platform features.</li>

                <li>Meeting applicable legal, regulatory and record-keeping obligations.</li>

              </ul>

              <p>
                We aim to use personal information for the purposes
                explained in this policy, purposes communicated at
                the time of collection, or other purposes permitted
                by applicable law.
              </p>

            </Section>

            {/* 04 SHARING */}

            <Section
              id="sharing"
              number="04"
              title="When We Share Information"
            >

              <p>
                We do not sell personal information as a business
                practice. Information may be shared when reasonably
                necessary to operate the platform, provide requested
                services or comply with applicable law.
              </p>

              <ul className="list-disc space-y-2 pl-6 marker:text-orange-500">

                <li>
                  <strong className="text-slate-800">
                    Assigned service professionals:
                  </strong>{" "}
                  Relevant customer contact, service and location
                  details needed to coordinate an accepted booking.
                </li>

                <li>
                  <strong className="text-slate-800">
                    Customers:
                  </strong>{" "}
                  Relevant technician or service professional
                  information needed to coordinate a booking.
                </li>

                <li>
                  <strong className="text-slate-800">
                    Technology and hosting providers:
                  </strong>{" "}
                  Information may be processed by providers that
                  support website hosting, databases, email delivery,
                  security and platform operations.
                </li>

                <li>
                  <strong className="text-slate-800">
                    Analytics and advertising providers:
                  </strong>{" "}
                  Technical or usage information may be processed
                  where analytics or advertising services are
                  enabled on our website.
                </li>

                <li>
                  <strong className="text-slate-800">
                    Legal authorities:
                  </strong>{" "}
                  Information may be disclosed when required by
                  applicable law, a valid legal process or a lawful
                  government request.
                </li>

              </ul>

              <p>
                We aim to limit shared information to what is
                reasonably necessary for the relevant purpose.
                Third-party providers may process information under
                their own terms and applicable privacy obligations.
              </p>

            </Section>

            {/* 05 PAYMENTS */}

            <Section
              id="payments"
              number="05"
              title="Payments and Bookings"
            >

              <p>
                ServoraCare may collect payment status and
                transaction reference information, including UTR
                details submitted by a customer, to help verify
                payments associated with a booking.
              </p>

              <p>
                Where payment is made using UPI or another payment
                application, the relevant payment provider's own
                terms and privacy policy also apply.
              </p>

              <p>
                We do not ask customers to provide their UPI PIN,
                card PIN or banking password to verify a payment.
                Please never share these confidential details with
                a technician or through our website.
              </p>

              <p>
                When a booking is accepted, relevant service
                information and contact details may be shared with
                the assigned technician so that the requested work
                can be coordinated.
              </p>

              <p>
                Customers should provide accurate booking
                information and avoid including unnecessary
                sensitive personal information in booking
                instructions.
              </p>

            </Section>

            {/* 06 COOKIES */}

            <Section
              id="cookies"
              number="06"
              title="Cookies and Analytics"
            >

              <p>
                Cookies are small files that websites may store
                through your browser. ServoraCare or service
                providers working with us may use cookies or
                similar technologies where enabled.
              </p>

              <p>These technologies may be used to:</p>

              <ul className="list-disc space-y-2 pl-6 marker:text-orange-500">

                <li>Support website functionality and account sessions.</li>

                <li>Remember certain preferences where supported.</li>

                <li>Understand website traffic and performance.</li>

                <li>Measure advertising performance where advertising is enabled.</li>

                <li>Help identify invalid traffic or suspicious activity.</li>

              </ul>

              <p>
                You can manage or block cookies through your browser
                settings. Blocking some cookies may affect website
                functionality.
              </p>

              <p>
                Where applicable law requires consent before
                non-essential cookies or similar technologies are
                used, we will seek consent through an appropriate
                mechanism.
              </p>

            </Section>

            {/* 07 GOOGLE ADSENSE */}

            <Section
              id="advertising"
              number="07"
              title="Google AdSense and Advertising"
            >

              <p>
                ServoraCare may use Google AdSense or other
                advertising services to display advertisements
                on the website if these services are enabled.
              </p>

              <p>
                Third-party vendors, including Google, may use
                cookies or similar technologies to serve
                advertisements based on a user's previous visits
                to this website or other websites.
              </p>

              <p>
                Google's use of advertising cookies enables Google
                and its partners to serve ads based on visits to
                this website and/or other websites on the Internet,
                subject to applicable settings and consent
                requirements.
              </p>

              <p>
                You can review or manage Google's advertising
                personalisation settings here:
              </p>

              <a
                href="https://adssettings.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex font-semibold text-orange-600 hover:underline"
              >
                Google Ads Settings ↗
              </a>

              <p>
                Learn more about how Google uses information from
                websites and applications that use its services:
              </p>

              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex font-semibold text-orange-600 hover:underline"
              >
                How Google uses information from sites or apps that
                use its services ↗
              </a>

              <p>
                You can also review Google's Privacy Policy:
              </p>

              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex font-semibold text-orange-600 hover:underline"
              >
                Google Privacy Policy ↗
              </a>

              <p>
                Other advertising providers, if used, may have
                their own cookies, technologies and privacy
                practices. Please review their applicable
                disclosures.
              </p>

              <p>
                Where required by applicable law or advertising
                platform requirements, we will provide appropriate
                notices, consent choices and advertising controls.
              </p>

            </Section>

            {/* 08 DATA RETENTION */}

            <Section
              id="retention"
              number="08"
              title="Data Retention and Security"
            >

              <p>
                We retain personal information for as long as
                reasonably necessary for the purpose for which
                it was collected, including account management,
                service delivery, payment records, customer
                support, dispute resolution and legal compliance.
              </p>

              <p>
                When information is no longer required, we aim
                to delete it or remove identifying details,
                subject to applicable legal and operational
                requirements.
              </p>

              <p>
                We use reasonable technical and organisational
                measures intended to protect information against
                unauthorised access, alteration, disclosure,
                loss or misuse.
              </p>

              <p>
                No internet transmission or electronic storage
                system can be guaranteed to be completely secure.
                If a personal data breach occurs, we will take
                steps required by applicable law.
              </p>

            </Section>

            {/* 09 USER RIGHTS */}

            <Section
              id="rights"
              number="09"
              title="Your Privacy Choices and Rights"
            >

              <p>
                Subject to applicable law, you may have rights
                relating to your personal information, including
                the ability to:
              </p>

              <ul className="list-disc space-y-2 pl-6 marker:text-orange-500">

                <li>Request information about personal data being processed.</li>

                <li>Request correction or updating of inaccurate information.</li>

                <li>Request erasure of personal data where legally applicable.</li>

                <li>Withdraw consent where processing is based on consent.</li>

                <li>Raise a privacy concern or grievance.</li>

                <li>Exercise other rights available under applicable law.</li>

              </ul>

              <p>
                To submit a privacy request, email:
              </p>

              <a
                href="mailto:support@servoracare.in?subject=Privacy%20Request"
                className="font-semibold text-orange-600 hover:underline"
              >
                support@servoracare.in
              </a>

              <p>
                Please use the subject line "Privacy Request"
                and explain what action you are requesting.
              </p>

              <p>
                We may need to verify your identity before
                processing a request. Certain information may
                need to be retained where required by law or
                necessary for legitimate record-keeping and
                dispute resolution purposes.
              </p>

            </Section>

            {/* 10 CHILDREN */}

            <Section
              id="children"
              number="10"
              title="Children's Privacy"
            >

              <p>
                ServoraCare is intended for individuals who are
                legally able to use the platform and request or
                provide services, subject to applicable law.
              </p>

              <p>
                We do not knowingly seek to collect children's
                personal data in violation of applicable law.
                Where applicable law requires parental or
                guardian consent, we will follow the relevant
                requirements.
              </p>

              <p>
                If you believe a child has provided personal
                information to us improperly, please contact
                us so that we can review the matter and take
                appropriate steps.
              </p>

            </Section>

            {/* 11 THIRD PARTY SERVICES */}

            <Section
              id="transfers"
              number="11"
              title="Third-Party Services"
            >

              <p>
                ServoraCare may rely on third-party providers
                for services such as website hosting, database
                management, email delivery, security, analytics,
                payment-related activities and advertising.
              </p>

              <p>
                When you use an external service or follow a
                third-party link, that provider may process
                information under its own terms and privacy
                policy. We do not control the privacy practices
                of external websites.
              </p>

              <p>
                For example, if you contact ServoraCare through
                WhatsApp, the message is handled through
                WhatsApp and is also subject to WhatsApp's
                applicable terms and privacy policy.
              </p>

              <p>
                Where personal information is processed or
                stored outside India, we will take steps
                required under applicable Indian law and
                other applicable requirements.
              </p>

            </Section>

            {/* 12 POLICY UPDATES */}

            <Section
              id="changes"
              number="12"
              title="Policy Updates"
            >

              <p>
                We may revise this Privacy Policy when our
                services, website features, data practices
                or applicable legal requirements change.
              </p>

              <p>
                The latest version will be published on this
                page with its updated date.
              </p>

              <p>
                We encourage users to review this page
                periodically. Where applicable law requires
                additional notice or consent for a change,
                we will take the required steps.
              </p>

            </Section>

            {/* 13 CONTACT AND GRIEVANCES */}

            <Section
              id="contact"
              number="13"
              title="Contact and Grievances"
            >

              <p>
                If you have questions about this policy, want
                to make a privacy request or wish to raise a
                complaint about the handling of your personal
                information, please contact ServoraCare.
              </p>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

                <p className="font-bold text-slate-900">
                  ServoraCare
                </p>

                <p className="mt-3 text-sm text-slate-600">
                  Website
                </p>

                <a
                  href="https://www.servoracare.in"
                  className="font-semibold text-orange-600 hover:underline"
                >
                  www.servoracare.in
                </a>

                <p className="mt-4 text-sm text-slate-600">
                  Email for privacy and support enquiries
                </p>

                <a
                  href="mailto:support@servoracare.in"
                  className="font-semibold text-orange-600 hover:underline"
                >
                  support@servoracare.in
                </a>

                <p className="mt-4 text-sm leading-6 text-slate-600">
                  Suggested email subject: "Privacy Request"
                  or "Privacy Grievance".
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Please include enough information for us
                  to understand your request. Avoid sending
                  passwords, OTPs or other confidential
                  authentication details.
                </p>

              </div>

            </Section>

            {/* CLOSING */}

            <div className="mt-8 rounded-2xl bg-blue-950 p-6 text-white md:p-8">

              <p className="text-sm font-semibold uppercase tracking-wider text-orange-300">
                ServoraCare
              </p>

              <h2 className="mt-2 text-2xl font-bold">
                Your Home, Our Care.
              </h2>

              <p className="mt-3 text-sm leading-6 text-blue-100">
                Thank you for using ServoraCare. We value
                the trust you place in our platform and aim
                to handle your information responsibly and
                transparently.
              </p>

            </div>

            <p className="mt-8 text-center text-xs leading-5 text-slate-400">
              This Privacy Policy is intended to provide
              general information about our privacy practices.
              It does not limit any rights or obligations
              under applicable law.
            </p>

          </article>
        </div>
      </main>
    </>
  );
}

export default PrivacyPolicy;
