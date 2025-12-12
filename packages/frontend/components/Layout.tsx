import Head from 'next/head';
import { useEffect, useState, type ReactNode } from 'react';
import { useRouter } from 'next/router';
import { NAV_ITEMS } from '../lib/dashboardConfig';
import Footer from './Footer';
import Header from './Header';
import MenuOverlay from './MenuOverlay';

interface LayoutProps {
  children: ReactNode;
  hero?: ReactNode;
  title?: string;
  description?: string;
}

export default function Layout({ children, hero, title, description }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleRoute = () => setMenuOpen(false);
    router.events.on('routeChangeComplete', handleRoute);
    return () => router.events.off('routeChangeComplete', handleRoute);
  }, [router.events]);

  return (
    <>
      <Head>
        <title>{title ?? 'Paraty Tech · Dashboard Analítico Premium'}</title>
        <meta
          name="description"
          content={description ?? 'Panel premium para métricas hoteleras multi-hotel con datos mock y alertas.'}
        />
      </Head>
      <Header isMenuOpen={menuOpen} onToggleMenu={() => setMenuOpen((v) => !v)} navItems={NAV_ITEMS} />
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} navItems={NAV_ITEMS} />
      {hero}
      <div className="rb-shell">
        <main className="rb-main">{children}</main>
      </div>
      <Footer />
    </>
  );
}
