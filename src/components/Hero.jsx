
import { Link } from "react-router-dom";
import heroImage from "../assets/page.png";

function Hero() {
  return (
    <section
      className="relative flex min-h-[85vh] items-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-950/95 via-blue-900/80 to-blue-950/30"></div>

      {/* Main content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24">
        <div className="max-w-2xl">

          <span className="mb-6 inline-block rounded-full border border-white/20 bg-blue-900/60 px-5 py-2 text-sm font-semibold text-white">
            HOME SERVICES IN GWALIOR
          </span>

          <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            Home Services
            <br />
            Made Easier in
            <span className="text-orange-400"> Gwalior</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-gray-200 sm:text-xl">
            Looking for an electrician, plumber, AC repair,
            CCTV installation, painting or room cleaning?
            Explore home services with ServoraCare and
            submit your booking request online.
          </p>

          {/* Action buttons */}
          <div className="mt-10 flex flex-wrap gap-5">
            <Link
              to="/services"
              className="rounded-xl bg-orange-500 px-8 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-orange-600"
            >
              Explore Services
            </Link>

            <Link
              to="/about"
              className="rounded-xl border border-white px-8 py-4 text-lg font-semibold text-white transition hover:bg-white hover:text-blue-900"
            >
              About ServoraCare
            </Link>
          </div>

          {/* Service information */}
          <div className="mt-12 border-t border-white/20 pt-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-orange-300">
              Services available
            </p>

            <p className="mt-3 leading-7 text-gray-200">
              Electrical work · Plumbing · AC Repair · CCTV
              Installation · Painting · Room Cleaning
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
