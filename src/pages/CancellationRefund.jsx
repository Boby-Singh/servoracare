
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  RefreshCw,
  CreditCard,
  CalendarX,
  Headphones,
} from "lucide-react";

const lastUpdated = "16 December 2026";

const sections = [
  {
    id: "overview",
    title: "1. Overview",
    content: (
      <>
        <p>
          This Cancellation and Refund Policy explains how customers can
          request cancellation of a ServoraCare booking and raise payment
          or refund-related concerns.
        </p>
        <p>
          ServoraCare provides an online platform for requesting home
          services in Gwalior, Madhya Pradesh. All cancellation and refund
          requests are reviewed according to the booking status, payment
          status and circumstances of the request.
        </p>
      </>
    ),
  },
  {
    id: "before-acceptance",
    title: "2. Cancellation Before Technician Acceptance",
    content: (
      <>
        <p>
          If your booking is still pending and has not been accepted by a
          technician, contact ServoraCare support as soon as possible to
          request cancellation.
        </p>
        <p>
          If no payment has been made, there is generally no service payment
          to refund. Please check your booking status for confirmation that
          the request has been cancelled.
        </p>
      </>
    ),
  },
  {
    id: "after-acceptance",
    title: "3. Cancellation After Technician Acceptance",
    content: (
      <>
        <p>
          If a technician has accepted your booking, contact ServoraCare
          support before cancelling. The request will be reviewed based
          on whether the technician has started travelling, reached the
          location or begun the service.
        </p>
        <p>
          Any applicable cancellation charge, if one applies, should be
          communicated to the customer before it is deducted or collected.
          No cancellation charge should be assumed without a disclosed
          basis.
        </p>
      </>
    ),
  },
  {
    id: "after-service",
    title: "4. Cancellation After Work Has Started",
    content: (
      <>
        <p>
          Once the technician has started the requested work, the customer
          should discuss the situation with ServoraCare support.
        </p>
        <p>
          Any amount payable for work already completed, materials used
          or other agreed charges will be reviewed based on the service
          details and applicable law.
        </p>
      </>
    ),
  },
  {
    id: "refund",
    title: "5. Refund Eligibility",
    content: (
      <>
        <p>A refund request may be considered in circumstances such as:</p>
        <ul>
          <li>A verified payment was received but the booking was not fulfilled.</li>
          <li>A booking was cancelled and a refund is applicable.</li>
          <li>An eligible duplicate payment was made.</li>
          <li>An incorrect payment amount was received and verified.</li>
          <li>A payment issue is confirmed after reviewing the transaction.</li>
        </ul>
        <p>
          Refund eligibility is determined after reviewing the booking,
          payment evidence and circumstances. A refund is not automatic
          merely because a request has been submitted.
        </p>
      </>
    ),
  },
  {
    id: "refund-process",
    title: "6. How to Request a Refund",
    content: (
      <>
        <p>To raise a refund request, contact our support team and provide:</p>
        <ul>
          <li>Your name and registered contact details.</li>
          <li>Your ServoraCare booking ID.</li>
          <li>Payment date and amount.</li>
          <li>UPI transaction reference or UTR, if applicable.</li>
          <li>A brief explanation of the issue.</li>
        </ul>
        <p>
          Please do not share your UPI PIN, banking password, card PIN
          or OTP. ServoraCare does not need these confidential credentials
          to review a payment issue.
        </p>
      </>
    ),
  },
  {
    id: "payment",
    title: "7. Payment Verification and Failed Transactions",
    content: (
      <>
        <p>
          Where a booking uses UPI payment, customers may be asked to
          submit a transaction reference or UTR for verification.
        </p>
        <p>
          A payment screenshot or submitted reference alone does not
          establish that the payment has been successfully received.
          Payment status may be updated after verification.
        </p>
        <p>
          If money has been debited but the booking does not show the
          expected payment status, contact ServoraCare with the transaction
          details. You may also contact your bank or UPI payment provider
          to raise a transaction complaint.
        </p>
      </>
    ),
  },
  {
    id: "timeline",
    title: "8. Refund Processing Time",
    content: (
      <p>
        After a refund is approved, the expected processing time and
        payment method will be communicated to the customer. The time
        taken for the amount to appear in the customer's account may
        depend on the bank or payment provider. We will provide an
        update if additional verification is required.
      </p>
    ),
  },
  {
    id: "non-refundable",
    title: "9. Situations Requiring Review",
    content: (
      <>
        <p>
          Refund requests may require additional review where:
        </p>
        <ul>
          <li>The service has already been completed.</li>
          <li>Materials or additional work were agreed upon and supplied.</li>
          <li>The payment cannot be matched to a booking or transaction.</li>
          <li>The request contains incomplete or inconsistent information.</li>
        </ul>
        <p>
          Each request will be assessed on its facts and applicable
          consumer protection requirements. Nothing in this policy
          removes rights that customers have under applicable law.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "10. Policy Changes",
    content: (
      <p>
        ServoraCare may update this policy when its booking or payment
        processes change or when required by law. The latest version
        will be published on this page with an updated date.
      </p>
    ),
  },
  {
    id: "contact",
    title: "11. Contact and Support",
    content: (
      <>
        <p>
          For cancellation, payment or refund assistance, contact:
        </p>
        <p>
          <strong>Email:</strong>{" "}
          <a
            href="mailto:support@servoracare.in"
            className="font-semibold text-orange-600 hover:underline"
          >
            support@servoracare.in
          </a>
        </p>
        <p>
          <strong>Service area:</strong> Gwalior, Madhya Pradesh, India.
        </p>
        <p>
          Please include your booking ID in your message so that we can
          identify the relevant request.
        </p>
      </>
    ),
  },
];

function CancellationRefund() {
  return (
    <>
      <Helmet>
        <title>Cancellation and Refund Policy | ServoraCare</title>
        <meta
          name="description"
          content="Read ServoraCare's cancellation and refund policy for home-service bookings, UPI payments, refund requests and payment verification."
        />
        <link
          rel="canonical"
          href="https://www.servoracare.in/cancellation-refund"
        />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <main className="min-h-screen bg-slate-50">
        <section className="bg-gradient-to-r from-slate-950 to-slate-800 px-5 py-16 text-white">
          <div className="mx-auto max-w-5xl">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500">
              <RefreshCw size={30} />
            </div>

            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-orange-400">
              ServoraCare Policies
            </p>

            <h1 className="mb-4 text-3xl font-bold md:text-5xl">
              Cancellation and Refund Policy
            </h1>

            <p className="max-w-2xl text-slate-300">
              Understand how to request a booking cancellation, report
              payment issues and ask for a refund.
            </p>

            <p className="mt-6 text-sm text-slate-300">
              Last updated: {lastUpdated}
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-8 px-5 py-12 lg:grid-cols-[280px_1fr]">
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
            <h2 className="mb-4 font-bold text-slate-900">
              On this page
            </h2>

            <nav aria-label="Cancellation and refund policy sections">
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
            <div className="mb-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-orange-50 p-4">
                <CalendarX className="mb-3 text-orange-600" size={24} />
                <h2 className="mb-1 font-semibold text-slate-900">
                  Booking cancellation
                </h2>
                <p className="text-sm leading-6 text-slate-600">
                  Contact support with your booking ID to request cancellation.
                </p>
              </div>

              <div className="rounded-xl bg-blue-50 p-4">
                <CreditCard className="mb-3 text-blue-600" size={24} />
                <h2 className="mb-1 font-semibold text-slate-900">
                  Payment assistance
                </h2>
                <p className="text-sm leading-6 text-slate-600">
                  Keep your transaction reference ready for payment verification.
                </p>
              </div>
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

            <div className="mt-8 rounded-xl bg-slate-50 p-5">
              <Headphones className="mb-3 text-orange-600" size={24} />
              <h2 className="mb-2 font-bold text-slate-900">
                Need help with a booking?
              </h2>
              <p className="mb-4 text-sm leading-6 text-slate-600">
                Contact our support team and include your booking ID and
                payment reference, if applicable.
              </p>
              <a
                href="mailto:support@servoracare.in?subject=Cancellation%20or%20Refund%20Request"
                className="inline-flex rounded-lg bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-700"
              >
                Email ServoraCare Support
              </a>
            </div>

            <p className="mt-8 text-xs leading-6 text-slate-500">
              This is a general policy draft. Before publishing, ensure it
              matches your actual cancellation, refund and payment procedures.
              Review it for compliance with applicable Indian consumer and
              payment laws.
            </p>
          </article>
        </section>
      </main>
    </>
  );
}

export default CancellationRefund;
