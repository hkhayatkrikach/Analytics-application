import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
  navItems: { href: string; label: string; description?: string }[];
}

export default function MenuOverlay({ open, onClose, navItems }: MenuOverlayProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="rb-menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="rb-menu__content"
            initial={{ y: '-5%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '-5%', opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
          >
            <div className="rb-menu__header">
              <span>Experiencia premium</span>
              <button className="rb-menu__close" onClick={onClose} aria-label="Cerrar menú">
                ×
              </button>
            </div>
            <ul className="rb-menu__grid">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={onClose}>
                    <span>{item.label}</span>
                    <small>{item.description ?? 'Explora la sección'}</small>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
