import gravelBikes from "../assets/images/bikes/gravelbikes.avif";

export default function Gravel() {
  return (
    <main className="bg-slate-50">

      {/* Hero */}
      <section className="relative w-full">
        <img
          src={gravelBikes}
          alt="Gravel bikes"
          className="block w-full h-auto"
        />

        <div className="absolute inset-0 bg-black/45" />

        <div className="absolute inset-0 z-10 flex items-center justify-center px-6 text-center">
          <div className="text-white">
            <h1 className="text-5xl font-black md:text-7xl">
              Gravel Bikes
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-lg md:text-xl">
              Built to take you beyond the pavement and onto every adventure.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-5xl text-center">

          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Go Beyond the Road
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Gravel bikes are designed for riders who want the freedom to
            explore both paved roads and unpaved trails. With a balance of
            speed, comfort, and versatility, they're ready for wherever the
            ride takes you.
          </p>

        </div>
      </section>

      {/* Coming Soon */}
      <section className="px-6 pb-24 md:px-10">
        <div className="mx-auto max-w-7xl rounded-2xl bg-white p-10 text-center shadow-sm">

          <h2 className="text-3xl font-bold text-gray-900">
            Gravel Bikes at Ray & Sons
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            We're working on our gravel bike selection. Check back soon for
            bikes, brands, and more information.
          </p>

        </div>
      </section>

    </main>
  );
}