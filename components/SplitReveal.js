'use client';
import { motion } from 'framer-motion';

// Headline that rises line by line. Pass lines as an array; each line may contain JSX (e.g. <em>).
export default function SplitReveal({ lines, as = 'h2', className, delay = 0, immediate = false }) {
  const Tag = as;
  const animateProps = immediate
    ? { animate: { y: '0%' } }
    : { whileInView: { y: '0%' }, viewport: { once: true, margin: '-40px' } };
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span className="split-line" key={i}>
          <motion.span
            initial={{ y: '110%' }}
            {...animateProps}
            transition={{ duration: 1.1, delay: delay + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
