import {
  Wrench,
  Bike,
  CircleDot,
  Settings,
  Zap,
  Ruler,
  ShieldCheck,
  Clock,
} from "lucide-react";

import bikeRepair from "../assets/images/BikeRepair.jpg";

export default function Services() {
  const services = [
    {
      icon: Wrench,
      title: "Bike Repairs",
      description:
        "From small adjustments to major repairs, our experienced mechanics can help get your bike back on the road.",
    },
    {
      icon: Settings,
      title: "Tune-Ups",
      description:
        "Keep your bike running smoothly with professional adjustments to the brakes, gears, drivetrain, and other components.",
    },
    {
      icon: CircleDot,
      title: "Flat & Tire Repair",
      description:
        "Flat tire? We can repair or replace tubes and help you find the right tires for your bike and riding style.",
    },
    {
      icon: Bike,
      title: "Bike Fitting",
      description:
        "A proper bike fit can improve comfort, efficiency, and control while helping you get more out of every ride.",
    },
    {
      icon: Settings,
      title: "Wheel Service",
      description:
        "We provide wheel adjustments and service to help keep your wheels straight, smooth, and ready to ride.",
    },
    {
      icon: Zap,
      title: "E-Bike Service",
      description:
        "Get help keeping your e-bike in good working condition, including mechanical service and adjustments.",
    },
  ];

  return (
    <main className="bg-slate-50">

      {/* Hero */}
      <section className="relative w-full">
        <img
          src={bikeRepair}
          alt="Bike repair at Ray & Sons"
          className="block w-full h-auto"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="absolute inset-0 z-10 flex items-center justify-center px-6 text-center">
          <div className="max-w-4xl text-white">
            <h1 className="text-5xl font-black md:text-7xl">
              Bike Services
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-lg md:text-xl">
              Professional service and expert care to keep you riding.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-4xl text-center">

          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
            Expert Service
          </p>

          <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
            Keep Your Bike Riding Its Best
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Whether your bike needs a quick adjustment or a complete
            tune-up, our goal is to make sure you can get back out riding
            with confidence.
          </p>

        </div>
      </section>

      {/* Services Grid */}
      <section className="px-6 pb-20 md:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="group rounded-2xl bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition duration-300 group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-6 text-2xl font-bold text-gray-900">
                    {service.title}
                  </h3>

                  <p className="mt-4 leading-7 text-gray-600">
                    {service.description}
                  </p>
                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* Why Ray & Sons */}
      <section className="bg-white px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">

          <div className="grid gap-12 md:grid-cols-2 md:items-center">

            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                Why Choose Us
              </p>

              <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
                Expert Care for Your Ride
              </h2>

              <p className="mt-6 text-lg leading-8 text-gray-600">
                Your bike deserves more than a quick fix. We focus on
                quality service and careful attention to detail so you can
                spend less time worrying about your bike and more time
                riding it.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">

              <div className="rounded-2xl bg-slate-50 p-6">
                <ShieldCheck className="text-blue-600" size={30} />

                <h3 className="mt-4 font-bold text-gray-900">
                  Quality Service
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Careful work designed to keep your bike performing well.
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-6">
                <Wrench className="text-blue-600" size={30} />

                <h3 className="mt-4 font-bold text-gray-900">
                  Experienced Mechanics
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Professional attention for a wide range of bike needs.
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-6">
                <Clock className="text-blue-600" size={30} />

                <h3 className="mt-4 font-bold text-gray-900">
                  Convenient Service
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Get your bike serviced and get back to riding.
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-6">
                <Ruler className="text-blue-600" size={30} />

                <h3 className="mt-4 font-bold text-gray-900">
                  Personalized Help
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Find the right service and setup for your bike.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Call to Action */}
      <section className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-5xl rounded-3xl bg-blue-600 px-8 py-14 text-center text-white shadow-lg md:px-16">

          <h2 className="text-3xl font-bold md:text-4xl">
            Need Your Bike Serviced?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-7 text-blue-100">
            Stop by Ray & Sons or get in touch with us to talk about what your
            bike needs.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">

            <a
              href="tel:+19788978121"
              className="rounded-full bg-white px-7 py-3 font-semibold text-blue-600 transition hover:scale-105 hover:bg-gray-100"
            >
              Call Us
            </a>

            <a
              href="https://www.google.com/maps/search/?api=1&query=183+Main+St+Maynard+MA"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white px-7 py-3 font-semibold text-white transition hover:bg-white hover:text-blue-600"
            >
              Visit Our Shop
            </a>

          </div>

        </div>
      </section>

    </main>
  );
}