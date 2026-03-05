/**
 * App — Root component for CODA Miami single-page marketing site.
 * Assembles all sections in scroll order with smooth navigation.
 */
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import SocialProof from './components/SocialProof';
import HowItWorks from './components/HowItWorks';
import Gallery from './components/Gallery';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <SocialProof />
      <HowItWorks />
      <Gallery />
      <About />
      <Contact />
      <Footer />
    </>
  );
}
