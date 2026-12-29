import hybridBikes from "../assets/images/bikes/hybridbikes.jpg";

export default function Hybrid() {
  return (
    <main className="bg-slate-50">

      {/* Hero */}
      <section className="relative w-full">
        <img
          src={hybridBikes}
          alt="Hybrid bikes"
          className="block w-full h-auto"
        />

        <div className="absolute inset-0 bg-black/45" />

        <div className="absolute inset-0 z-10 flex items-center justify-center px-6 text-center">
          <div className="text-white">
            <h1 className="text-5xl font-black md:text-7xl">
              Hybrid Bikes
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-lg md:text-xl">
              The perfect balance of comfort, versatility, and performance.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-5xl text-center">

          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Versatile for Every Ride
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Hybrid bikes combine the comfort of a casual bike with the
            efficiency and performance needed for longer rides. They're a
            great choice for commuting, exploring, and everyday riding.
          </p>

        </div>
      </section>

      {/* Coming Soon */}
      <section className="px-6 pb-24 md:px-10">
        <div className="mx-auto max-w-7xl rounded-2xl bg-white p-10 text-center shadow-sm">

          <h2 className="text-3xl font-bold text-gray-900">
            Hybrid Bikes at Ray & Sons
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            We're working on our hybrid bike selection. Check back soon for
            bikes, brands, and more information.
          </p>

        </div>
      </section>

    </main>
  );
}