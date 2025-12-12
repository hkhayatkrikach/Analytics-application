import { motion } from 'framer-motion';

interface HeroProps {
  hotelName: string;
  seed?: string;
}

export default function Hero({ hotelName, seed }: HeroProps) {
  return (
    <section className="rb-hero" id="top">
      <div className="rb-hero__overlay" />
      <video
        className="rb-hero__video"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/videos/analytics-hero-poster.jpg"
      >
        <source src="/videos/analytics-hero.mp4" type="video/mp4" />
      </video>
      <div className="rb-hero__content">
        <motion.p className="rb-overline" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          Paraty Tech · Analítica Digital
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          Panel de analítica hotelera
        </motion.h1>
        <motion.p className="rb-hero__subtitle" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          Visibilidad centralizada de rendimiento, adquisición y conversión. Datos y alertas en tiempo real para decisión ejecutiva.
        </motion.p>
        <motion.div className="rb-hero__badge" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <span>Hotel activo</span>
          <strong>{hotelName}</strong>
        </motion.div>
        {seed ? (
          <motion.div className="rb-hero__seed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>
            Sesión demo: {seed}
          </motion.div>
        ) : null}
      </div>
      <div className="rb-hero__fallback" aria-hidden />
    </section>
  );
}
