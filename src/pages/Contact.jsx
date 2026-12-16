
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
  FaPaperPlane,
} from "react-icons/fa";

const WHATSAPP_NUMBER = "916265123521";
const PHONE_NUMBER = "+916265123521";
const EMAIL = "support@servoracare.in";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const cleanData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    if (
      !cleanData.name ||
      !cleanData.email ||
      !cleanData.phone ||
      !cleanData.subject ||
      !cleanData.message
    ) {
      setError("Please complete all fields before submitting.");
      return;
    }

    const whatsappMessage = `New Contact Query - ServoraCare

Name: ${cleanData.name}
Email: ${cleanData.email}
Phone: ${cleanData.phone}
Subject: ${cleanData.subject}

Message:
${cleanData.message}`;

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    // Open WhatsApp before clearing the form.
    const whatsappWindow = window.open(
      whatsappURL,
      "_blank"
    );

    if (!whatsappWindow) {
      setError(
        "Your browser blocked the WhatsApp window. Please allow pop-ups and try again."
      );
      return;
    }

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  const socialLinks = [
    {
      name: "Facebook",
      url: "https://www.facebook.com/Boby.Singh.saini.908/",
      icon: <FaFacebook />,
      style:
        "bg-blue-50 text-blue-700 hover:bg-blue-900",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/servoracare.in",
      icon: <FaInstagram />,
      style:
        "bg-pink-50 text-pink-600 hover:bg-pink-600",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/company/servoracare/",
      icon: <FaLinkedin />,
      style:
        "bg-blue-50 text-blue-700 hover:bg-blue-700",
    },
    {
      name: "WhatsApp",
      url: `https://wa.me/${WHATSAPP_NUMBER}`,
      icon: <FaWhatsapp />,
      style:
        "bg-green-50 text-green-600 hover:bg-green-500",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          Contact ServoraCare | Home Services in Gwalior
        </title>

        <meta
          name="description"
          content="Contact ServoraCare in Gwalior, Madhya Pradesh for electrician, plumbing, CCTV installation, AC repair, painting and room cleaning services. Reach us by phone, email or WhatsApp."
        />

        <link
          rel="canonical"
          href="https://www.servoracare.in/contact"
        />

        <meta
          property="og:title"
          content="Contact ServoraCare | Gwalior"
        />

        <meta
          property="og:description"
          content="Have a question about home services in Gwalior? Contact ServoraCare by phone, email or WhatsApp."
        />

        <meta
          property="og:url"
          content="https://www.servoracare.in/contact"
        />

        <meta
          property="og:type"
          content="website"
        />

        <meta
          name="robots"
          content="index, follow"
        />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "ServoraCare",
            url: "https://www.servoracare.in/",
            description:
              "ServoraCare is an online home services platform serving customers in Gwalior, Madhya Pradesh.",
            email: EMAIL,
            telephone: PHONE_NUMBER,
            founder: {
              "@type": "Person",
              name: "Boby Singh",
            },
            areaServed: {
              "@type": "City",
              name: "Gwalior",
              containedInPlace: {
                "@type": "State",
                name: "Madhya Pradesh",
              },
            },
            sameAs: [
              "https://www.facebook.com/Boby.Singh.saini.908/",
              "https://www.instagram.com/servoracare.in",
              "https://www.linkedin.com/company/servoracare/",
            ],
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-slate-50">

        {/* HERO */}

        <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 text-white">

          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-blue-300 blur-3xl" />
          </div>

          <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-24">

            <div className="max-w-3xl">

              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
                <FaWhatsapp className="text-green-400" />
                We're here to help
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Let's Talk About
                <span className="text-orange-400">
                  {" "}Your Service Needs
                </span>
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-blue-100 max-w-2xl leading-relaxed">
                Have a question, need a home service, or want to
                work with ServoraCare? Contact our team for
                assistance with our services and booking process.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">

                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="inline-flex items-center gap-3 bg-white text-blue-900 px-6 py-3.5 rounded-xl font-semibold hover:bg-blue-50 transition shadow-lg"
                >
                  <FaPhoneAlt />
                  Call Us
                </a>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-green-500 text-white px-6 py-3.5 rounded-xl font-semibold hover:bg-green-600 transition shadow-lg"
                >
                  <FaWhatsapp />
                  WhatsApp Us
                </a>

              </div>

            </div>
          </div>
        </section>

        {/* MAIN CONTENT */}

        <main className="max-w-7xl mx-auto px-6 py-14 lg:py-20">

          <div className="grid lg:grid-cols-5 gap-8">

            {/* CONTACT INFORMATION */}

            <section
              className="lg:col-span-2"
              aria-labelledby="contact-information"
            >

              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-7 sm:p-9">

                <div className="mb-8">

                  <span className="text-sm font-semibold text-orange-500 uppercase tracking-wider">
                    Contact Information
                  </span>

                  <h2
                    id="contact-information"
                    className="text-3xl font-bold text-slate-900 mt-2"
                  >
                    Get in Touch
                  </h2>

                  <p className="text-slate-500 mt-3 leading-relaxed">
                    Contact ServoraCare through phone, email or
                    WhatsApp for questions about services,
                    bookings and customer support.
                  </p>

                </div>

                <div className="space-y-6">

                  {/* PHONE */}

                  <a
                    href={`tel:${PHONE_NUMBER}`}
                    className="group flex items-start gap-4"
                  >

                    <div className="w-12 h-12 shrink-0 rounded-xl bg-blue-50 flex items-center justify-center group-hover:bg-blue-900 transition">
                      <FaPhoneAlt className="text-blue-700 group-hover:text-white transition" />
                    </div>

                    <div>
                      <p className="text-sm text-slate-400 font-medium">
                        Phone
                      </p>

                      <p className="font-semibold text-slate-900 mt-1">
                        +91 62651 23521
                      </p>
                    </div>

                  </a>

                  {/* EMAIL */}

                  <a
                    href={`mailto:${EMAIL}`}
                    className="group flex items-start gap-4"
                  >

                    <div className="w-12 h-12 shrink-0 rounded-xl bg-orange-50 flex items-center justify-center group-hover:bg-orange-500 transition">
                      <FaEnvelope className="text-orange-500 group-hover:text-white transition" />
                    </div>

                    <div>
                      <p className="text-sm text-slate-400 font-medium">
                        Email
                      </p>

                      <p className="font-semibold text-slate-900 mt-1 break-all">
                        {EMAIL}
                      </p>
                    </div>

                  </a>

                  {/* SERVICE AREA */}

                  <div className="flex items-start gap-4">

                    <div className="w-12 h-12 shrink-0 rounded-xl bg-green-50 flex items-center justify-center">
                      <FaMapMarkerAlt className="text-green-600" />
                    </div>

                    <div>
                      <p className="text-sm text-slate-400 font-medium">
                        Service Area
                      </p>

                      <p className="font-semibold text-slate-900 mt-1">
                        Gwalior, Madhya Pradesh
                      </p>

                      <p className="text-sm text-slate-500 mt-1">
                        474005, India
                      </p>
                    </div>

                  </div>

                  {/* WORKING HOURS */}

                  <div className="flex items-start gap-4">

                    <div className="w-12 h-12 shrink-0 rounded-xl bg-purple-50 flex items-center justify-center">
                      <FaClock className="text-purple-600" />
                    </div>

                    <div>
                      <p className="text-sm text-slate-400 font-medium">
                        Support Hours
                      </p>

                      <p className="font-semibold text-slate-900 mt-1">
                        Monday - Saturday
                      </p>

                      <p className="text-sm text-slate-500 mt-1">
                        9:30 AM - 6:30 PM
                      </p>

                    </div>

                  </div>

                </div>

                {/* SOCIAL LINKS */}

                <div className="border-t border-slate-200 mt-9 pt-8">

                  <p className="text-sm font-semibold text-slate-700 mb-4">
                    Follow ServoraCare
                  </p>

                  <div className="flex gap-3">

                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        className={`w-11 h-11 rounded-xl flex items-center justify-center text-lg text-white transition ${social.style}`}
                      >
                        {social.icon}
                      </a>
                    ))}

                  </div>

                </div>

              </div>
            </section>

            {/* CONTACT FORM */}

            <section
              className="lg:col-span-3"
              aria-labelledby="contact-form-heading"
            >

              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-7 sm:p-9">

                <div className="mb-8">

                  <span className="text-sm font-semibold text-orange-500 uppercase tracking-wider">
                    Send Us a Message
                  </span>

                  <h2
                    id="contact-form-heading"
                    className="text-3xl font-bold text-slate-900 mt-2"
                  >
                    How Can We Help?
                  </h2>

                  <p className="text-slate-500 mt-3">
                    Complete the form below to prepare your
                    message in WhatsApp.
                  </p>

                </div>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >

                  {/* NAME AND EMAIL */}

                  <div className="grid sm:grid-cols-2 gap-5">

                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-slate-700 mb-2"
                      >
                        Full Name
                      </label>

                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        autoComplete="name"
                        maxLength={80}
                        required
                        className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3.5 outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-slate-700 mb-2"
                      >
                        Email Address
                      </label>

                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        autoComplete="email"
                        maxLength={120}
                        required
                        className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3.5 outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                      />
                    </div>

                  </div>

                  {/* PHONE AND SUBJECT */}

                  <div className="grid sm:grid-cols-2 gap-5">

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-semibold text-slate-700 mb-2"
                      >
                        Phone Number
                      </label>

                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        autoComplete="tel"
                        pattern="[0-9+\-\s]{10,15}"
                        maxLength={15}
                        required
                        className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3.5 outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-sm font-semibold text-slate-700 mb-2"
                      >
                        Subject
                      </label>

                      <input
                        id="contact-subject"
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="How can we help?"
                        maxLength={120}
                        required
                        className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3.5 outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                      />
                    </div>

                  </div>

                  {/* MESSAGE */}

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-slate-700 mb-2"
                    >
                      Your Message
                    </label>

                    <textarea
                      id="contact-message"
                      rows={6}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help you..."
                      maxLength={2000}
                      required
                      className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3.5 outline-none resize-y transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    />
                  </div>

                  {/* PRIVACY NOTICE */}

                  <p className="text-xs text-slate-500 leading-relaxed">
                    By submitting this form, you agree that the
                    information entered will be included in a
                    WhatsApp message addressed to ServoraCare.
                    WhatsApp will handle that communication under
                    its own privacy policy. Please avoid sharing
                    passwords or sensitive personal information.
                  </p>

                  {/* ERROR */}

                  {error && (
                    <p
                      role="alert"
                      className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl p-3"
                    >
                      {error}
                    </p>
                  )}

                  {/* SUBMIT */}

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-3 bg-blue-900 hover:bg-blue-800 text-white py-4 rounded-xl text-base font-semibold transition shadow-lg shadow-blue-900/20"
                  >
                    <FaPaperPlane />
                    Send Message on WhatsApp
                  </button>

                  <p className="text-xs text-center text-slate-400">
                    Your WhatsApp application will open with
                    your message ready to send. You must press
                    Send in WhatsApp to deliver it.
                  </p>

                </form>

              </div>
            </section>

          </div>

          {/* LOCATION */}

          <section className="mt-10">

            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">

              <div className="px-7 py-6 border-b border-slate-200">

                <div className="flex items-center gap-3">

                  <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center">
                    <FaMapMarkerAlt className="text-green-600" />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      ServoraCare Service Area
                    </h2>

                    <p className="text-sm text-slate-500">
                      Gwalior, Madhya Pradesh, India
                    </p>
                  </div>

                </div>

              </div>

              <iframe
                title="Map showing Gwalior Madhya Pradesh"
                src="https://www.google.com/maps?q=Gwalior%2C%20Madhya%20Pradesh%2C%20India&output=embed"
                width="100%"
                height="420"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />

            </div>

          </section>

        </main>

        {/* BOTTOM CTA */}

        <section className="bg-blue-950 text-white">

          <div className="max-w-7xl mx-auto px-6 py-12">

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

              <div>
                <h2 className="text-2xl sm:text-3xl font-bold">
                  Need Assistance?
                </h2>

                <p className="text-blue-200 mt-2">
                  Contact ServoraCare for questions about our
                  home services and booking process.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">

                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="inline-flex items-center gap-2 bg-white text-blue-900 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition"
                >
                  <FaPhoneAlt />
                  Call Now
                </a>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-600 transition"
                >
                  <FaWhatsapp />
                  WhatsApp
                </a>

              </div>

            </div>

          </div>

        </section>

      </div>
    </>
  );
}

export default Contact;
