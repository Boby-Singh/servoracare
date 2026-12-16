
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { FileText, ShieldCheck, CalendarDays } from "lucide-react";

const lastUpdated = "16 December 2026";

const sections = [
  {
    id: "introduction",
    title: "1. Introduction",
    content: (
      <>
        <p>
          Welcome to ServoraCare. These Terms and Conditions govern your access
          to and use of <a href="https://www.servoracare.in">www.servoracare.in</a>,
          including its website features, service listings and booking facilities.
        </p>
        <p>
          ServoraCare is a home-services booking platform operating in Gwalior,
          Madhya Pradesh. By accessing the website or submitting a booking
          request, you agree to these terms.
        </p>
      </>
    ),
  },
  {
    id: "services",
    title: "2. Services Offered",
    content: (
      <>
        <p>ServoraCare currently lists the following home services:</p>
        <ul>
          <li>Electrician services</li>
          <li>Plumbing services</li>
          <li>CCTV installation</li>
          <li>Air conditioner repair and related services</li>
          <li>Painting services</li>
          <li>Room cleaning services</li>
        </ul>
        <p>
          Service availability depends on the location, nature of the work
          and availability of suitable technicians. A service listing does
          not guarantee that a technician will be available for every request.
        </p>
      </>
    ),
  },
  {
    id: "account",
    title: "3. User Accounts",
    content: (
      <>
        <p>
          Certain website features may require you to register or log in.
          You agree to provide accurate and current information when creating
          an account.
        </p>
        <ul>
          <li>Keep your login credentials confidential.</li>
          <li>Do not create an account using another person's identity.</li>
          <li>Notify us if you suspect unauthorized account access.</li>
          <li>Do not misuse the website or attempt unauthorized access.</li>
        </ul>
        <p>
          You are responsible for activity carried out through your account,
          subject to applicable law.
        </p>
      </>
    ),
  },
  {
    id: "booking",
    title: "4. Booking Requests and Confirmation",
    content: (
      <>
        <p>
          Submitting a booking request does not automatically mean that the
          service has been confirmed. Requests are processed subject to
          technician availability and service requirements.
        </p>
        <p>
          Please provide accurate contact details, service location and a
          clear description of the work required.
        </p>
        <p>
          You should review your booking details and any applicable charges
          before proceeding with payment.
        </p>
      </>
    ),
  },
  {
    id: "pricing",
    title: "5. Service Charges and Payments",
    content: (
      <>
        <p>
          Applicable service charges will be communicated through the
          relevant booking or payment process. Charges may depend on the
          selected service and the actual work required.
        </p>
        <ul>
          <li>Follow the payment instructions displayed for your booking.</li>
          <li>Use only the payment details provided through official ServoraCare channels.</li>
          <li>Do not share your UPI PIN, password or banking OTP with anyone.</li>
          <li>Where requested, submit the correct payment reference or UTR.</li>
        </ul>
        <p>
          A payment submission may require verification before its status
          is updated. Do not assume a payment is confirmed until the
          booking or payment status reflects confirmation.
        </p>
      </>
    ),
  },
  {
    id: "technicians",
    title: "6. Technicians and Service Delivery",
    content: (
      <>
        <p>
          ServoraCare facilitates booking requests and coordination with
          available service professionals. The nature of the work, final
          service scope and completion time may depend on the technician's
          assessment and the conditions at the service location.
        </p>
        <p>
          Customers should explain the work requirements clearly and provide
          reasonable access to the relevant service area.
        </p>
        <p>
          Any additional work or charges should be discussed and agreed upon
          before that additional work is undertaken.
        </p>
      </>
    ),
  },
  {
    id: "customer",
    title: "7. Customer Responsibilities",
    content: (
      <>
        <p>When using ServoraCare, you agree to:</p>
        <ul>
          <li>Provide truthful booking and contact information.</li>
          <li>Use the platform only for lawful purposes.</li>
          <li>Treat technicians and support personnel respectfully.</li>
          <li>Ensure the service location is reasonably accessible and safe.</li>
          <li>Communicate any changes to your booking as early as possible.</li>
          <li>Make payments only through the stated payment process.</li>
        </ul>
      </>
    ),
  },
  {
    id: "cancellation",
    title: "8. Cancellations, Refunds and Disputes",
    content: (
      <>
        <p>
          Booking cancellation requests, payment issues and refund requests
          are handled according to the applicable booking status and
          ServoraCare's Cancellation and Refund Policy.
        </p>
        <p>
          Please contact our support team with your booking ID and relevant
          payment reference when raising an issue.
        </p>
        <p>
          No refund or cancellation outcome should be assumed until it has
          been reviewed and communicated through an official ServoraCare
          channel.
        </p>
        <p>
          <Link className="text-orange-600 font-semibold hover:underline" to="/cancellation-refund">
            Read the Cancellation and Refund Policy
          </Link>
        </p>
      </>
    ),
  },
  {
    id: "intellectual",
    title: "9. Intellectual Property",
    content: (
      <p>
        Website content, branding, logos, text, graphics and design elements
        belonging to ServoraCare may not be copied, reproduced, distributed
        or commercially used without prior permission, except where permitted
        by applicable law.
      </p>
    ),
  },
  {
    id: "availability",
    title: "10. Website Availability",
    content: (
      <p>
        We aim to keep the website accessible and functional. However,
        temporary interruptions may occur due to maintenance, technical
        issues, network problems or circumstances beyond our reasonable
        control. We do not guarantee uninterrupted access.
      </p>
    ),
  },
  {
    id: "liability",
    title: "11. Limitation of Liability",
    content: (
      <p>
        To the extent permitted by applicable law, ServoraCare is not
        responsible for losses arising from inaccurate information supplied
        by users, interruptions beyond our reasonable control or unauthorized
        use of user accounts. Nothing in these terms excludes liability that
        cannot legally be excluded or limits any rights available to consumers
        under applicable law.
      </p>
    ),
  },
  {
    id: "third-party",
    title: "12. Third-Party Services",
    content: (
      <p>
        The website may use or link to third-party services, including
        payment providers, communication platforms and external websites.
        Your use of those services may be governed by their own terms and
        privacy policies. ServoraCare does not control the policies of
        independent third-party services.
      </p>
    ),
  },
  {
    id: "privacy",
    title: "13. Privacy",
    content: (
      <p>
        Your use of the website is also subject to our{" "}
        <Link className="text-orange-600 font-semibold hover:underline" to="/privacy-policy">
          Privacy Policy
        </Link>
        , which explains how personal information may be collected, used
        and handled.
      </p>
    ),
  },
  {
    id: "changes",
    title: "14. Changes to These Terms",
    content: (
      <p>
        We may update these Terms and Conditions when our services, website
        features or legal requirements change. Updated terms will be published
        on this page with a revised update date. Continued use of the website
        after an update is subject to the revised terms, to the extent
        permitted by applicable law.
      </p>
    ),
  },
  {
    id: "law",
    title: "15. Governing Law",
    content: (
      <p>
        These terms are governed by the laws of India. Any dispute will be
        handled by the competent courts having jurisdiction under applicable
        law.
      </p>
    ),
  },
  {
    id: "contact",
    title: "16. Contact Us",
    content: (
      <>
        <p>
          If you have questions about these Terms and Conditions, contact
          ServoraCare:
        </p>
        <p>
          <strong>Email:</strong>{" "}
          <a className="text-orange-600 hover:underline" href="mailto:support@servoracare.in">
            support@servoracare.in
          </a>
        </p>
        <p>
          <strong>Service area:</strong> Gwalior, Madhya Pradesh, India.
        </p>
        <p>
          Please include your booking ID when contacting us about an
          existing booking.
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
          content="Read the Terms and Conditions for using ServoraCare, including service bookings, payments, customer responsibilities and cancellations."
        />
        <link
          rel="canonical"
          href="https://www.servoracare.in/terms-and-conditions"
        />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <main className="min-h-screen bg-slate-50">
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
              Please read these terms carefully before using our website
              or submitting a home-service booking request.
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm text-slate-300">
              <CalendarDays size={17} />
              Last updated: {lastUpdated}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-8 px-5 py-12 lg:grid-cols-[280px_1fr]">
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

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
            <div className="mb-8 flex items-start gap-3 rounded-xl bg-orange-50 p-4">
              <ShieldCheck className="mt-1 shrink-0 text-orange-600" size={22} />
              <p className="text-sm leading-6 text-slate-700">
                These terms explain the basic rules for using ServoraCare.
                Please also read our Privacy Policy and Cancellation and
                Refund Policy.
              </p>
            </div>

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

            <div className="mt-8 rounded-xl bg-slate-50 p-5 text-sm leading-6 text-slate-600">
              <strong className="text-slate-900">Important:</strong> These
              terms are a general website policy draft. Review them against
              your actual business operations and applicable Indian law before
              publishing.
            </div>
          </article>
        </section>
      </main>
    </>
  );
}

export default TermsAndConditions;
