import hero from "../assets/images/hero/Scenic.jpg";

export default function Home() {

  return (

    <>

      <section

        className="flex h-[85vh] items-center justify-center bg-cover bg-center text-white"

        style={{
          backgroundImage:
            `linear-gradient(rgba(0,0,0,.45),rgba(0,0,0,.45)),url(${hero})`,
        }}

      >

        <div className="text-center">

          <h1 className="text-7xl font-black">

            Ride Further.

            <br />

            Ride Better.

          </h1>

          <p className="mt-6 text-2xl">

            Premium bikes. Expert service.

          </p>

        </div>

      </section>

    </>

  );

}