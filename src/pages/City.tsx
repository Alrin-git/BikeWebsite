import cityBikes from "../assets/images/bikes/citybikes.jpg";

export default function City() {
  return (
    <main className="bg-slate-50">

      {/* Hero */}
      <section className="relative w-full">
        <img
          src={cityBikes}
          alt="City bikes"
          className="block w-full h-auto"
        />

        <div className="absolute inset-0 bg-black/45" />

        <div className="absolute inset-0 z-10 flex items-center justify-center px-6 text-center">
          <div className="text-white">
            <h1 className="text-5xl font-black md:text-7xl">
              City Bikes
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-lg md:text-xl">
              Comfortable, practical, and ready for everyday adventures.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-5xl text-center">

          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Made for Everyday Riding
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Whether you're commuting, running errands, or exploring around
            town, city bikes offer a comfortable and convenient way to get
            where you're going.
          </p>

        </div>
      </section>

      {/* Coming Soon */}
      <section className="px-6 pb-24 md:px-10">
        <div className="mx-auto max-w-7xl rounded-2xl bg-white p-10 text-center shadow-sm">

          <h2 className="text-3xl font-bold text-gray-900">
            City Bikes at Ray & Sons
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            We're working on our city bike selection. Check back soon for
            bikes, brands, and more information.
          </p>

        </div>
      </section>

    </main>
  );
}