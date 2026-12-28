'use client';
import { motion } from 'framer-motion';
import tidy from './Tidy';

// Headline that rises line by line. The parent watches the viewport (the clipped lines themselves can't be seen by it).
const line = {
  hidden: { y: '110%' },
  show: (i) => ({ y: '0%', transition: { duration: 1.1, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] } }),
};

export default function SplitReveal({ lines, as = 'h2', className, delay = 0, immediate = false, ...rest }) {
  const Tag = motion[as] || motion.h2;
  const trigger = immediate ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '-40px' } };
  return (
    <Tag className={className} initial="hidden" {...trigger} transition={{ delayChildren: delay }} {...rest}>
      {lines.map((l, i) => (
        <span className="split-line" key={i}>
          <motion.span variants={line} custom={i + delay / 0.09}>
            {tidy(l)}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
