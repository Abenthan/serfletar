import { useEffect } from 'react';
import { COMPANY } from '../data/siteData';

export const SITE_URL = COMPANY.siteUrl;
const JSONLD_ID = 'seo-jsonld';

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'Serfletar S.A.S.',
  alternateName: ['Serfletar', 'SFT Transportes', 'SFT'],
  url: SITE_URL,
  image: `${SITE_URL}/images/transporte-carga-terrestre-colombia.webp`,
  description:
    'Transporte de carga terrestre a nivel nacional en Colombia: carga masiva, semi masiva, paqueteo, distribución corporativa y retiro y descontenerización de contenedores (ITR). Más de 15 años de experiencia.',
  email: 'comercial@serfletar.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Carrera 46 #32-90',
    addressLocality: 'Medellín',
    addressRegion: 'Antioquia',
    addressCountry: 'CO',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'comercial@serfletar.com',
    contactType: 'customer service',
    areaServed: 'CO',
    availableLanguage: 'Spanish',
  },
};

type SeoOptions = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  jsonLd?: object | null;
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertLink(rel: string, href: string): void {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

function setJsonLd(data: object | null): void {
  let element = document.getElementById(JSONLD_ID) as HTMLScriptElement | null;
  if (!data) {
    element?.remove();
    return;
  }
  if (!element) {
    element = document.createElement('script');
    element.id = JSONLD_ID;
    element.type = 'application/ld+json';
    document.head.appendChild(element);
  }
  element.textContent = JSON.stringify(data);
}

export function useSeo({
  title,
  description,
  path,
  image,
  type = 'website',
  noindex = false,
  jsonLd = null,
}: SeoOptions): void {
  useEffect(() => {
    const url = `${SITE_URL}${path}`;
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:url', url);
    if (image) {
      upsertMeta('property', 'og:image', image);
    } else {
      document.head.querySelector('meta[property="og:image"]')?.remove();
    }
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
    upsertLink('canonical', url);
    setJsonLd(jsonLd);
  }, [title, description, path, image, type, noindex, jsonLd]);
}
