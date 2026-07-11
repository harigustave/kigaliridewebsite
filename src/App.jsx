import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Problem from "./components/Problem";
import Market from "./components/Market";
import Roadmap from "./components/Roadmap";
import Footer from "./components/Footer";

import PrivacyPolicy from "./components/PrivacyPolicy";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Problem />
      <Market />
      <Roadmap />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
    </Routes>
  );
}