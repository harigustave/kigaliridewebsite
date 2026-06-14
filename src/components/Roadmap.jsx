export default function Roadmap() {
  return (
    <section
      id="vision"
      className="py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl md:text-5xl font-bold text-center">
          Expansion <span className="text-[#00FF5A]">Roadmap</span>
        </h2>

        <div className="flex flex-col md:flex-row justify-between mt-20 gap-10">

          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-[#00FF5A] text-black flex items-center justify-center font-bold text-xl mx-auto">
              1
            </div>
            <h3 className="mt-4 text-2xl font-bold">
              Kigali
            </h3>
          </div>

          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-[#00FF5A] text-black flex items-center justify-center font-bold text-xl mx-auto">
              2
            </div>
            <h3 className="mt-4 text-2xl font-bold">
              Rwanda
            </h3>
          </div>

          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-[#00FF5A] text-black flex items-center justify-center font-bold text-xl mx-auto">
              3
            </div>
            <h3 className="mt-4 text-2xl font-bold">
              East Africa
            </h3>
          </div>

        </div>

      </div>
    </section>
  );
}