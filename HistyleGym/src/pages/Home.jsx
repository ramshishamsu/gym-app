import Hero from "../components/Hero";
import About from "../pages/About";
import Services from "../components/Services";
import Trainers from "../components/Trainers";
import Transformations from"../components/Transformation";
import Contact from "../pages/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <About/>
      <Services />
      <Trainers />
      <Transformations/>
      <Contact />
      <Footer />
    </>
  );
}
