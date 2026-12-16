
import {
  Search,
  ClipboardList,
  UserCheck,
  MessageCircle
} from "lucide-react";

const steps = [
  {
    title: "Explore Services",
    description:
      "Browse the available home services, including electrical work, plumbing, AC repair, CCTV installation, painting and room cleaning.",
    icon: <Search size={36} />
  },
  {
    title: "Submit a Booking",
    description:
      "Choose the service you need and provide the required details through the online booking form.",
    icon: <ClipboardList size={36} />
  },
  {
    title: "Booking Confirmation",
    description:
      "Your booking request is processed according to service requirements and technician availability.",
    icon: <UserCheck size={36} />
  },
  {
    title: "Get Support",
    description:
      "Contact ServoraCare if you need assistance with your booking or have questions about the service process.",
    icon: <MessageCircle size={36} />
  }
];

function Testimonials() {
  return (
    <section className="bg-gray-100 px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="mb-5 inline-block rounded-full bg-orange-100 px-5 py-2 text-sm font-semibold text-orange-600">
            HOW IT WORKS
          </span>

          <h2 className="mb-4 text-3xl font-bold text-blue-900 sm:text-5xl">
            How ServoraCare Works
          </h2>

          <p className="text-lg leading-relaxed text-gray-600">
            From selecting a home service to receiving booking
            confirmation, here's how to get started with ServoraCare.
          </p>

        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {steps.map((step) => (
            <article
              key={step.title}
              className="rounded-3xl bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >

              <div className="mb-6 flex justify-center text-orange-500">
                {step.icon}
              </div>

              <h3 className="mb-3 text-xl font-bold text-blue-950">
                {step.title}
              </h3>

              <p className="text-sm leading-7 text-gray-600">
                {step.description}
              </p>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;
