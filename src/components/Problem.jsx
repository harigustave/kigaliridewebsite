export default function Problem() {
  return (
    <section className="py-24 px-6">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl md:text-5xl font-bold text-center">
          The <span className="text-[#00FF5A]">Problem</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          <div className="bg-[#0A0A0A] p-8 rounded-3xl">
            <h3 className="text-2xl font-bold">
              Fragmented Services
            </h3>

            <p className="text-gray-400 mt-4">
              Transport, rentals and moving
              services operate separately.
            </p>
          </div>

          <div className="bg-[#0A0A0A] p-8 rounded-3xl">
            <h3 className="text-2xl font-bold">
              Informal Market
            </h3>

            <p className="text-gray-400 mt-4">
              Many rental cars and relocation
              trucks are coordinated through
              WhatsApp and phone calls.
            </p>
          </div>

          <div className="bg-[#0A0A0A] p-8 rounded-3xl">
            <h3 className="text-2xl font-bold">
              Poor User Experience
            </h3>

            <p className="text-gray-400 mt-4">
              Customers waste time searching
              for available vehicles.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}