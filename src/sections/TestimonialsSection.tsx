import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { partnerColleges, testimonials } from '../data/site';

// --- Types ---
type CardContent = {
  type: 'logo' | 'stat' | 'quote';
  content: React.ReactNode;
};

type GridItem = {
  id: string;
  default: CardContent;
  hover: CardContent;
};

// --- College logo tile ---
const CollegeLogo = ({ name }: { name: string }) => {
  const college = partnerColleges.find((c) => c.name === name);
  return (
    <div className="flex flex-col items-center gap-3">
      {college?.logo ? (
        <img
          src={college.logo}
          alt={college.fullName}
          className="h-12 w-auto max-w-[150px] object-contain"
          loading="lazy"
        />
      ) : (
        <span className="font-serif text-xl font-semibold tracking-tight text-[#172B45]">{name}</span>
      )}
    </div>
  );
};

const QuoteCard = ({ text, small }: { text: string; small?: boolean }) => (
  <div className={`${small ? 'text-sm' : 'text-sm md:text-base'} leading-relaxed text-[#172B45]`}>
    {text}
  </div>
);

const StatCard = ({ value, label }: { value: string; label: string }) => (
  <div className="text-center">
    <div className="text-4xl md:text-5xl font-medium mb-2 text-[#123B70]">{value}</div>
    <div className="text-sm text-stone-500">{label}</div>
  </div>
);

// --- Grid data ---
const gridItems: GridItem[] = [
  // Row 1
  {
    id: 'klh',
    default: { type: 'logo', content: <CollegeLogo name="KLH" /> },
    hover: { type: 'quote', content: <QuoteCard small text={testimonials[1].quote} /> },
  },
  {
    id: 'salesforce-stat',
    default: { type: 'stat', content: <StatCard value="147/150" label="Salesforce certified in one batch" /> },
    hover: { type: 'quote', content: <QuoteCard small text={testimonials[0].quote} /> },
  },
  {
    id: 'iare',
    default: { type: 'logo', content: <CollegeLogo name="IARE" /> },
    hover: { type: 'quote', content: <QuoteCard small text={testimonials[5].quote} /> },
  },
  {
    id: 'student-quote',
    default: { type: 'quote', content: <div><QuoteCard text={`"${testimonials[2].quote}"`} /><span className="text-xs text-stone-500 font-semibold block mt-4">{testimonials[2].role}</span></div> },
    hover: { type: 'logo', content: <CollegeLogo name="Geethanjali" /> },
  },

  // Row 2
  {
    id: 'cmr',
    default: { type: 'logo', content: <CollegeLogo name="CMR Group" /> },
    hover: { type: 'quote', content: <QuoteCard small text={testimonials[3].quote} /> },
  },
  {
    id: 'tpo-quote',
    default: { type: 'quote', content: <div><QuoteCard text={`"${testimonials[0].quote}"`} /><span className="text-xs text-stone-500 font-semibold block mt-4">{testimonials[0].role}</span></div> },
    hover: { type: 'logo', content: <CollegeLogo name="BVRIT" /> },
  },
  {
    id: 'pass-stat',
    default: { type: 'stat', content: <StatCard value="96%" label="Certification success rate" /> },
    hover: { type: 'logo', content: <CollegeLogo name="KITS" /> },
  },
  {
    id: 'sap-quote',
    default: { type: 'quote', content: <div><QuoteCard text={`"${testimonials[4].quote}"`} /><span className="text-xs text-stone-500 font-semibold block mt-4">{testimonials[4].role}</span></div> },
    hover: { type: 'logo', content: <CollegeLogo name="KLU" /> },
  },
];

// --- Hover pool (college logos + short quotes) ---
const hoverPool: CardContent[] = [
  ...partnerColleges.map((c) => ({ type: 'logo' as const, content: <CollegeLogo name={c.name} /> })),
  ...testimonials.map((t) => ({ type: 'quote' as const, content: <QuoteCard small text={`"${t.quote}"`} /> })),
  { type: 'stat', content: <StatCard value="15+" label="Partner colleges" /> },
  { type: 'stat', content: <StatCard value="5,000+" label="Students trained" /> },
  { type: 'stat', content: <StatCard value="2,500+" label="Global certifications" /> },
];

// --- Card ---
const TestimonialCard = ({ item }: { item: GridItem }) => {
  const [currentContent, setCurrentContent] = useState<CardContent>(item.default);
  const [animationKey, setAnimationKey] = useState(0);

  const handleMouseEnter = () => {
    const randomIndex = Math.floor(Math.random() * hoverPool.length);
    setCurrentContent(hoverPool[randomIndex]);
    setAnimationKey((prev) => prev + 1);
  };

  return (
    <div
      className="group relative h-52 sm:h-72 border-r border-b border-stone-200 border-dashed bg-[#fdfcf8] overflow-hidden cursor-default"
      onMouseEnter={handleMouseEnter}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={animationKey}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0 flex items-center justify-center p-4 sm:p-8 text-[#172B45]"
        >
          {currentContent.content}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

const TestimonialsSection = () => {
  return (
    <section className="bg-background pt-16 sm:pt-24 pb-0 border-t border-stone-200 border-dashed">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-6"
          >
            Partners & Voices
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#172B45] mb-6"
          >
            Trusted by colleges,<br />proven by students
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="text-stone-600 max-w-2xl mx-auto leading-relaxed"
          >
            From institutional MOUs with leading engineering colleges to individual student
            certifications — hover the grid to hear it from them.
          </motion.p>
        </div>
      </div>

      <div className="w-full border-t border-stone-200 border-dashed">
        <div className="max-w-[1920px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-l border-stone-200 border-dashed">
          {gridItems.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </div>
      </div>

      <div className="w-full h-px bg-transparent" />
    </section>
  );
};

export default TestimonialsSection;
