import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import PreFooterCTA from './PreFooterCTA';
import ScrollProgress from '../ui/ScrollProgress';

export default function Layout() {
  const { pathname, hash, search } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else window.scrollTo(0, 0);
      });
    } else if (!search.includes('service=')) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, search]);

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main><Outlet /></main>
      <PreFooterCTA />
      <Footer />
    </>
  );
}
