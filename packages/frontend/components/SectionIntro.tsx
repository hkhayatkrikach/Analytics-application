import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface SectionIntroProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  rightSlot?: ReactNode;
}

export default function SectionIntro({ eyebrow, title, subtitle, rightSlot }: SectionIntroProps) {
  return (
    <section className="rb-section-intro">
      <div>
        {eyebrow ? <p className="rb-overline">{eyebrow}</p> : null}
        <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          {title}
        </motion.h1>
        <p className="rb-intro__subtitle">{subtitle}</p>
      </div>
      {rightSlot ? <div className="rb-intro__slot">{rightSlot}</div> : null}
    </section>
  );
}
