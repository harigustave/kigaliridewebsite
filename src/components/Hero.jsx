import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">

      <div className="max-w-6xl mx-auto text-center">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          className="text-5xl md:text-7xl font-bold"
        >
          One App.
          <br />
          Every Ride.
          <br />
          <span className="text-[#00FF5A]">
            Every Move.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .5 }}
          className="mt-8 text-xl text-gray-300 max-w-3xl mx-auto"
        >
          KigaliRide connects people with Taxi Motos,
          Taxi Cars, Rental Cars and Relocation Trucks
          through a single mobility platform built for Africa.
        </motion.p>

        <div className="mt-10 flex flex-col md:flex-row gap-4 justify-center">

          <button className="neon-btn glow px-8 py-4 rounded-xl font-bold">
            Join Waitlist
          </button>

          <button className="border border-[#00FF5A] px-8 py-4 rounded-xl">
            Become a Driver
          </button>

        </div>

      </div>

    </section>
  );
}