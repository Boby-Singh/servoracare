
import {
  ClipboardList,
  Users,
  Bell,
  CheckCircle2
} from "lucide-react";

const features = [
  {
    title: "Multiple Home Services",
    desc: "Explore electrical, plumbing, AC repair, CCTV installation, painting and room cleaning services in one place.",
    icon: <ClipboardList size={40} />
  },
  {
    title: "Simple Online Booking",
    desc: "Choose the service you need and submit your booking request through the ServoraCare website.",
    icon: <Users size={40} />
  },
  {
    title: "Availability-Based Assignment",
    desc: "Booking requests are handled according to service requirements and technician availability.",
    icon: <Bell size={40} />
  },
  {
    title: "Booking Status Updates",
    desc: "Follow the booking process through your customer account and check the status of your service request.",
    icon: <CheckCircle2 size={40} />
  }
];

function WhyChooseUs() {
  return (
    <section
      className="bg-white px-6 py-20 sm:py-24"
      aria-labelledby="why-choose-heading"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="mb-5 inline-block rounded-full bg-orange-100 px-5 py-2 text-sm font-semibold text-orange-600">
            THE SERVORACARE APPROACH
          </span>

          <h2
            id="why-choose-heading"
            className="mb-4 text-3xl font-bold text-blue-900 sm:text-5xl"
          >
            Why Choose ServoraCare?
          </h2>

          <p className="text-base leading-relaxed text-gray-600 sm:text-lg">
            We make it easier to explore and request home services
            in Gwalior through a simple online booking platform.
          </p>

        </div>

        {/* Features */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-3xl border border-gray-100 bg-gray-50 p-8 text-center transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              <div className="mb-5 flex justify-center text-orange-500">
                {feature.icon}
              </div>

              <h3 className="mb-3 text-xl font-bold text-blue-950">
                {feature.title}
              </h3>

              <p className="text-sm leading-7 text-gray-600">
                {feature.desc}
              </p>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;
