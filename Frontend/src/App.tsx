import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Nosotros from './pages/Nosotros';
import ServiceLanding from './pages/ServiceLanding';
import BlogIndex from './pages/BlogIndex';
import BlogPost from './pages/BlogPost';
import Denuncias from './pages/Denuncias';
import LegalDocument from './pages/LegalDocument';
import AdminLogin from './pages/AdminLogin';
import AdminBlog from './pages/AdminBlog';
import AdminDenuncias from './pages/AdminDenuncias';
import NotFound from './pages/NotFound';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const target = decodeURIComponent(hash.slice(1));
    requestAnimationFrame(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
    });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/servicios/:slug" element={<ServiceLanding />} />
        <Route path="/blog" element={<BlogIndex />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/denuncias" element={<Denuncias />} />
        <Route path="/legal/:slug" element={<LegalDocument />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/blog" element={<AdminBlog />} />
        <Route path="/admin/denuncias" element={<AdminDenuncias />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
