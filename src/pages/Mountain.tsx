import {
  ArrowRight,
  Bike,
  Mountain as MountainIcon,
  Gauge,
  ShieldCheck,
  Route,
  Settings,
} from "lucide-react";

import mountainBikes from "../assets/images/bikes/mountainbikes.jpg";

export default function Mountain() {
  return (
    <main className="bg-slate-50">
      {/* Hero */}
      <section className="relative w-full">
        <img
          src={mountainBikes}
          alt="Mountain bikes"
          className="block w-full h-auto"
        />

        <div className="absolute inset-0 bg-black/45" />

        <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
          <div className="text-white">
            <h1 className="text-5xl font-black md:text-7xl">
              Mountain Bikes
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-lg md:text-xl">
              Built for trails, climbs, and everything beyond the pavement.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
            Find Your Ride
          </p>

          <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
            Ready for the Trail
          </h2>

          <p className="mx-auto mt-6 text-lg leading-8 text-gray-600">
            Mountain bikes are designed for control, stability, and confidence
            on trails and rough terrain. Whether you're just getting started
            or looking for something built for serious riding, there's a
            mountain bike for you.
          </p>
        </div>
      </section>

      {/* Bike Types */}
      <section className="bg-white px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Explore Your Options
            </p>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Mountain Bikes for Every Rider
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Trail */}
            <div className="rounded-2xl bg-slate-50 p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <MountainIcon className="text-blue-600" size={32} />

              <h3 className="mt-5 text-2xl font-bold text-gray-900">
                Trail Bikes
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                A versatile choice for riders who want to climb efficiently
                while still being ready for technical descents.
              </p>
            </div>

            {/* Cross Country */}
            <div className="rounded-2xl bg-slate-50 p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <Gauge className="text-blue-600" size={32} />

              <h3 className="mt-5 text-2xl font-bold text-gray-900">
                Cross-Country
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                Lightweight and efficient bikes designed for speed, climbing,
                endurance, and longer trail rides.
              </p>
            </div>

            {/* Enduro */}
            <div className="rounded-2xl bg-slate-50 p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <Route className="text-blue-600" size={32} />

              <h3 className="mt-5 text-2xl font-bold text-gray-900">
                Enduro
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                Built for aggressive trails, steep descents, and riders who
                want extra suspension and control.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Brands */}
      <section className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Bike Brands
            </p>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Explore Mountain Bikes
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Check out mountain bikes from some of the industry's leading
              manufacturers.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Trek */}
            <a
              href="https://www.trekbikes.com/us/en_US/bikes/mountain-bikes/"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Bike className="text-blue-600" size={30} />

              <h3 className="mt-5 text-2xl font-bold text-gray-900">Trek</h3>

              <p className="mt-2 text-gray-600">
                Explore Trek's mountain bike lineup.
              </p>

              <span className="mt-5 flex items-center gap-2 font-semibold text-blue-600">
                View Bikes
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </span>
            </a>

            {/* Specialized */}
            <a
              href="https://www.specialized.com/us/en/shop/bikes/mountain-bikes"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <MountainIcon className="text-blue-600" size={30} />

              <h3 className="mt-5 text-2xl font-bold text-gray-900">
                Specialized
              </h3>

              <p className="mt-2 text-gray-600">
                Explore Specialized's mountain bike lineup.
              </p>

              <span className="mt-5 flex items-center gap-2 font-semibold text-blue-600">
                View Bikes
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </span>
            </a>

            {/* Cannondale */}
            <a
              href="https://www.cannondale.com/en-us/bikes/mountain"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Settings className="text-blue-600" size={30} />

              <h3 className="mt-5 text-2xl font-bold text-gray-900">
                Cannondale
              </h3>

              <p className="mt-2 text-gray-600">
                Explore Cannondale's mountain bike lineup.
              </p>

              <span className="mt-5 flex items-center gap-2 font-semibold text-blue-600">
                View Bikes
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              Why Ride a Mountain Bike?
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 p-8 text-center">
              <ShieldCheck
                className="mx-auto text-blue-600"
                size={34}
              />

              <h3 className="mt-5 text-xl font-bold text-gray-900">
                Built to Last
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                Durable frames and components designed to handle demanding
                terrain.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-8 text-center">
              <MountainIcon
                className="mx-auto text-blue-600"
                size={34}
              />

              <h3 className="mt-5 text-xl font-bold text-gray-900">
                Better Control
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                Wide tires, suspension, and powerful brakes help you stay in
                control on the trail.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-8 text-center">
              <Route
                className="mx-auto text-blue-600"
                size={34}
              />

              <h3 className="mt-5 text-xl font-bold text-gray-900">
                More Adventure
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                Take your riding beyond paved roads and explore new trails.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-5xl rounded-3xl bg-blue-600 px-8 py-14 text-center text-white">
          <h2 className="text-3xl font-bold md:text-4xl">
            Find Your Mountain Bike
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-blue-100">
            Not sure which mountain bike is right for you? Stop by Ray & Sons
            and let us help you find the right ride.
          </p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=183+Main+St+Maynard+MA"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-semibold text-blue-600 transition hover:scale-105 hover:bg-gray-100"
          >
            Visit Our Shop
            <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}