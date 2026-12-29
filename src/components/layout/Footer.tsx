import logo from "../../assets/images/logos/logo.jpg";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200">

      <div className="mx-auto max-w-7xl px-8 py-12">

        <div className="flex flex-col items-center text-center">

          <img
            src={logo}
            alt="Ray & Sons Cyclery"
            className="mb-5 h-20 w-auto rounded-lg"
          />

          <h2 className="text-2xl font-bold">
            Ray & Sons Cyclery
          </h2>

          <p className="mt-4 max-w-xl text-slate-300">
            Your local destination for quality bicycles,
            professional repairs, and friendly service.
          </p>

          <div className="mt-8 space-y-2">

            <p>
              Address: 183 Main St, M
              
              
              
              
              
              ynard, MA
            </p>

            <p>
              Phone: (978) 897-8121
            </p>

            <p>
              Email: rayandsonsmaynard@gmail.com
            </p>

          </div>

        </div>

        <div className="mt-10 border-t border-slate-700 pt-6 text-center text-sm text-slate-400">
          © 2026 Ray & Sons Cyclery
        </div>

      </div>

    </footer>
  );
}