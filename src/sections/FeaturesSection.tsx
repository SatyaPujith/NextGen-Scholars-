import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { ImpactVisuals } from '../components/ImpactVisuals';

interface Pillar {
  id: number;
  stepNum: string;
  name: string;
  title: string;
  description: string;
  subSteps: { title: string; desc: string }[];
}

const pillars: Pillar[] = [
  {
    id: 1,
    stepNum: '01',
    name: 'Industry Training',
    title: 'Training designed by industry, delivered on your campus',
    description: 'Technology programs built around what employers actually test for — delivered inside your college by practitioners, aligned to your academic calendar.',
    subSteps: [
      { title: 'Industry-aligned curriculum', desc: 'Every syllabus is mapped to current job-role requirements and certification blueprints, and reviewed each semester so students learn what the industry uses today.' },
      { title: 'Practitioner trainers', desc: 'Sessions are led by trainers with real project experience, supported by doubt clinics, lab hours and one-on-one project reviews throughout the batch.' },
      { title: 'Hands-on labs from day one', desc: 'Students practice on live environments — real SAP landscapes, AWS accounts, Salesforce orgs and ServiceNow instances — not slide decks.' },
    ],
  },
  {
    id: 2,
    stepNum: '02',
    name: 'Global Certifications',
    title: 'Certifications that travel beyond the campus',
    description: 'Structured preparation for SAP, AWS, Salesforce and ServiceNow global certifications — with exam vouchers, mock exams and verified results shared with your placement cell.',
    subSteps: [
      { title: 'Structured exam preparation', desc: 'Weekly practice questions and full mock exams continue until every student is exam-ready, with readiness tracked per student across the batch.' },
      { title: 'Official certification vouchers', desc: 'Voucher-inclusive programs are clearly marked, so colleges and students know exactly which programs lead to an official global exam attempt.' },
      { title: 'Verified, shareable results', desc: 'Certification outcomes are verified per batch, mapped to individual students and reported back to HODs and TPOs for placement records.' },
    ],
  },
  {
    id: 3,
    stepNum: '03',
    name: 'Campus Partnerships',
    title: 'A long-term training partner, not a one-time vendor',
    description: 'We work with management, HODs and TPOs through formal MOUs, co-delivered electives and dedicated coordination — so programs fit your institution, not the other way around.',
    subSteps: [
      { title: 'Institutional MOUs', desc: 'Long-term agreements define programs, batches, pricing and outcomes upfront, giving management a predictable training roadmap for the academic year.' },
      { title: 'Faculty collaboration', desc: 'Faculty development programs and co-delivered electives help your own professors stay current with the technologies we teach.' },
      { title: 'A growing campus network', desc: 'Partner colleges across Telangana and Andhra Pradesh run our programs every semester, from KLH and IARE to CMR, BVRIT, KITS and more.' },
    ],
  },
  {
    id: 4,
    stepNum: '04',
    name: 'Career Readiness',
    title: 'From classroom to placement season',
    description: 'Campus recruitment training, mock interviews and readiness analytics that turn trained students into placed students.',
    subSteps: [
      { title: 'Campus recruitment training', desc: 'A 12-week program covering aptitude, reasoning, competitive programming and full-stack skills, timed to finish before your placement season begins.' },
      { title: 'Mock interviews and assessments', desc: 'Students rehearse the complete pipeline — online assessments, technical rounds and HR interviews — with feedback after every round.' },
      { title: 'Readiness analytics for TPOs', desc: 'Batch-wise readiness is tracked week by week, so placement cells know exactly which students are ready and who needs support.' },
    ],
  },
];

const FeaturesSection = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [activeSubStep, setActiveSubStep] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (value) => {
      const totalSegments = 12;
      const currentSegment = Math.min(Math.floor(value * totalSegments), totalSegments - 1);

      const newFeature = Math.floor(currentSegment / 3);
      const newSubStep = currentSegment % 3;

      if (newFeature !== activeFeature || newSubStep !== activeSubStep) {
        setActiveFeature(newFeature);
        setActiveSubStep(newSubStep);
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress, activeFeature, activeSubStep]);

  const currentPillar = pillars[activeFeature];

  return (
    <div ref={containerRef} className="relative bg-white">
      <div style={{ height: '600vh' }}>
        <div className="sticky top-0 h-screen bg-white overflow-hidden relative">

          {/* Header Area */}
          <div className="absolute top-24 sm:top-32 lg:top-24 left-4 right-4 lg:left-12 lg:right-12 flex items-center justify-between z-20 pointer-events-none">

            {/* Desktop Steps (Left) - Hidden on Mobile */}
            <div className="hidden lg:flex items-start gap-4 pointer-events-auto overflow-x-auto no-scrollbar max-w-[70%]">
              {pillars.map((pillar, index) => {
                const isActive = index === activeFeature;
                return (
                  <motion.button
                    key={pillar.id}
                    onClick={() => {
                      setActiveFeature(index);
                      setActiveSubStep(0);
                    }}
                    className={`flex items-center gap-3 px-2 py-2 rounded-full transition-all duration-300 flex-shrink-0 group ${isActive
                      ? 'bg-white shadow-sm border border-border/50 min-w-[180px]'
                      : 'bg-transparent hover:bg-muted/30'
                      }`}
                  >
                    {/* Icon */}
                    <div className="relative w-8 h-8 flex-shrink-0">
                      <PillarIcon index={index} isActive={isActive} />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className={`text-[9px] font-semibold ${isActive ? 'text-[#123B70]' : 'text-muted-foreground'} bg-transparent px-1`}>
                          {pillar.stepNum}
                        </span>
                      </div>
                    </div>
                    {/* Label */}
                    <div className={`flex flex-col items-start ${isActive ? 'min-w-[100px] flex-1 mr-2' : ''}`}>
                      <div className="flex items-center justify-between w-full gap-2">
                        <span className={`text-sm font-medium whitespace-nowrap ${isActive ? 'text-[#172B45]' : 'text-muted-foreground/80'}`}>{pillar.name}</span>
                        {isActive && <span className="text-[10px] text-muted-foreground tabular-nums">{activeSubStep + 1}/{pillar.subSteps.length}</span>}
                      </div>
                      {isActive && (
                        <div className="flex gap-1 mt-1.5 w-full">
                          {pillar.subSteps.map((_, i) => (
                            <div key={i} className={`h-0.5 flex-1 rounded-full transition-colors duration-300 ${i <= activeSubStep ? 'bg-[#123B70]' : 'bg-border'}`} />
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Mobile Header (Left) */}
            <div className="lg:hidden flex items-center gap-3 bg-white/90 backdrop-blur-sm p-1.5 pr-4 rounded-full border border-border shadow-sm pointer-events-auto">
              <div className="relative w-8 h-8 flex-shrink-0">
                <PillarIcon index={activeFeature} isActive={true} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[9px] font-semibold text-[#123B70]">{pillars[activeFeature].stepNum}</span>
                </div>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-xs font-bold text-[#172B45]">{pillars[activeFeature].name}</span>
                <span className="text-[10px] text-muted-foreground">{activeSubStep + 1} / {pillars[activeFeature].subSteps.length}</span>
              </div>
            </div>

          </div>

          {/* Main Content Layout */}
          <div className="absolute top-44 sm:top-52 lg:top-52 left-4 sm:left-4 lg:left-12 right-4 sm:right-4 lg:right-12 bottom-4 sm:bottom-4 lg:bottom-12 flex flex-col-reverse lg:grid lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-16 h-auto lg:h-auto inset-y-4 lg:inset-auto">

            {/* Left - Text Content */}
            <div className="flex flex-col min-h-0 overflow-hidden pt-2 lg:pt-4 h-[50%] lg:h-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPillar.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <h2 className="text-lg sm:text-base lg:text-2xl font-medium text-foreground mb-1 sm:mb-2 lg:mb-3 leading-tight px-1">
                    {currentPillar.title}
                  </h2>
                  <p className="text-muted-foreground text-xs sm:text-xs lg:text-sm mb-2 sm:mb-4 lg:mb-6 max-w-md line-clamp-2 sm:line-clamp-3 lg:line-clamp-none px-1">
                    {currentPillar.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="space-y-0 flex-1 overflow-y-auto min-h-0 px-1 custom-scrollbar">
                {currentPillar.subSteps.map((subStep, index) => (
                  <motion.div
                    key={subStep.title}
                    className="border-t border-border"
                  >
                    <button
                      onClick={() => setActiveSubStep(index)}
                      className="w-full py-2 sm:py-2.5 lg:py-3 text-left group"
                    >
                      <div className="flex items-start space-x-2 sm:space-x-3">
                        <span className={`text-[10px] sm:text-xs lg:text-sm mt-0.5 flex-shrink-0 transition-colors ${activeSubStep === index ? 'text-[#123B70] font-bold' : 'text-muted-foreground'}`}>
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <div className="flex-1 min-w-0">
                          <span className={`text-xs sm:text-xs lg:text-sm font-medium transition-colors block leading-tight ${activeSubStep === index ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>
                            {subStep.title}
                          </span>
                          <AnimatePresence>
                            {activeSubStep === index && (
                              <motion.p
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="text-[10px] sm:text-xs lg:text-sm text-muted-foreground mt-1 overflow-hidden leading-snug"
                              >
                                {subStep.desc}
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right - Visual */}
            <div className="relative w-full h-[45%] lg:h-full lg:block" style={{ overflow: 'hidden' }}>
              <div className="absolute inset-0 overflow-hidden">
                <ImpactVisuals activeFeature={activeFeature} activeSubStep={activeSubStep} />
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

const PillarIcon = ({ index, isActive }: { index: number; isActive: boolean }) => (
  <motion.svg
    width="32"
    height="32"
    viewBox="0 0 40 40"
    className={`${isActive ? 'text-[#123B70]' : 'text-muted-foreground group-hover:text-foreground'}`}
    animate={isActive ? { rotate: 360 } : { rotate: 0 }}
    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
  >
    {index === 0 && <path d="M20,2 L29.51,5.09 L35.39,13.18 L35.39,23.18 L29.51,31.27 L20,34.36 L10.49,31.27 L4.61,23.18 L4.61,13.18 L10.49,5.09 Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" transform="translate(0, 2)" />}
    {index === 1 && <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />}
    {index === 2 && <g><circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M20 2 L20 10 M38 20 L30 20 M20 38 L20 30 M2 20 L10 20" stroke="currentColor" strokeWidth="1.5" /></g>}
    {index === 3 && <g><circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" /><circle cx="20" cy="20" r="13" fill="none" stroke="currentColor" strokeWidth="1.5" /></g>}
  </motion.svg>
);

export default FeaturesSection;
