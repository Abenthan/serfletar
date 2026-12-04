import Header from '../components/Header/Header';
import Hero from '../components/Hero/Hero';
import Services from '../components/Services/Services';
import WhyChooseUs from '../components/WhyChooseUs/WhyChooseUs';
import Clients from '../components/Clients/Clients';
import Coverage from '../components/Coverage/Coverage';
import Cta from '../components/CTA/CTA';
import Contact from '../components/Contact/Contact';
import Footer from '../components/Footer/Footer';
import { organizationJsonLd, useSeo } from '../lib/seo';

export default function Home() {
  useSeo({
    title: 'Serfletar S.A.S. - Transporte de Carga y Logística Empresarial en Colombia',
    description:
      'Serfletar S.A.S. - Transporte de carga terrestre a nivel nacional en Colombia. Carga masiva, semi masiva, paqueteo, distribución corporativa y retiro y descontenerización de contenedores (ITR). Más de 15 años de experiencia.',
    path: '/',
    image: 'https://sfttransportes.com/images/transporte-carga-terrestre-colombia.webp',
    jsonLd: organizationJsonLd,
  });

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <Clients />
        <Coverage />
        <Cta />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
