import { motion } from 'framer-motion';

interface SectionHeadingProps {
  index: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  index,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={
        align === 'center' ? 'text-center max-w-3xl mx-auto mb-14' : 'max-w-3xl mb-14'
      }
    >
      <p className="text-sm font-mono font-medium text-[#b5421c] mb-3 tabular-nums">
        {index}
      </p>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold tracking-tight text-[#1d1714] leading-[1.08]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-[#5b4e45] leading-relaxed max-w-[62ch]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
