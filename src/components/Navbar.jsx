import { Menu } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-md z-50 border-b border-green-500/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold">
          Kigali<span className="text-[#00FF5A]">Ride</span>
        </h1>

        <div className="hidden md:flex gap-8">
          <a href="#services">Services</a>
          <a href="#market">Market</a>
          <a href="#vision">Vision</a>
          <a href="#contact">Contact</a>
        </div>

        <button className="md:hidden">
          <Menu />
        </button>

      </div>
    </nav>
  );
}