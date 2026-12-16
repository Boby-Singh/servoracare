
import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="bg-orange-500 px-6 py-20 text-center text-white">

      <div className="mx-auto max-w-4xl">

        <span className="mb-5 inline-block rounded-full border border-white/30 bg-orange-600/40 px-5 py-2 text-sm font-semibold">
          SERVORACARE · GWALIOR
        </span>

        <h2 className="mb-6 text-3xl font-extrabold sm:text-5xl">
          Need Help With Your Home?
        </h2>

        <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed sm:text-xl">
          Explore electrical, plumbing, AC repair, CCTV installation,
          painting and room cleaning services in Gwalior.
          Submit your booking request online with ServoraCare.
        </p>

        <Link
          to="/services"
          className="inline-flex items-center justify-center rounded-xl bg-white px-8 py-4 text-lg font-semibold text-orange-600 shadow-lg transition hover:bg-gray-100"
        >
          Explore Our Services
        </Link>

        <p className="mt-5 text-sm text-orange-50">
          Booking confirmation is subject to service and technician availability.
        </p>

      </div>

    </section>
  );
}

export default CTA;
