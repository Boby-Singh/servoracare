
import { useNavigate } from "react-router-dom";
import {
  Zap,
  Wrench,
  ShieldCheck,
  AirVent,
  PaintBucket,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Clock,
  BadgeCheck
} from "lucide-react";

const services = [
  {
    title: "Electrician",
    category: "Electrical Solutions",
    desc: "Request help with common household electrical work in Gwalior, including electrical repairs, fittings, installations and troubleshooting.",
    features: [
      "Switch and socket repair",
      "Wiring and installation",
      "Fan and light fitting",
      "Electrical troubleshooting"
    ],
    icon: Zap,
    color: "orange"
  },
  {
    title: "Plumber",
    category: "Plumbing Solutions",
    desc: "Find assistance for everyday plumbing requirements, from leaking taps and pipes to bathroom fittings and household installations.",
    features: [
      "Tap and pipe leakage",
      "Bathroom fittings",
      "Pipe installation",
      "Drainage solutions"
    ],
    icon: Wrench,
    color: "blue"
  },
  {
    title: "CCTV Installation",
    category: "Home Security",
    desc: "Request CCTV installation and setup assistance for your home, office or other property in Gwalior.",
    features: [
      "Camera installation",
      "DVR / NVR setup",
      "Camera configuration",
      "Security system assistance"
    ],
    icon: ShieldCheck,
    color: "purple"
  },
  {
    title: "AC Repair",
    category: "Cooling Solutions",
    desc: "Get assistance with common air-conditioning problems, AC inspection, servicing and installation requirements.",
    features: [
      "AC inspection",
      "Cooling problem diagnosis",
      "General servicing",
      "Installation assistance"
    ],
    icon: AirVent,
    color: "cyan"
  },
  {
    title: "Painting",
    category: "Home Improvement",
    desc: "Plan a home or office painting project with assistance for interior walls, surface preparation and colour selection.",
    features: [
      "Interior painting",
      "Wall preparation",
      "Repainting assistance",
      "Colour consultation"
    ],
    icon: PaintBucket,
    color: "pink"
  },
  {
    title: "Room Cleaning",
    category: "Cleaning Solutions",
    desc: "Request general room cleaning for homes, apartments and offices to help maintain clean and comfortable spaces.",
    features: [
      "Room dusting",
      "Floor cleaning",
      "Surface cleaning",
      "General room cleaning"
    ],
    icon: Sparkles,
    color: "green"
  }
];

const theme = {
  orange: "bg-orange-50 text-orange-500 group-hover:bg-orange-500",
  blue: "bg-blue-50 text-blue-500 group-hover:bg-blue-600",
  purple: "bg-purple-50 text-purple-500 group-hover:bg-purple-600",
  cyan: "bg-cyan-50 text-cyan-500 group-hover:bg-cyan-500",
  pink: "bg-pink-50 text-pink-500 group-hover:bg-pink-500",
  green: "bg-green-50 text-green-500 group-hover:bg-green-600"
};

function Services() {
  const navigate = useNavigate();

  const handleBooking = (service) => {
    navigate("/book-service", {
      state: service ? { service } : {}
    });
  };

  return (
    <section
      className="bg-slate-50 px-5 py-20 sm:px-8"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="mb-5 inline-block rounded-full bg-orange-100 px-5 py-2 text-sm font-semibold text-orange-600">
            SERVORACARE HOME SERVICES
          </span>

          <h2
            id="services-heading"
            className="mb-5 text-3xl font-extrabold text-blue-950 sm:text-5xl"
          >
            Home Services in Gwalior,
            <span className="text-orange-500"> All in One Place.</span>
          </h2>

          <p className="text-base leading-relaxed text-gray-600 sm:text-lg">
            ServoraCare helps customers explore and request household
            services in Gwalior. Whether you need electrical work,
            plumbing, AC repair, CCTV installation, painting or room
            cleaning, choose a service and submit your booking request online.
          </p>

        </div>

        {/* Service cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="group flex flex-col rounded-3xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-8"
              >

                {/* Icon and category */}
                <div className="mb-7 flex items-center justify-between">

                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl ${theme[service.color]} transition-all duration-300 group-hover:text-white`}
                  >
                    <Icon size={34} strokeWidth={1.8} />
                  </div>

                  <span className="rounded-full bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-500">
                    {service.category}
                  </span>

                </div>

                {/* Title */}
                <h3 className="mb-3 text-2xl font-bold text-blue-950 transition group-hover:text-orange-500">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mb-6 text-sm leading-7 text-gray-600">
                  {service.desc}
                </p>

                {/* Features */}
                <div className="mb-7 border-t border-gray-100 pt-5">

                  <h4 className="mb-4 text-sm font-bold text-gray-800">
                    Services may include
                  </h4>

                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-gray-600"
                      >
                        <CheckCircle2
                          size={17}
                          className="mt-0.5 shrink-0 text-green-500"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>

                </div>

                {/* Booking information */}
                <div className="mb-7 mt-auto flex flex-wrap items-center gap-4 text-xs text-gray-500">

                  <span className="flex items-center gap-1.5">
                    <BadgeCheck size={16} className="text-blue-600" />
                    Booking request
                  </span>

                  <span className="flex items-center gap-1.5">
                    <Clock size={16} className="text-orange-500" />
                    Subject to availability
                  </span>

                </div>

                {/* Booking button */}
                <button
                  type="button"
                  onClick={() => handleBooking(service.title)}
                  className="group/btn flex w-full items-center justify-center gap-3 rounded-xl bg-blue-950 py-4 font-semibold text-white transition-all duration-300 hover:bg-orange-500"
                >
                  Book This Service

                  <ArrowRight
                    size={19}
                    className="transition-transform group-hover/btn:translate-x-1"
                  />
                </button>

              </article>
            );
          })}

        </div>

        {/* Bottom CTA */}
        <div className="mt-16 rounded-3xl bg-blue-950 p-8 text-center text-white sm:p-12">

          <h3 className="mb-4 text-2xl font-bold sm:text-3xl">
            Need Help With Your Home?
          </h3>

          <p className="mx-auto mb-7 max-w-2xl leading-relaxed text-blue-100">
            Explore the available services, choose what you need
            and submit a booking request through ServoraCare.
            Service confirmation depends on technician availability.
          </p>

          <button
            type="button"
            onClick={() => handleBooking(null)}
            className="rounded-xl bg-orange-500 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-orange-600"
          >
            Book a Service Now
          </button>

        </div>

      </div>
    </section>
  );
}

export default Services;
