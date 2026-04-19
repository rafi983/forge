import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Classes from '../components/Classes';
import Trainers from '../components/Trainers';
import Pricing from '../components/Pricing';
import Testimonials from '../components/Testimonials';
import CtaBanner from '../components/CtaBanner';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import Preloader from '../components/Preloader';

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <Hero />
      <About />
      <Classes />
      <Trainers />
      <Pricing />
      <Testimonials />
      <CtaBanner />
      <Contact />
      <Footer />
    </>
  );
}
