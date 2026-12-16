
import profilePhoto from "../assets/profile.jpg";
import heroImage from "../assets/page.png";
import StoryImage from "../assets/Story.jfif";

import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

import {
  ArrowRight,
  Award,
  CheckCircle,
  Globe2,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Zap,
  CalendarCheck,
  MapPin,
  Wrench,
} from "lucide-react";

function About() {
  const services = [
    "Electrician",
    "Plumber",
    "CCTV Installation",
    "AC Repair",
    "Painting",
    "Room Cleaning",
  ];

  const values = [
    {
      title: "Transparency",
      description:
        "We aim to provide clear information about service requests, applicable charges and booking updates.",
      icon: ShieldCheck,
      color: "blue",
    },
    {
      title: "Customer Focus",
      description:
        "We design our booking experience around the everyday home maintenance needs of customers.",
      icon: HeartHandshake,
      color: "orange",
    },
    {
      title: "Innovation",
      description:
        "We use digital technology to make discovering and requesting home services more convenient.",
      icon: Lightbulb,
      color: "purple",
    },
    {
      title: "Responsibility",
      description:
        "We believe in clear communication and responsible handling of customer service requests.",
      icon: Award,
      color: "green",
    },
  ];

  const howItWorks = [
    {
      number: "01",
      title: "Explore Services",
      description:
        "Browse the available home services and select the category that matches your requirement.",
    },
    {
      number: "02",
      title: "Submit a Request",
      description:
        "Provide the necessary details through the online booking process.",
    },
    {
      number: "03",
      title: "Booking Review",
      description:
        "Your request is processed based on the service requirement and technician availability.",
    },
    {
      number: "04",
      title: "Track Your Booking",
      description:
        "Log in to your customer account to check available booking updates and information.",
    },
  ];

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ServoraCare",
    url: "https://www.servoracare.in/",
    description:
      "ServoraCare is an online home-services booking platform serving customers in Gwalior, Madhya Pradesh.",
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
    knowsAbout: services,
  };

  return (
    <>
      {/* SEO */}
      <Helmet>
        <title>
          About ServoraCare | Home Services in Gwalior
        </title>

        <meta
          name="description"
          content="Learn about ServoraCare, a Gwalior-based online home-services booking platform offering electrician, plumbing, CCTV installation, AC repair, painting and room cleaning services."
        />

        <link
          rel="canonical"
          href="https://www.servoracare.in/about"
        />

        <meta
          property="og:type"
          content="website"
        />

        <meta
          property="og:title"
          content="About ServoraCare | Home Services in Gwalior"
        />

        <meta
          property="og:description"
          content="Discover ServoraCare, its mission, services and online home-service booking process in Gwalior."
        />

        <meta
          property="og:url"
          content="https://www.servoracare.in/about"
        />

        <meta
          property="og:site_name"
          content="ServoraCare"
        />

        <meta
          name="twitter:card"
          content="summary"
        />

        <meta
          name="twitter:title"
          content="About ServoraCare"
        />

        <meta
          name="twitter:description"
          content="Learn about ServoraCare and its home-service booking platform in Gwalior."
        />

        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>
      </Helmet>

      <main className="min-h-screen overflow-x-hidden bg-white text-gray-800">

        {/* HERO SECTION */}
        <section className="relative flex min-h-[600px] items-center overflow-hidden lg:min-h-[680px]">

          <img
            src={heroImage}
            alt="ServoraCare home services"
            className="absolute inset-0 h-full w-full object-cover"
            fetchPriority="high"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-blue-950/90 to-blue-900/60" />

          <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-orange-500/20 blur-3xl" />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 lg:px-10">

            <div className="max-w-4xl">

              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md">
                <Sparkles size={16} className="text-orange-400" />
                About ServoraCare
              </div>

              <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                Making Home Services
                <span className="block text-orange-400">
                  Easier in Gwalior
                </span>
              </h1>

              <p className="mt-7 max-w-3xl text-base leading-8 text-blue-100 sm:text-lg lg:text-xl">
                ServoraCare is an online home-services booking
                platform that helps customers explore and request
                services for everyday household repair,
                maintenance and improvement needs.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">

                <Link
                  to="/services"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-7 py-3.5 font-semibold text-white shadow-xl transition hover:bg-orange-600"
                >
                  Explore Our Services
                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                </Link>

                <a
                  href="#our-story"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-7 py-3.5 font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
                >
                  Discover Our Story
                </a>

              </div>

              <div className="mt-9 flex items-center gap-2 text-sm text-blue-100">
                <MapPin size={18} className="text-orange-400" />
                Gwalior, Madhya Pradesh, India
              </div>

            </div>
          </div>
        </section>

        {/* INFORMATION STRIP */}
        <section className="relative z-20 -mt-10 px-5">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl">

            <div className="grid grid-cols-2 divide-x divide-y divide-gray-100 md:grid-cols-4 md:divide-y-0">

              <div className="p-5 text-center sm:p-8">
                <MapPin className="mx-auto mb-3 text-orange-500" size={28} />
                <h3 className="text-lg font-bold text-blue-900">
                  Gwalior Focus
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Local service platform
                </p>
              </div>

              <div className="p-5 text-center sm:p-8">
                <Wrench className="mx-auto mb-3 text-orange-500" size={28} />
                <h3 className="text-lg font-bold text-blue-900">
                  Six Categories
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Household services
                </p>
              </div>

              <div className="p-5 text-center sm:p-8">
                <CalendarCheck className="mx-auto mb-3 text-orange-500" size={28} />
                <h3 className="text-lg font-bold text-blue-900">
                  Online Booking
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Submit service requests
                </p>
              </div>

              <div className="p-5 text-center sm:p-8">
                <Users className="mx-auto mb-3 text-orange-500" size={28} />
                <h3 className="text-lg font-bold text-blue-900">
                  Customer Focus
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Designed around your needs
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* WHO WE ARE */}
        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-32">

          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

            <div className="relative">
              <div className="absolute -left-5 -top-5 -z-10 h-24 w-24 rounded-2xl bg-orange-100" />

              <img
                src={heroImage}
                alt="Home service solutions offered through ServoraCare"
                loading="lazy"
                className="h-[400px] w-full rounded-3xl object-cover shadow-2xl sm:h-[500px]"
              />

              <div className="absolute -bottom-6 right-4 max-w-[240px] rounded-2xl border border-gray-100 bg-white p-5 shadow-xl sm:right-6">

                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100">
                    <CheckCircle className="text-orange-500" size={24} />
                  </div>

                  <div>
                    <p className="font-bold text-blue-900">
                      Your Home, Our Care
                    </p>
                    <p className="text-xs text-gray-500">
                      Our service philosophy
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>

              <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
                Who We Are
              </span>

              <h2 className="mt-4 text-4xl font-bold leading-tight text-blue-900 sm:text-5xl">
                A Digital Platform for
                <span className="text-orange-500">
                  {" "}Everyday Home Needs
                </span>
              </h2>

              <p className="mt-7 text-lg leading-8 text-gray-600">
                ServoraCare is an online home-services booking
                platform based in Gwalior, Madhya Pradesh.
                It provides customers with a digital way to
                explore available household services and submit
                service requests.
              </p>

              <p className="mt-5 text-lg leading-8 text-gray-600">
                From electrical repairs and plumbing to CCTV
                installation, AC repair, painting and room
                cleaning, our platform brings different household
                service categories together in one place.
              </p>

              <p className="mt-5 text-lg leading-8 text-gray-600">
                Our goal is to make the process of discovering
                services, submitting booking requests and
                following booking updates easier for customers.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Six home-service categories in one platform",
                  "Online service request submission",
                  "Booking processing based on availability",
                  "Customer account for booking information",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle
                      size={21}
                      className="mt-1 shrink-0 text-green-500"
                    />
                    <span className="font-medium text-gray-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* OUR SERVICES */}
        <section className="bg-slate-50 py-24">

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

            <div className="mx-auto max-w-3xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
                What We Offer
              </span>

              <h2 className="mt-4 text-4xl font-bold text-blue-900 sm:text-5xl">
                Home Services Available on ServoraCare
              </h2>

              <p className="mt-5 text-lg leading-8 text-gray-600">
                Explore the household service categories available
                through our online booking platform.
              </p>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

              {services.map((service) => (
                <div
                  key={service}
                  className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100">
                    <Wrench className="text-orange-500" size={24} />
                  </div>

                  <h3 className="text-xl font-bold text-blue-900">
                    {service}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    Explore this service category and submit a
                    request based on your household requirements.
                  </p>

                  <Link
                    to="/services"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-orange-600 hover:text-orange-700"
                  >
                    View Services
                    <ArrowRight size={16} />
                  </Link>
                </div>
              ))}

            </div>

          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10">

          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              Booking Process
            </span>

            <h2 className="mt-4 text-4xl font-bold text-blue-900 sm:text-5xl">
              How ServoraCare Works
            </h2>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              A simple overview of how customers can use the
              ServoraCare platform.
            </p>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

            {howItWorks.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm"
              >
                <span className="text-4xl font-extrabold text-orange-400">
                  {step.number}
                </span>

                <h3 className="mt-5 text-xl font-bold text-blue-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}

          </div>

        </section>

        {/* OUR STORY */}
        <section
          id="our-story"
          className="bg-slate-50 py-24 lg:py-32"
        >

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

            <div className="mx-auto max-w-3xl text-center">

              <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
                Our Journey
              </span>

              <h2 className="mt-4 text-4xl font-bold text-blue-900 sm:text-5xl">
                The Story Behind ServoraCare
              </h2>

              <p className="mt-5 text-lg leading-8 text-gray-600">
                Built around a simple idea: make everyday home
                service requests easier to discover and manage.
              </p>

            </div>

            <div className="mt-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

              <div className="order-2 space-y-7 lg:order-1">

                <div className="flex gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100">
                    <Target className="text-orange-500" size={24} />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-blue-900">
                      A Practical Idea
                    </h3>

                    <p className="mt-2 leading-7 text-gray-600">
                      Finding the right person for household
                      maintenance can take time. ServoraCare was
                      created to provide a digital platform where
                      customers can explore different service
                      categories and submit their requirements.
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100">
                    <Zap className="text-blue-700" size={24} />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-blue-900">
                      Technology and Services
                    </h3>

                    <p className="mt-2 leading-7 text-gray-600">
                      Our platform combines online booking
                      functionality with a service-request
                      management process to help customers
                      follow their booking information.
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-100">
                    <Globe2 className="text-green-600" size={24} />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-blue-900">
                      Growing Step by Step
                    </h3>

                    <p className="mt-2 leading-7 text-gray-600">
                      We are focused on building our home-service
                      platform in Gwalior and improving the
                      experience through customer feedback and
                      continued development.
                    </p>
                  </div>
                </div>

              </div>

              <div className="order-1 lg:order-2">
                <img
                  src={StoryImage}
                  alt="ServoraCare journey and story"
                  loading="lazy"
                  className="h-[400px] w-full rounded-3xl object-cover shadow-2xl sm:h-[500px]"
                />
              </div>

            </div>

          </div>
        </section>

        {/* FOUNDER */}
        <section className="py-24 lg:py-32">

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

            <div className="grid items-center gap-12 lg:grid-cols-[380px_1fr] lg:gap-20">

              <div className="mx-auto w-full max-w-[380px] overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl">

                <img
                  src={profilePhoto}
                  alt="Boby Singh, Founder of ServoraCare"
                  loading="lazy"
                  className="h-[420px] w-full object-cover"
                />

                <div className="p-6 text-center">
                  <h3 className="text-2xl font-bold text-blue-900">
                    Boby Singh
                  </h3>

                  <p className="mt-1 font-semibold text-orange-500">
                    Founder & CEO
                  </p>

                  <p className="mt-3 text-sm text-gray-500">
                    ServoraCare
                  </p>
                </div>

              </div>

              <div>

                <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
                  Leadership
                </span>

                <h2 className="mt-4 text-4xl font-bold leading-tight text-blue-900 sm:text-5xl">
                  The Person Behind
                  <span className="block text-orange-500">
                    ServoraCare
                  </span>
                </h2>

                <div className="mt-8 space-y-5 text-lg leading-8 text-gray-600">

                  <p>
                    ServoraCare was founded by Boby Singh with
                    the objective of making household service
                    requests more convenient through technology.
                  </p>

                  <p>
                    The platform brings multiple home-service
                    categories together and provides customers
                    with an online way to submit and follow
                    their service requests.
                  </p>

                  <p>
                    The focus is on developing a useful,
                    accessible platform, building service
                    operations and improving the customer
                    experience step by step.
                  </p>

                </div>

                <p className="mt-8 font-bold text-blue-900">
                  Boby Singh
                </p>

                <p className="text-sm text-gray-500">
                  Founder & CEO, ServoraCare
                </p>

              </div>

            </div>

          </div>
        </section>

        {/* MISSION AND VISION */}
        <section className="bg-slate-50 py-24">

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

            <div className="text-center">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
                What Drives Us
              </span>

              <h2 className="mt-4 text-4xl font-bold text-blue-900 sm:text-5xl">
                Our Mission & Vision
              </h2>
            </div>

            <div className="mt-14 grid gap-8 md:grid-cols-2">

              <div className="relative overflow-hidden rounded-3xl bg-blue-900 p-8 text-white shadow-xl sm:p-10">

                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/5" />

                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                  <Target size={28} />
                </div>

                <h3 className="text-3xl font-bold">
                  Our Mission
                </h3>

                <p className="mt-5 text-lg leading-8 text-blue-100">
                  To simplify household service requests by
                  providing a convenient online platform that
                  connects customer requirements with available
                  home-service professionals.
                </p>

              </div>

              <div className="relative overflow-hidden rounded-3xl bg-orange-500 p-8 text-white shadow-xl sm:p-10">

                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10" />

                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
                  <Globe2 size={28} />
                </div>

                <h3 className="text-3xl font-bold">
                  Our Vision
                </h3>

                <p className="mt-5 text-lg leading-8 text-orange-50">
                  To develop a useful and accessible digital
                  home-service platform, grow our service
                  operations and make household maintenance
                  easier for more customers.
                </p>

              </div>

            </div>

          </div>
        </section>

        {/* CORE VALUES */}
        <section className="py-24 lg:py-32">

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

            <div className="mx-auto max-w-3xl text-center">

              <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
                What We Believe
              </span>

              <h2 className="mt-4 text-4xl font-bold text-blue-900 sm:text-5xl">
                Our Core Values
              </h2>

              <p className="mt-5 text-lg text-gray-600">
                The principles that guide the development
                of our platform and customer experience.
              </p>

            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

              {values.map((value) => {
                const Icon = value.icon;

                const colorClasses = {
                  blue: "bg-blue-50 text-blue-700 group-hover:bg-blue-900",
                  orange: "bg-orange-50 text-orange-500 group-hover:bg-orange-500",
                  purple: "bg-purple-50 text-purple-600 group-hover:bg-purple-600",
                  green: "bg-green-50 text-green-600 group-hover:bg-green-600",
                };

                return (
                  <div
                    key={value.title}
                    className="group rounded-3xl border border-gray-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                  >

                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl transition ${colorClasses[value.color]}`}
                    >
                      <Icon
                        size={28}
                        className="transition group-hover:text-white"
                      />
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-blue-900">
                      {value.title}
                    </h3>

                    <p className="mt-3 leading-7 text-gray-600">
                      {value.description}
                    </p>

                  </div>
                );
              })}

            </div>

          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative overflow-hidden bg-blue-950">

          <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />

          <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />

          <div className="relative mx-auto max-w-5xl px-5 py-24 text-center sm:px-8">

            <div className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
              <Sparkles size={16} />
              ServoraCare
            </div>

            <h2 className="mt-5 text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
              Your Home Deserves
              <span className="block text-orange-400">
                Care and Attention
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-blue-100 sm:text-xl">
              Explore our home-service categories and submit
              a service request through ServoraCare.
            </p>

            <Link
              to="/services"
              className="group mt-9 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-8 py-4 font-bold text-white shadow-xl transition hover:bg-orange-600"
            >
              Explore Services
              <ArrowRight
                size={20}
                className="transition group-hover:translate-x-1"
              />
            </Link>

            <p className="mt-5 text-sm text-blue-200">
              Service confirmation depends on availability.
            </p>

          </div>
        </section>

      </main>
    </>
  );
}

export default About;
