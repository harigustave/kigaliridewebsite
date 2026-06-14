import {
  Bike,
  Car,
  Truck,
  CarFront,
} from "lucide-react";

const services = [
  {
    title: "Taxi Moto",
    icon: Bike,
    desc: "Fast and affordable motorcycle rides across Kigali.",
  },
  {
    title: "Taxi Cars",
    icon: Car,
    desc: "Comfortable rides for daily commuting and business travel.",
  },
  {
    title: "Rental Cars",
    icon: CarFront,
    desc: "Rent vehicles for personal, tourism, or corporate use.",
  },
  {
    title: "Relocation Trucks",
    icon: Truck,
    desc: "Book trucks for home and office relocation services.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 px-6 bg-[#050505]"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl md:text-5xl font-bold text-center">
          Our <span className="text-[#00FF5A]">Services</span>
        </h2>

        <p className="text-center text-gray-400 mt-4 max-w-3xl mx-auto">
          KigaliRide brings transportation,
          vehicle rentals and logistics together
          in one powerful platform.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="bg-black border border-green-500/20 rounded-3xl p-8 hover:border-[#00FF5A] transition duration-300 hover:-translate-y-2"
              >
                <Icon
                  size={50}
                  className="text-[#00FF5A]"
                />

                <h3 className="text-2xl font-bold mt-6">
                  {service.title}
                </h3>

                <p className="text-gray-400 mt-4">
                  {service.desc}
                </p>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}