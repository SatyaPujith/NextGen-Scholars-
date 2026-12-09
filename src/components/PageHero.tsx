import { motion } from 'framer-motion';

interface PageHeroProps {
  label: string;
  title: React.ReactNode;
  description?: string;
  children?: React.ReactNode;
}

const PageHero = ({ label, title, description, children }: PageHeroProps) => {
  return (
    <section className="relative pt-28 sm:pt-44 pb-14 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-background border-b border-stone-200 border-dashed overflow-hidden">
      {/* subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.35] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(#e7e2d5 1px, transparent 1px), linear-gradient(90deg, #e7e2d5 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 0%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 0%, black, transparent)',
        }}
      />
      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-6"
        >
          <img
            src="/images/nextgen-logo.png"
            alt="NextGen Scholars Academy"
            className="w-8 h-8 rounded-full object-contain bg-white shadow-sm"
          />
          <p className="text-[10px] sm:text-[11px] font-mono tracking-[0.3em] uppercase text-[#123B70]">
            {label}
          </p>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.215, 0.61, 0.355, 1] }}
          className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#172B45] leading-[1.1] max-w-4xl"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-stone-600 text-base sm:text-lg leading-relaxed max-w-2xl mt-6"
          >
            {description}
          </motion.p>
        )}
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-8"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default PageHero;
