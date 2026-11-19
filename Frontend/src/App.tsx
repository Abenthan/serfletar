import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Services from './components/Services/Services';
import WhyChooseUs from './components/WhyChooseUs/WhyChooseUs';
import Coverage from './components/Coverage/Coverage';
import Tracking from './components/Tracking/Tracking';
import About from './components/About/About';
import Cta from './components/CTA/CTA';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <Coverage />
        <Tracking />
        <About />
        <Cta />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
