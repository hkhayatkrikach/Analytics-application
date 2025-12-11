import { motion } from 'framer-motion';

interface HeroProps {
  hotelName: string;
  seed?: string;
}

export default function Hero({ hotelName, seed }: HeroProps) {
  return (
    <section className="rb-hero" id="top">
      <div className="rb-hero__overlay" />
      <video className="rb-hero__video" autoPlay loop muted playsInline>
        <source src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" type="video/mp4" />
      </video>
      <div className="rb-hero__content">
        <motion.p className="rb-overline" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          Paraty Tech · Radar inteligente
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          Dashboard Analítico Premium
        </motion.h1>
        <motion.p className="rb-hero__subtitle" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          Control absoluto de tus datos hoteleros. Visual estilo Ray-Ban, potencia Paraty.
        </motion.p>
        <motion.div className="rb-hero__badge" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <span>Hotel activo</span>
          <strong>{hotelName}</strong>
        </motion.div>
        {seed ? (
          <motion.div className="rb-hero__seed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>
            Demo seed: {seed}
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
