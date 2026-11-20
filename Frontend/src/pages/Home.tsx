import Header from '../components/Header/Header';
import Hero from '../components/Hero/Hero';
import Services from '../components/Services/Services';
import WhyChooseUs from '../components/WhyChooseUs/WhyChooseUs';
import Coverage from '../components/Coverage/Coverage';
import Tracking from '../components/Tracking/Tracking';
import About from '../components/About/About';
import Cta from '../components/CTA/CTA';
import Contact from '../components/Contact/Contact';
import Footer from '../components/Footer/Footer';
import { organizationJsonLd, useSeo } from '../lib/seo';

export default function Home() {
  useSeo({
    title: 'Serfletar S.A.S. - Transporte de Carga y Logística Empresarial en Colombia',
    description:
      'Serfletar S.A.S. - Transporte de carga terrestre a nivel nacional en Colombia. Carga masiva, semi masiva, distribución urbana, modalidades DTA y OTM, desembalaje de contenedores (ITR). Más de 15 años de experiencia.',
    path: '/',
    image: 'https://serfletar.com/images/transporte-carga-terrestre-colombia.webp',
    jsonLd: organizationJsonLd,
  });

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
