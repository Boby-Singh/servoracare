
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  FileText,
  ShieldCheck,
  CalendarDays,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const lastUpdated = "17 December 2026";

const SITE_URL = "https://www.servoracare.in";

const sections = [
  {
    id: "introduction",
    title: "1. Introduction",
    content: (
      <>
        <p>
          Welcome to ServoraCare. These Terms and Conditions govern
          your access to and use of{" "}
          <a href={SITE_URL}>www.servoracare.in</a>, including
          its website features, service listings, customer accounts
          and booking facilities.
        </p>

        <p>
          ServoraCare is a home-services booking platform operating
          in Gwalior, Madhya Pradesh, India.
        </p>

        <p>
          By accessing our website, creating an account or submitting
          a booking request, you agree to these Terms and Conditions.
          If you do not agree, please discontinue using our services.
        </p>
      </>
    ),
  },

  {
    id: "business",
    title: "2. Business Information",
    content: (
      <>
        <p>
          The ServoraCare platform is operated as a proprietorship
          business by its proprietor.
        </p>

        <p>
          <strong>Business name:</strong> ServoraCare
        </p>

        <p>
          <strong>Proprietor:</strong> Boby Singh
        </p>

        <p>
          <strong>Business type:</strong> Sole Proprietorship
        </p>

        <p>
          <strong>Operating location:</strong> Gwalior,
          Madhya Pradesh, India.
        </p>

        <p>
          <strong>Website:</strong>{" "}
          <a href={SITE_URL}>{SITE_URL}</a>
        </p>

        <p>
          <strong>Email:</strong>{" "}
          <a href="mailto:support@servoracare.in">
            support@servoracare.in
          </a>
        </p>

        <p>
          ServoraCare may update its business contact details
          when required. Any updated information will be published
          through the appropriate website pages.
        </p>
      </>
    ),
  },

  {
    id: "services",
    title: "3. Services Offered",
    content: (
      <>
        <p>
          ServoraCare provides an online platform through which
          customers can request home maintenance and related services.
        </p>

        <p>Our listed services include:</p>

        <ul>
          <li>Electrician services and electrical repairs.</li>
          <li>Plumbing services and repairs.</li>
          <li>CCTV installation services.</li>
          <li>Air conditioner repair and related services.</li>
          <li>Painting services.</li>
          <li>Room and home cleaning services.</li>
        </ul>

        <p>
          Service availability depends on the customer's location,
          nature of the work, technician availability and other
          operational requirements.
        </p>

        <p>
          A service listing does not guarantee that a technician
          will be available for every booking request.
        </p>
      </>
    ),
  },

  {
    id: "account",
    title: "4. User Accounts and Registration",
    content: (
      <>
        <p>
          Certain website features may require customers to register
          or log in using an account.
        </p>

        <p>You agree to:</p>

        <ul>
          <li>Provide accurate and current registration information.</li>
          <li>Keep your login credentials confidential.</li>
          <li>Not create an account using another person's identity.</li>
          <li>Notify us if you suspect unauthorized account access.</li>
          <li>Not misuse the website or attempt unauthorized access.</li>
        </ul>

        <p>
          You are responsible for activities carried out through
          your account, subject to applicable law.
        </p>

        <p>
          ServoraCare reserves the right to restrict or suspend
          accounts involved in fraudulent, abusive or unlawful
          activities, subject to applicable law.
        </p>
      </>
    ),
  },

  {
    id: "booking",
    title: "5. Booking Requests and Confirmation",
    content: (
      <>
        <p>
          Customers can submit service requests through the
          ServoraCare website by providing the required booking
          information.
        </p>

        <p>
          Submitting a booking request does not automatically
          confirm the service. Requests are processed subject
          to technician availability and service requirements.
        </p>

        <p>Booking statuses may include:</p>

        <ul>
          <li>
            <strong>Pending:</strong> The booking request has
            been received and is awaiting confirmation.
          </li>

          <li>
            <strong>Accepted:</strong> A technician has accepted
            the booking request.
          </li>

          <li>
            <strong>Rejected:</strong> The booking request could
            not be fulfilled.
          </li>

          <li>
            <strong>Completed:</strong> The service has been
            marked as completed through the applicable
            completion process.
          </li>
        </ul>

        <p>
          Customers must provide accurate contact details,
          service location and a clear description of the
          required work.
        </p>

        <p>
          Customers should review booking details and applicable
          charges before making payment.
        </p>
      </>
    ),
  },

  {
    id: "pricing",
    title: "6. Service Charges and Payments",
    content: (
      <>
        <p>
          Applicable service charges will be communicated
          through the relevant booking or payment process.
          Charges may depend on the selected service and
          the actual work required.
        </p>

        <p>Customers agree to:</p>

        <ul>
          <li>
            Follow the payment instructions displayed for
            their booking.
          </li>

          <li>
            Use only payment details provided through
            official ServoraCare channels.
          </li>

          <li>
            Not share their UPI PIN, banking password
            or banking OTP with anyone.
          </li>

          <li>
            Submit the correct payment reference or UTR
            when requested.
          </li>
        </ul>

        <p>
          ServoraCare may provide UPI-based payment instructions
          or other available payment methods.
        </p>

        <p>
          Where payment verification is required, customers
          must provide accurate payment information. A payment
          submission does not automatically mean that payment
          has been verified.
        </p>

        <p>
          Payment status may be displayed as Submitted, Paid
          or Rejected, depending on the verification process.
        </p>

        <p>
          Customers should not make duplicate payments without
          first checking the existing payment status or
          contacting support.
        </p>
      </>
    ),
  },

  {
    id: "technicians",
    title: "7. Technicians and Service Delivery",
    content: (
      <>
        <p>
          ServoraCare facilitates booking requests and
          coordination with available service professionals.
        </p>

        <p>
          The nature of the work, final service scope,
          estimated completion time and requirements may
          depend on the technician's assessment and the
          conditions at the service location.
        </p>

        <p>
          Customers should explain the work requirements
          clearly and provide reasonable access to the
          relevant service area.
        </p>

        <p>
          Any additional work or charges should be discussed
          and agreed upon before the additional work is
          undertaken.
        </p>

        <p>
          Technicians are expected to conduct themselves
          professionally and follow applicable safety
          requirements while providing services.
        </p>

        <p>
          ServoraCare will address customer complaints
          concerning service coordination and technician
          conduct through its support process.
        </p>
      </>
    ),
  },

  {
    id: "completion",
    title: "8. Service Completion and OTP Verification",
    content: (
      <>
        <p>
          Certain bookings may use a one-time password (OTP)
          to help verify service completion.
        </p>

        <ul>
          <li>
            Customers may receive a completion OTP through
            the registered communication channel.
          </li>

          <li>
            The OTP should be shared with the technician
            only after the agreed service has been completed
            and the customer has reviewed the work.
          </li>

          <li>
            Customers should not share a completion OTP
            before the service is actually completed.
          </li>

          <li>
            Technicians must follow the platform's applicable
            completion verification process.
          </li>
        </ul>

        <p>
          If a service has not been completed properly,
          customers should contact ServoraCare support
          before confirming completion.
        </p>
      </>
    ),
  },

  {
    id: "customer",
    title: "9. Customer Responsibilities",
    content: (
      <>
        <p>When using ServoraCare, customers agree to:</p>

        <ul>
          <li>Provide truthful booking and contact information.</li>
          <li>Use the platform only for lawful purposes.</li>
          <li>Treat technicians and support personnel respectfully.</li>
          <li>Ensure the service location is reasonably accessible and safe.</li>
          <li>Communicate booking changes as early as possible.</li>
          <li>Make payments only through the stated payment process.</li>
          <li>Not submit fraudulent or misleading payment references.</li>
          <li>Not misuse the platform or its communication facilities.</li>
        </ul>
      </>
    ),
  },

  {
    id: "cancellation",
    title: "10. Cancellations, Refunds and Disputes",
    content: (
      <>
        <p>
          Booking cancellation requests, payment issues
          and refund requests are handled according to
          the applicable booking status and ServoraCare's
          Cancellation and Refund Policy.
        </p>

        <p>
          Customers should contact support with their
          booking ID and relevant payment reference
          when raising an issue.
        </p>

        <p>
          Refund eligibility, processing and applicable
          timelines will be determined according to the
          published policy and applicable law.
        </p>

        <p>
          No refund or cancellation outcome should be
          assumed until it has been reviewed and
          communicated through an official ServoraCare
          channel.
        </p>

        <p>
          <Link
            className="text-orange-600 font-semibold hover:underline"
            to="/cancellation-refund"
          >
            Read the Cancellation and Refund Policy
          </Link>
        </p>
      </>
    ),
  },

  {
    id: "intellectual",
    title: "11. Intellectual Property",
    content: (
      <p>
        Website content, branding, logos, text, graphics,
        images and design elements belonging to ServoraCare
        may not be copied, reproduced, distributed or
        commercially used without prior permission,
        except where permitted by applicable law.
      </p>
    ),
  },

  {
    id: "availability",
    title: "12. Website Availability",
    content: (
      <p>
        We aim to keep the website accessible and functional.
        However, temporary interruptions may occur due to
        maintenance, technical issues, network problems
        or circumstances beyond our reasonable control.
        We do not guarantee uninterrupted access.
      </p>
    ),
  },

  {
    id: "liability",
    title: "13. Limitation of Liability",
    content: (
      <p>
        To the extent permitted by applicable law,
        ServoraCare is not responsible for losses arising
        from inaccurate information supplied by users,
        interruptions beyond our reasonable control
        or unauthorized use of user accounts.
        Nothing in these terms excludes liability that
        cannot legally be excluded or limits any rights
        available to consumers under applicable law.
      </p>
    ),
  },

  {
    id: "third-party",
    title: "14. Third-Party Services",
    content: (
      <p>
        The website may use or link to third-party services,
        including payment providers, communication platforms
        and external websites. Your use of those services
        may be governed by their own terms and privacy
        policies. ServoraCare does not control the policies
        of independent third-party services.
      </p>
    ),
  },

  {
    id: "privacy",
    title: "15. Privacy",
    content: (
      <>
        <p>
          Your use of the website is also subject to our{" "}
          <Link
            className="text-orange-600 font-semibold hover:underline"
            to="/privacy-policy"
          >
            Privacy Policy
          </Link>
          , which explains how personal information may
          be collected, used and handled.
        </p>

        <p>
          By using the platform, you acknowledge that
          personal information may be processed for
          account management, booking coordination,
          payment verification, customer support and
          other purposes explained in our Privacy Policy.
        </p>
      </>
    ),
  },

  {
    id: "changes",
    title: "16. Changes to These Terms",
    content: (
      <p>
        We may update these Terms and Conditions when
        our services, website features or legal requirements
        change. Updated terms will be published on this
        page with a revised update date. Continued use
        of the website after an update is subject to the
        revised terms, to the extent permitted by
        applicable law.
      </p>
    ),
  },

  {
    id: "law",
    title: "17. Governing Law",
    content: (
      <p>
        These terms are governed by the laws of India,
        including applicable consumer protection and
        e-commerce laws. Any dispute will be handled
        by the competent courts having jurisdiction
        under applicable law.
      </p>
    ),
  },

  {
    id: "grievance",
    title: "18. Grievance Redressal",
    content: (
      <>
        <p>
          ServoraCare maintains a grievance redressal
          mechanism for customers who have concerns
          regarding bookings, payments, service delivery
          or website usage.
        </p>

        <p>
          Customers can submit complaints through our
          official support email or customer support
          contact details.
        </p>

        <p>
          Complaints will be acknowledged within
          48 hours and addressed within one month
          of receipt, in accordance with applicable
          requirements.
        </p>

        <p>
          Please include your booking ID, registered
          contact information and relevant supporting
          details when submitting a complaint.
        </p>

        <p>
          <strong>Grievance Officer:</strong>{" "}
          Mr. Boby Singh
        </p>

        <p>
          <strong>Designation:</strong> Grievance Officer
        </p>

        <p>
          <strong>Email:</strong>{" "}
          <a href="mailto:support@servoracare.in">
            support@servoracare.in
          </a>
        </p>

        <p>
          <strong>Phone:</strong> +91-6265123521
        </p>

        <p>
          <strong>Business address:</strong>{" "}
          Gwalior, Madhya Pradesh, India
        </p>
      </>
    ),
  },

  {
    id: "contact",
    title: "19. Contact Us",
    content: (
      <>
        <p>
          If you have questions about these Terms and Conditions
          or need assistance with an existing booking,
          contact ServoraCare:
        </p>

        <p className="flex items-start gap-2">
          <Mail size={18} className="mt-1 shrink-0 text-orange-600" />
          <span>
            <strong>Email:</strong>{" "}
            <a
              className="text-orange-600 hover:underline"
              href="mailto:support@servoracare.in"
            >
              support@servoracare.in
            </a>
          </span>
        </p>

        <p className="flex items-start gap-2">
          <Phone size={18} className="mt-1 shrink-0 text-orange-600" />
          <span>
            <strong>Phone:</strong> +91-6265123521
          </span>
        </p>

        <p className="flex items-start gap-2">
          <MapPin size={18} className="mt-1 shrink-0 text-orange-600" />
          <span>
            <strong>Service area:</strong> Gwalior,
            Madhya Pradesh, India.
          </span>
        </p>

        <p>
          Please include your booking ID when contacting
          us about an existing booking.
        </p>
      </>
    ),
  },
];

function TermsAndConditions() {
  return (
    <>
      <Helmet>
        <title>Terms and Conditions | ServoraCare</title>

        <meta
          name="description"
          content="Read ServoraCare's Terms and Conditions covering home-service bookings, payments, technicians, OTP verification, cancellations, refunds and customer responsibilities."
        />

        <meta
          name="robots"
          content="index, follow"
        />

        <link
          rel="canonical"
          href={`${SITE_URL}/terms-and-conditions`}
        />

        <meta
          property="og:title"
          content="Terms and Conditions | ServoraCare"
        />

        <meta
          property="og:description"
          content="Understand the terms for using ServoraCare home-service booking platform."
        />

        <meta
          property="og:url"
          content={`${SITE_URL}/terms-and-conditions`}
        />

        <meta
          property="og:type"
          content="website"
        />

        <meta
          property="og:site_name"
          content="ServoraCare"
        />
      </Helmet>

      <main className="min-h-screen bg-slate-50">

        {/* HERO SECTION */}

        <section className="bg-gradient-to-r from-slate-950 to-slate-800 px-5 py-16 text-white">
          <div className="mx-auto max-w-5xl">

            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500">
              <FileText size={30} />
            </div>

            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-orange-400">
              ServoraCare Legal Information
            </p>

            <h1 className="mb-4 text-3xl font-bold md:text-5xl">
              Terms and Conditions
            </h1>

            <p className="max-w-2xl text-slate-300">
              Please read these terms carefully before
              using our website or submitting a
              home-service booking request.
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm text-slate-300">
              <CalendarDays size={17} />
              Last updated: {lastUpdated}
            </div>

          </div>
        </section>

        {/* CONTENT SECTION */}

        <section className="mx-auto grid max-w-6xl gap-8 px-5 py-12 lg:grid-cols-[280px_1fr]">

          {/* TABLE OF CONTENTS */}

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">

            <h2 className="mb-4 font-bold text-slate-900">
              On this page
            </h2>

            <nav aria-label="Terms and conditions sections">
              <ul className="space-y-3">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-sm text-slate-600 transition hover:text-orange-600"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

          </aside>

          {/* MAIN ARTICLE */}

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">

            {/* INFORMATION NOTICE */}

            <div className="mb-8 flex items-start gap-3 rounded-xl bg-orange-50 p-4">

              <ShieldCheck
                className="mt-1 shrink-0 text-orange-600"
                size={22}
              />

              <p className="text-sm leading-6 text-slate-700">
                These terms explain the basic rules for
                using ServoraCare. Please also read our
                Privacy Policy and Cancellation and
                Refund Policy.
              </p>

            </div>

            {/* POLICY SECTIONS */}

            <div className="space-y-9">

              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 border-b border-slate-100 pb-7 last:border-0"
                >

                  <h2 className="mb-4 text-xl font-bold text-slate-900">
                    {section.title}
                  </h2>

                  <div className="space-y-3 text-sm leading-7 text-slate-600 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
                    {section.content}
                  </div>

                </section>
              ))}

            </div>

            {/* IMPORTANT NOTICE */}

            <div className="mt-8 rounded-xl bg-slate-50 p-5 text-sm leading-6 text-slate-600">

              <strong className="text-slate-900">
                Important:
              </strong>{" "}

              These Terms and Conditions should be read
              together with ServoraCare's other policies.
              They should accurately reflect actual
              business operations and applicable Indian law.
              Nothing in these terms limits consumer rights
              that cannot legally be excluded.

            </div>

            {/* FOOTER LINKS */}

            <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-100 pt-6 text-sm font-semibold">

              <Link
                to="/privacy-policy"
                className="text-orange-600 hover:underline"
              >
                Privacy Policy
              </Link>

              <Link
                to="/cancellation-refund"
                className="text-orange-600 hover:underline"
              >
                Cancellation & Refund Policy
              </Link>

              <Link
                to="/contact"
                className="text-orange-600 hover:underline"
              >
                Contact Us
              </Link>

            </div>

          </article>

        </section>

      </main>
    </>
  );
}

export default TermsAndConditions;
