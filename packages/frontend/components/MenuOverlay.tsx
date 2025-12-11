import { AnimatePresence, motion } from 'framer-motion';

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
}

const menuItems = ['Dashboard', 'Integraciones', 'Alertas', 'Equipo'];

export default function MenuOverlay({ open, onClose }: MenuOverlayProps) {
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
            <ul>
              {menuItems.map((item) => (
                <li key={item}>
                  <a href="#" onClick={onClose}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
