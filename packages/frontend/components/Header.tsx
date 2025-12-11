import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import MenuOverlay from './MenuOverlay';

interface HeaderProps {
  onToggleMenu: () => void;
  isMenuOpen: boolean;
}

export default function Header({ onToggleMenu, isMenuOpen }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`rb-header ${scrolled ? 'rb-header--scrolled' : ''}`}>
      <div className="rb-header__logo">Paraty <span>Analytics</span></div>
      <div className="rb-header__actions">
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
      <MenuOverlay open={isMenuOpen} onClose={onToggleMenu} />
    </header>
  );
}
