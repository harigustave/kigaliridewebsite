export default function Market() {
  return (
    <section
      id="market"
      className="py-24 px-6 bg-[#050505]"
    >
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-4xl md:text-5xl font-bold">
          Market <span className="text-[#00FF5A]">Opportunity</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-10 mt-16">

          <div>
            <h3 className="text-5xl font-bold text-[#00FF5A]">
              46K+
            </h3>

            <p className="mt-3 text-gray-400">
              Moto Drivers In Rwanda
            </p>
          </div>

          <div>
            <h3 className="text-5xl font-bold text-[#00FF5A]">
              10K+
            </h3>

            <p className="mt-3 text-gray-400">
              Rental & Truck Vehicles In Rwanda
            </p>
          </div>

          <div>
            <h3 className="text-5xl font-bold text-[#00FF5A]">
              150M+
            </h3>

            <p className="mt-3 text-gray-400">
              East Africa Population
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}