export default function Contact() {
  return (
    <section className="bg-white">

      <div className="mx-auto max-w-5xl px-8 py-20">

        <h1 className="mb-10 text-5xl font-black text-gray-900">
          Contact Us
        </h1>

        <div className="space-y-8 rounded-3xl bg-gray-50 p-10 shadow-lg">

          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Address
            </h2>

            <p className="mt-2 text-lg text-gray-600">
              183 Main St
              <br />
              Maynard, MA
              <br />
              United States
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Phone
            </h2>

            <p className="mt-2 text-lg text-gray-600">
              (978) 897-8121
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Email
            </h2>

            <p className="mt-2 text-lg text-gray-600">
              rayandsonsmaynard@gmail.com
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}