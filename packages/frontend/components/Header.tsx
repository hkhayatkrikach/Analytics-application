import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface HeaderProps {
  onToggleMenu: () => void;
  isMenuOpen: boolean;
  navItems: { href: string; label: string }[];
}

export default function Header({ onToggleMenu, isMenuOpen, navItems }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`rb-header ${scrolled ? 'rb-header--scrolled' : ''}`}>
      <Link href="/" className="rb-header__logo">
        Paraty <span>Analytics</span>
      </Link>
      <nav className="rb-nav-links">
        {navItems.map((item) => {
          const isActive = item.href === '/' ? router.pathname === '/' : router.pathname.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href} className={isActive ? 'is-active' : ''}>
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="rb-header__actions">
        <Link href="/alertas" className="rb-pill rb-pill--ghost">
          Alertas activas
        </Link>
        <motion.button
          aria-label="Abrir menú"
          whileTap={{ scale: 0.96 }}
          className="rb-menu-toggle"
          onClick={onToggleMenu}
        >
          <span className={`rb-menu-toggle__bar ${isMenuOpen ? 'is-open' : ''}`} />
          <span className={`rb-menu-toggle__bar ${isMenuOpen ? 'is-open' : ''}`} />
        </motion.button>
      </div>
    </header>
  );
}
