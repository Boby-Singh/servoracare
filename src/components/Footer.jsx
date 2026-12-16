
import { Link } from "react-router-dom";
import {
  MapPin,
  Mail,
  Phone,
  ArrowRight,
  Home,
  ShieldCheck,
  FileText,
  RefreshCw,
} from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Our Services", path: "/services" },
    { name: "Careers", path: "/careers" },
    { name: "Blogs", path: "/blog" },
    { name: "Contact Us", path: "/contact" },
  ];

  const services = [
    "Electrician",
    "Plumber",
    "CCTV Installation",
    "AC Repair",
    "Painting",
    "Room Cleaning",
  ];

  const policies = [
    {
      name: "Privacy Policy",
      path: "/privacy-policy",
      icon: ShieldCheck,
    },
    {
      name: "Terms & Conditions",
      path: "/terms-and-conditions",
      icon: FileText,
    },
    {
      name: "Cancellation & Refund",
      path: "/cancellation-refund",
      icon: RefreshCw,
    },
  ];

  return (
    <footer className="bg-blue-950 text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* BRAND */}
          <div>
            <Link
              to="/"
              aria-label="ServoraCare homepage"
              className="mb-4 inline-flex items-center gap-2"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500">
                <Home size={25} />
              </div>

              <span className="text-2xl font-extrabold tracking-tight">
                ServoraCare
              </span>
            </Link>

            <p className="mb-4 text-sm font-semibold text-orange-300">
              Your Home, Our Care.
            </p>

            <p className="text-sm leading-7 text-gray-300">
              ServoraCare is an online home-services booking
              platform serving customers in Gwalior, Madhya
              Pradesh. Explore available services and submit
              booking requests through our website.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-5 text-lg font-bold">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-2 text-sm text-gray-300 transition hover:translate-x-1 hover:text-orange-400"
                  >
                    <ArrowRight size={14} />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="mb-5 text-lg font-bold">
              Our Services
            </h3>

            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="flex items-center gap-2 text-sm text-gray-300 transition hover:translate-x-1 hover:text-orange-400"
                  >
                    <ArrowRight size={14} />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="mb-5 text-lg font-bold">
              Contact Information
            </h3>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin
                  size={20}
                  className="mt-1 shrink-0 text-orange-400"
                />

                <span className="text-sm leading-6 text-gray-300">
                  Gwalior, Madhya Pradesh, India
                </span>
              </li>

              <li className="flex items-start gap-3">
                <Mail
                  size={20}
                  className="mt-1 shrink-0 text-orange-400"
                />

                <a
                  href="mailto:support@servoracare.in"
                  className="break-all text-sm text-gray-300 transition hover:text-orange-400"
                >
                  support@servoracare.in
                </a>
              </li>

              <li className="flex items-start gap-3">
                <Phone
                  size={20}
                  className="mt-1 shrink-0 text-orange-400"
                />

                <a
                  href="tel:+916265123521"
                  className="text-sm text-gray-300 transition hover:text-orange-400"
                >
                  +91 62651 23521
                </a>
              </li>
            </ul>

            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
            >
              Contact Us
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* POLICY LINKS */}
        <div className="mt-12 border-t border-blue-800 pt-7">
          <h3 className="mb-5 text-center text-sm font-bold uppercase tracking-wider text-gray-300">
            Legal & Customer Support
          </h3>

          <div className="flex flex-wrap justify-center gap-x-7 gap-y-4">
            {policies.map((policy) => {
              const Icon = policy.icon;

              return (
                <Link
                  key={policy.path}
                  to={policy.path}
                  className="inline-flex items-center gap-2 text-sm text-gray-300 transition hover:text-orange-400"
                >
                  <Icon size={16} />
                  {policy.name}
                </Link>
              );
            })}

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm text-gray-300 transition hover:text-orange-400"
            >
              <Mail size={16} />
              Help & Support
            </Link>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="mt-7 border-t border-blue-800 pt-6 text-center">
          <p className="text-sm text-gray-400">
            © {currentYear} ServoraCare. All Rights Reserved.
          </p>

          <p className="mt-2 text-xs text-gray-500">
            Your Home, Our Care.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
