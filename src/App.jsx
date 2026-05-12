import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import Countries from './components/Countries';
import Process from './components/Process';
import WhyUs from './components/WhyUs';
import DocChecklist from './components/DocChecklist';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="font-body">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Countries />
      <Process />
      <WhyUs />
      <DocChecklist />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
