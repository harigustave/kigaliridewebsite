import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#050505] border-t border-green-500/20 py-8 px-6"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">
            Kigali<span className="text-[#00FF5A]">Ride</span>
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Building Africa's mobility future.
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm">
          <Link
            to="/privacy-policy"
            className="text-gray-300 hover:text-[#00FF5A] transition"
          >
            Privacy Policy
          </Link>

          <a
            href="mailto:info@kigaliride.com"
            className="text-gray-300 hover:text-[#00FF5A] transition"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}