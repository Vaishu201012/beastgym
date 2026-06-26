import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Facilities from "../components/sections/Facilities";
import Calculator from "../components/sections/Calculator";
import Footer from "../components/layout/Footer";

export default function LandingPage() {
  return (
    <div>
      <Hero />
      <About />
      <Facilities />
      <Calculator />
      <Footer />
    </div>
  );
}
