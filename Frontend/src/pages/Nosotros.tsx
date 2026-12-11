import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import About from '../components/About/About';
import Cta from '../components/CTA/CTA';
import { NOSOTROS } from '../data/siteData';
import { organizationJsonLd, SITE_URL, useSeo } from '../lib/seo';
import './pages.css';

export default function Nosotros() {
  useSeo({
    title: NOSOTROS.title,
    description: NOSOTROS.description,
    path: '/nosotros',
    image: `${SITE_URL}/images/transporte-carga-terrestre-colombia.webp`,
    jsonLd: organizationJsonLd,
  });

  return (
    <>
      <Header />
      <main className="page-main">
        <About />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
