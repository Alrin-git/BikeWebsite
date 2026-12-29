import shop from "../assets/images/shop/RayAndSonsShop.jpg";

export default function About() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-16 px-8 lg:flex-row">

        {/* Shop Image */}
        <div className="flex flex-1 justify-center lg:justify-end">
          <img
            src={shop}
            alt="Ray & Sons Cyclery storefront"
            className="w-full max-w-3xl rounded-3xl object-cover shadow-2xl transition duration-500 hover:scale-[1.02]"
          />
        </div>

        {/* Text */}
        <div className="flex-1 lg:pl-8">
          <p className="mb-3 text-lg font-semibold uppercase tracking-widest text-blue-600">
            About Us
          </p>

          <h1 className="mb-8 text-5xl font-black text-gray-900">
            A Local Bike Shop Built on Passion
          </h1>

          <p className="mb-6 text-lg leading-8 text-gray-600">
            Ray & Sons Cyclery has proudly served cyclists throughout the
            Maynard community for decades. Whether you're purchasing your
            first bike, upgrading to your dream ride, or bringing in a bike
            for repairs, our goal has always been the same: provide honest,
            knowledgeable service that keeps you riding.
          </p>

          <p className="mb-6 text-lg leading-8 text-gray-600">
            We carry quality bicycles from trusted manufacturers and offer
            professional repair services performed by experienced mechanics.
            From casual neighborhood rides to serious road and trail
            adventures, we're here to help every rider find the perfect bike.
          </p>

          <p className="mb-10 text-lg leading-8 text-gray-600">
            As a family-owned business, we believe that every customer should
            leave our shop with confidence, knowing they've received expert
            advice, dependable service, and a bike they'll enjoy for years to
            come.
          </p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=183+Main+St+Maynard+MA"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-blue-600 px-8 py-4 text-lg font-semibold text-white transition duration-300 hover:scale-105 hover:bg-blue-700"
          >
            Visit Our Shop
          </a>
        </div>
      </div>
    </section>
  );
}