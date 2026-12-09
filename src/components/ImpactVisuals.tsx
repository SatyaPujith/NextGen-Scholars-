import { motion, AnimatePresence } from 'framer-motion';

/**
 * Education-themed visuals rebuilt in the original template's visual language:
 * dashed gradient grid background, floating white UI-mock panels, 3D stacks,
 * layered charts and timeline lists — one panel per pillar sub-step.
 */

const NAVY = '#123B70';
const BLUE = '#2676D9';

// --- Shared: dashed grid background (same as original) ---
const GradientGrid = () => (
  <div className="absolute inset-0 pointer-events-none z-0">
    {/* Vertical Dashed Lines */}
    <div className="absolute inset-0 flex justify-between">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="w-px h-full"
          style={{ backgroundImage: 'linear-gradient(to bottom, #e5e7eb 50%, transparent 50%)', backgroundSize: '1px 12px' }}
        />
      ))}
    </div>
    {/* Horizontal Dashed Lines */}
    <div className="absolute inset-0 flex flex-col justify-between">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="h-px w-full"
          style={{ backgroundImage: 'linear-gradient(to right, #e5e7eb 50%, transparent 50%)', backgroundSize: '12px 1px' }}
        />
      ))}
    </div>
  </div>
);

// ============================== 01 · INDUSTRY TRAINING ======================

// --- 1/3: Program Materials Tree (mirrors original tree panel) ---
const TrainingTreeVisual = () => {
  const items = [
    { icon: '📂', label: 'SAP ABAP on HANA' },
    { icon: '📄', label: 'Week 4 — CDS Views' },
    { icon: '📄', label: 'Lab Exercises' },
    { icon: '🗄️', label: 'Batch A Recordings' },
    { icon: '🗄️', label: 'Batch B Recordings' },
    { icon: '🎓', label: 'Certification Blueprint' },
  ];

  return (
    <div className="w-full h-full flex items-start justify-center p-4 pt-8 sm:p-8 sm:pt-24 bg-transparent">
      <motion.div
        className="bg-white/90 backdrop-blur-sm p-4 sm:p-6 rounded-lg shadow-xl border border-border/50 w-60 sm:w-72"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-xs font-semibold text-muted-foreground mb-4 uppercase tracking-wider">Program Workspace</div>
        <div className="space-y-3">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3 text-sm text-foreground/80 hover:bg-muted/50 p-1 rounded cursor-default"
            >
              <span className="opacity-70">{item.icon}</span>
              <span>{item.label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

// --- 2/3: Live Session Window (mirrors original code window) ---
const TrainingLiveSessionVisual = () => {
  return (
    <div className="w-full h-full flex items-start justify-center p-3 pt-8 sm:p-6 sm:pt-20">
      <motion.div
        className="w-full max-w-lg bg-white rounded-xl shadow-2xl border border-border overflow-hidden"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="bg-muted/30 border-b border-border p-3 flex items-center gap-3">
          <div className="bg-white border border-border p-1.5 rounded-md shadow-sm">
            <span className="text-xs font-mono text-muted-foreground px-1">ABAP</span>
          </div>
          <div>
            <div className="text-xs font-medium text-foreground">Live session — CDS Views & Associations</div>
            <div className="text-[10px] text-muted-foreground flex gap-2 items-center">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                LIVE
              </span>
              <span>Trainer · 10+ yrs industry</span>
              <span>Week 6</span>
            </div>
          </div>
        </div>

        {/* Code Body */}
        <div className="p-4 bg-[#fbfbfb] font-mono text-xs overflow-hidden relative">
          <div className="text-muted-foreground/60 absolute top-4 left-2 select-none">1<br />2<br />3<br />4<br />5<br />6<br />7</div>
          <div className="pl-6 space-y-1">
            <div className="text-blue-700">@AbapCatalog.sqlViewName: <span className="text-green-700">'ZSalesOrder'</span></div>
            <div className="text-blue-700">define view <span className="text-foreground/80">Z_Sales_Order</span></div>
            <div className="pl-4 text-foreground/80">as select from vbak {'{'}</div>
            <div className="pl-8 text-foreground/80">vbeln as OrderId,</div>
            <div className="pl-8 text-foreground/80">kunnr as Customer,</div>
            <div className="pl-8 text-foreground/80">erdat as CreatedOn</div>
            <div className="pl-4 text-foreground/80">{'}'}</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// --- 3/3: Lab Environments Stack (mirrors original 3D version stack) ---
const TrainingLabStackVisual = () => {
  const envs = [
    { name: 'S/4HANA landscape', color: 'text-blue-700/70' },
    { name: 'AWS free-tier account', color: 'text-amber-600/70' },
    { name: 'Salesforce dev org', color: 'text-sky-600/70' },
    { name: 'ServiceNow PDI', color: 'text-emerald-600/70' },
    { name: 'Student sandbox', color: 'text-stone-500/70' },
  ];
  return (
    <div className="w-full h-full flex items-start justify-center pt-16 sm:pt-32" style={{ perspective: '1000px' }}>
      <div className="relative w-full max-w-lg h-64 flex items-center justify-center">
        {envs.map((env, i) => (
          <motion.div
            key={env.name}
            className="absolute w-64 h-40 bg-white rounded-lg border border-border shadow-md p-4 flex flex-col gap-2 origin-center"
            initial={{ opacity: 0, x: 100, scale: 0.8 }}
            animate={{
              opacity: 1 - i * 0.15,
              x: i * 40 - 80,
              y: i * -10,
              scale: 1 - i * 0.05,
              zIndex: 10 - i,
              rotateY: -10,
            }}
            transition={{ delay: i * 0.1, duration: 0.8, ease: 'easeOut' }}
          >
            <div className="flex gap-2 items-center">
              <div className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-[9px] font-mono text-muted-foreground">environment ready</span>
            </div>
            <div className="space-y-1 font-mono text-[8px] text-muted-foreground opacity-60">
              <div className="w-3/4 h-1.5 bg-muted rounded" />
              <div className="w-1/2 h-1.5 bg-muted rounded" />
              <div className="w-full h-1.5 bg-muted rounded" />
              <div className={`${env.color} mt-2`}>"instance": "{env.name}"</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// ========================== 02 · GLOBAL CERTIFICATIONS ======================

// --- 1/3: Readiness Curves (mirrors original layered 3D chart) ---
const CertificationChartVisual = () => {
  return (
    <div className="w-full h-full flex items-start justify-center p-4 pt-10 sm:pt-20">
      <div className="w-full h-64 relative" style={{ perspective: '1000px' }}>
        {[
          { stroke: NAVY, label: 'Batch A' },
          { stroke: BLUE, label: 'Batch B' },
          { stroke: '#10b981', label: 'Batch C' },
        ].map((line, i) => (
          <motion.svg
            key={line.label}
            className="absolute inset-0 w-full h-full overflow-visible"
            style={{
              transform: `translateZ(${i * 20}px) translateY(${i * 10 - 20}px)`,
              opacity: 1 - i * 0.1,
              zIndex: 10 - i,
            }}
          >
            <motion.path
              d={`M0,${150 - i * 6} C100,${140 - i * 8} 200,${110 - i * 10} 300,${90 - i * 8} 400,${70 - i * 6} 500,${50 - i * 4}`}
              fill="none"
              stroke={line.stroke}
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: i * 0.2, ease: 'easeInOut' }}
            />
          </motion.svg>
        ))}
        {/* Legend */}
        <motion.div
          className="absolute top-0 right-4 bg-white/90 backdrop-blur-sm border border-border/50 rounded-lg px-3 py-2 shadow-sm"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="text-[9px] text-muted-foreground uppercase tracking-widest mb-1">Mock exam readiness</div>
          <div className="flex gap-3 text-[10px] font-medium">
            <span style={{ color: NAVY }}>— Batch A</span>
            <span style={{ color: BLUE }}>— Batch B</span>
            <span className="text-emerald-600">— Batch C</span>
          </div>
        </motion.div>
        {/* Grid dots background */}
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px] [mask-image:linear-gradient(to_bottom,transparent,black,transparent)] opacity-40 translate-y-10 scale-110" />
      </div>
    </div>
  );
};

// --- 2/3: Voucher Issue (mirrors original environment cards) ---
const CertificationVoucherVisual = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-start p-3 pt-10 sm:p-4 sm:pt-24">
      {/* Cards Container */}
      <div className="flex gap-2 sm:gap-3 items-center mb-8 relative">
        <div className="absolute top-[3.5rem] left-0 right-0 h-px border-t border-dashed border-border/50 -z-10" />
        {['SAP', 'AWS', 'Salesforce', 'ServiceNow'].map((vendor, i) => (
          <motion.div
            key={vendor}
            className={`bg-white rounded-lg p-2 sm:p-3 w-20 sm:w-28 shadow-sm border ${i === 1 ? 'border-dashed' : 'border-border'}`}
            style={i === 1 ? { borderColor: NAVY } : undefined}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="text-[9px] text-muted-foreground uppercase mb-1">Exam voucher</div>
            <div className="text-sm font-medium text-foreground">{vendor}</div>
          </motion.div>
        ))}
      </div>

      {/* Voucher snippet */}
      <motion.div
        className="relative mt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className="absolute -top-8 left-1/2 w-px h-8 border-l border-dashed border-foreground/20" />
        <div className="text-[9px] text-center text-muted-foreground mb-2">Issued to every enrolled student</div>
        <div className="bg-white border border-border rounded-md px-3 py-2 font-mono text-[8px] sm:text-[10px] shadow-sm text-foreground/80">
          <span className="text-blue-700">voucher</span>.<span className="text-blue-700">issue</span>(<span className="text-green-700">"NGS-2026-BATCH-A"</span>) <span className="text-emerald-600">✓ 150 sent</span>
        </div>
      </motion.div>
    </div>
  );
};

// --- 3/3: Verified Results (mirrors original JSON + score panel) ---
const CertificationResultsVisual = () => {
  return (
    <div className="w-full h-full flex items-start justify-center p-3 pt-8 sm:p-6 sm:pt-20 gap-3 sm:gap-8 bg-transparent">
      {/* Left: batch data */}
      <motion.div
        className="w-52 sm:w-80 font-mono text-[8px] sm:text-[9px] text-muted-foreground/80 bg-white/50 p-3 sm:p-4 rounded-lg border border-border/30 backdrop-blur-sm shadow-sm"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center gap-2 mb-3 text-[10px] text-foreground font-semibold">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
          Salesforce batch, verified 2d ago
          <span className="ml-auto text-muted-foreground font-normal">150 students</span>
        </div>
        <div className="space-y-1 overflow-hidden">
          <div>{`{ "batch": "NGS-PD1-2026-A",`}</div>
          <div className="pl-2">{`"program": "Platform Developer I",`}</div>
          <div className="pl-2">{`"enrolled": 150,`}</div>
          <div className="pl-2">{`"certified": 147,`}</div>
          <div className="pl-2">{`"results_shared_with": [`}</div>
          <div className="pl-4">{`"placement_cell", "hod_cse"`}</div>
          <div className="pl-2">{`]`}</div>
          <div>{`}`}</div>
        </div>
      </motion.div>

      {/* Right: score card */}
      <motion.div
        className="flex flex-col items-center justify-center bg-white p-3 sm:p-6 rounded-xl border border-border/50 shadow-sm min-w-[110px] sm:min-w-[140px]"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="text-[10px] text-muted-foreground uppercase tracking-wider mb-2">Certified</div>
        <div className="text-4xl font-light mb-4" style={{ color: NAVY }}>98%</div>
        <div className="text-[10px] text-muted-foreground mb-2">Result checks</div>
        <div className="flex gap-2">
          <span className="text-green-600">✓</span>
          <span className="text-green-600">✓</span>
          <span className="text-green-600">✓</span>
          <span className="text-green-600">✓</span>
        </div>
      </motion.div>
    </div>
  );
};

// =========================== 03 · CAMPUS PARTNERSHIPS ======================

// --- 1/3: MOU Document (mirrors original diff card) ---
const PartnershipMouVisual = () => {
  return (
    <div className="w-full h-full flex items-start justify-center p-4 pt-8 sm:p-8 sm:pt-16">
      <motion.div
        className="w-full max-w-md bg-white p-6 rounded-lg shadow-sm border border-border/50 relative overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="space-y-4 relative z-10 text-xs text-foreground/70 leading-relaxed font-serif">
          <p>
            <span className="font-semibold text-foreground">Memorandum of Understanding</span>
            {' '}between NextGen Scholars Academy Pvt. Ltd. and the Institution, for the academic year
            <span className="bg-blue-100 text-blue-800 px-1 rounded mx-1">2025–26</span>
          </p>
          <p>
            <span className="bg-blue-100/60 text-blue-800 px-1">Two certification batches per semester, delivered on campus, with verified results reported to the Training & Placement Cell.</span>
          </p>

          <div className="mt-4 pt-4 border-t border-dashed border-border">
            <div className="text-[10px] text-muted-foreground mb-1">Terms:</div>
            <ul className="list-disc pl-4 space-y-1 text-[10px]">
              <li>Trainer allocation confirmed 2 weeks before batch start</li>
              <li>Lab environments provisioned for every student</li>
              <li className="bg-blue-50 text-blue-800">- Certification vouchers included per program plan</li>
              <li><span className="bg-gray-100 text-gray-400 line-through">One-time workshop engagement</span></li>
            </ul>
          </div>
        </div>

        {/* Floating Badge */}
        <motion.div
          className="absolute bottom-4 right-4 text-white text-[10px] px-2 py-1 rounded flex items-center gap-1 shadow-md"
          style={{ backgroundColor: NAVY }}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Proposal <span className="mx-1">→</span> Signed MOU
        </motion.div>
      </motion.div>
    </div>
  );
};

// --- 2/3: Faculty Programs Timeline (mirrors original deploy history) ---
const PartnershipFacultyVisual = () => {
  const history = [
    { title: 'FDP — Salesforce Admin', org: 'KLH', time: 'Just now', status: 'bg-green-500' },
    { title: 'Co-delivered elective — ABAP', org: 'IARE', time: '2 weeks', status: 'bg-green-500' },
    { title: 'FDP — AWS Cloud', org: 'CMR Group', time: '1 month', status: 'bg-blue-400' },
    { title: 'Curriculum advisory board', org: 'BVRIT', time: '2 months', status: 'bg-gray-300' },
    { title: 'FDP — ServiceNow CSA', org: 'Geethanjali', time: 'Last sem', status: 'bg-gray-300' },
  ];

  return (
    <div className="w-full h-full flex items-center justify-end p-4 -mt-10 sm:p-8 sm:-mt-24">
      <div className="w-60 sm:w-72 border-l border-dashed border-border/60 pl-4 sm:pl-6 py-2 relative">
        <div className="absolute -top-8 left-6 text-[10px] font-medium text-muted-foreground">Faculty Collaboration History</div>
        <div className="space-y-5">
          {history.map((item, i) => (
            <motion.div
              key={i}
              initial={{ x: 0, y: 30, opacity: 0 }}
              animate={{ x: 0, y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-3 group cursor-pointer"
            >
              <div className="mt-0.5 text-base">🎓</div>
              <div>
                <div className="text-sm font-medium text-foreground transition-colors group-hover:text-[#123B70]">
                  {item.title}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <div className={`w-1.5 h-1.5 rounded-full ${item.status}`} />
                  <div className="text-[10px] text-muted-foreground">
                    {item.status === 'bg-green-500' ? <span className="text-green-600 font-medium">{item.org}</span> : item.org} · {item.time}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- 3/3: Campus Rollout Bars (mirrors original trace waterfall) ---
const PartnershipNetworkVisual = () => {
  const rows = [
    { college: 'KLH', batch: 'Batch 2', pct: 88 },
    { college: 'IARE', batch: 'Batch 1', pct: 64 },
    { college: 'CMR Group', batch: 'Batch 3', pct: 76 },
    { college: 'BVRIT', batch: 'Batch 1', pct: 52 },
  ];

  return (
    <div className="w-full h-full flex items-start justify-center p-4 pt-10 sm:p-6 sm:pt-20 bg-transparent">
      <div className="w-full max-w-xl">
        {/* Header Row */}
        <div className="flex justify-between items-end mb-4 pb-2">
          <div className="text-[10px] font-mono font-semibold text-foreground">
            Rollout: <span className="font-normal text-muted-foreground">students trained per campus</span>
          </div>
          <div className="text-[10px] font-mono text-muted-foreground">2025–26</div>
        </div>

        {/* Bars */}
        <div className="space-y-4 font-mono text-[9px] text-muted-foreground relative">
          <div className="absolute inset-0 flex justify-between pointer-events-none opacity-20 z-0">
            <div className="w-px h-full border-l border-dashed border-border" />
            <div className="w-px h-full border-l border-dashed border-border" />
            <div className="w-px h-full border-l border-dashed border-border" />
            <div className="w-px h-full border-l border-dashed border-border" />
          </div>

          {rows.map((row, i) => (
            <motion.div
              key={row.college}
              className="flex items-center gap-4 relative z-10"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.12 }}
            >
              <div className="w-20 sm:w-28 flex-shrink-0 text-right">{row.college}</div>
              <div className="w-9 sm:w-12 text-center text-[8px] opacity-60">{row.batch}</div>
              <div className="flex-1 relative h-6 flex items-center">
                <motion.div
                  className="h-4 rounded-sm"
                  style={{ backgroundColor: i === 0 ? NAVY : BLUE, opacity: 1 - i * 0.12 }}
                  initial={{ width: 0 }}
                  animate={{ width: `${row.pct}%` }}
                  transition={{ duration: 1, delay: 0.3 + i * 0.12, ease: 'easeOut' }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================ 04 · CAREER READINESS ========================

// --- 1/3: CRT Week Cards (mirrors original rotated photo cards) ---
const CareerCrtVisual = () => {
  return (
    <div className="w-full h-full relative p-8">
      <motion.div
        className="absolute top-6 right-3 sm:top-10 sm:right-16 w-36 sm:w-48 bg-white p-2 sm:p-3 rounded shadow-lg"
        initial={{ y: 20, opacity: 0, rotate: 0 }}
        animate={{ y: 0, opacity: 1, rotate: 6 }}
        transition={{ duration: 0.8, ease: 'backOut' }}
      >
        <div className="h-20 sm:h-28 rounded overflow-hidden relative bg-[#F0F5FD] flex flex-col items-center justify-center">
          <span className="text-2xl font-light" style={{ color: NAVY }}>40h</span>
          <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-widest mt-1">Aptitude</span>
        </div>
        <div className="mt-2 text-[10px] font-mono text-muted-foreground">weeks 1–4</div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-3 sm:bottom-16 sm:left-16 w-32 sm:w-44 bg-white p-2 sm:p-3 rounded shadow-lg"
        initial={{ y: 20, opacity: 0, rotate: 0 }}
        animate={{ y: 0, opacity: 1, rotate: -3 }}
        transition={{ duration: 0.8, delay: 0.2, ease: 'backOut' }}
      >
        <div className="h-24 sm:h-32 rounded overflow-hidden relative bg-[#172B45] flex flex-col items-center justify-center">
          <span className="text-2xl font-light text-white">36h</span>
          <span className="text-[9px] font-mono text-white/60 uppercase tracking-widest mt-1">DSA Practice</span>
        </div>
        <div className="mt-2 text-[10px] font-mono text-muted-foreground">weeks 5–9</div>
      </motion.div>

      <motion.div
        className="absolute top-1/2 left-1/2 bg-blue-50 border px-3 py-1 rounded-full text-xs font-mono shadow-sm"
        style={{ color: NAVY, borderColor: BLUE, x: '-50%', y: '-50%' }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5 }}
      >
        {'{mock_assessment_week_8}'}
      </motion.div>
    </div>
  );
};

// --- 2/3: Mock Interview Feedback (mirrors original chat + feedback modal) ---
const CareerInterviewVisual = () => {
  return (
    <div className="w-full h-full flex items-start justify-center p-3 pt-10 sm:p-6 sm:pt-20 gap-6 bg-transparent">
      <div className="w-full max-w-sm space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between text-[10px] text-muted-foreground mb-4"
        >
          <div className="flex items-center gap-1">
            <span style={{ color: NAVY }}>Mock Technical Round</span>
            <span>· evaluated just now</span>
          </div>
        </motion.div>

        <motion.div
          className="bg-white p-4 rounded-lg shadow-sm border border-border/50 relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          {/* Feedback Overlay */}
          <div className="absolute -top-3 left-4 right-4 bg-[#fbfbfb] border border-border shadow-sm rounded p-2 flex items-center justify-between z-10">
            <div className="flex items-center gap-2 text-[10px]">
              <span className="text-green-600 text-xs">👍</span>
              <span>Strong DSA approach; communication needs polish.</span>
              <span className="w-px h-3 bg-border mx-1" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[9px] bg-muted px-1.5 py-0.5 rounded border border-border/50">Feedback</span>
              <button className="text-[9px] text-white px-2 py-0.5 rounded shadow-sm" style={{ backgroundColor: NAVY }}>Save ↵</button>
            </div>
          </div>

          <div className="mt-6 space-y-3 text-[10px] text-muted-foreground leading-relaxed">
            <div className="text-[9px] text-muted-foreground/50 uppercase tracking-widest mb-2">Evaluator notes</div>
            <p>Candidate solved the array problem in optimal time and explained the two-pointer approach clearly.</p>
            <p>Resume project discussion showed real understanding of the Spring Boot backend built in CRT.</p>
            <p className="opacity-50">Recommended: 2 more HR-round rehearsals before placement week.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

// --- 3/3: Readiness Curve (mirrors original gradient line chart) ---
const CareerReadinessVisual = () => {
  return (
    <div className="w-full h-full flex items-start justify-center p-4 pt-20">
      <div className="w-full h-64 relative">
        {/* Main Line Chart */}
        <svg className="w-full h-full overflow-visible">
          <motion.path
            d="M0,170 C50,160 100,150 150,130 C200,105 250,95 300,80 C350,65 400,55 450,40"
            fill="none"
            stroke="url(#readiness-gradient)"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
          />
          <defs>
            <linearGradient id="readiness-gradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#d6d3d1" />
              <stop offset="100%" stopColor={NAVY} />
            </linearGradient>
          </defs>
        </svg>

        {/* Grid dots */}
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px] [mask-image:linear-gradient(to_bottom,transparent,black,transparent)] opacity-40 translate-y-10" />

        {/* Info panel */}
        <motion.div
          className="absolute right-2 top-8 sm:right-10 sm:top-16 flex flex-col items-end"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <div className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Batch readiness</div>
          <div className="text-2xl font-light" style={{ color: NAVY }}>96%</div>

          <div className="mt-4 text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Cohort</div>
          <div className="text-[9px] font-mono text-muted-foreground/60 w-32 break-all leading-tight text-right">
            NGS-CRT-2026-A · week 12 of 12
          </div>
          <div className="text-[9px] text-muted-foreground mt-1 underline decoration-dotted">
            Shared with placement cell
          </div>
        </motion.div>
      </div>
    </div>
  );
};

// ============================ MAIN CONTAINER ==============================

export const ImpactVisuals = ({ activeFeature, activeSubStep }: { activeFeature: number; activeSubStep: number }) => {
  // Same "scroll feel" transitions as the original template
  const variants = {
    enter: { opacity: 0, y: 120 },
    center: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -120 },
  };
  const transition = { duration: 0.6, ease: [0.32, 0.72, 0, 1] as const };

  const panels: { key: string; node: React.ReactNode }[][] = [
    // 01 · Industry Training
    [
      { key: 'train-1', node: <TrainingTreeVisual /> },
      { key: 'train-2', node: <TrainingLiveSessionVisual /> },
      { key: 'train-3', node: <TrainingLabStackVisual /> },
    ],
    // 02 · Global Certifications
    [
      { key: 'cert-1', node: <CertificationChartVisual /> },
      { key: 'cert-2', node: <CertificationVoucherVisual /> },
      { key: 'cert-3', node: <CertificationResultsVisual /> },
    ],
    // 03 · Campus Partnerships
    [
      { key: 'part-1', node: <PartnershipMouVisual /> },
      { key: 'part-2', node: <PartnershipFacultyVisual /> },
      { key: 'part-3', node: <PartnershipNetworkVisual /> },
    ],
    // 04 · Career Readiness
    [
      { key: 'career-1', node: <CareerCrtVisual /> },
      { key: 'career-2', node: <CareerInterviewVisual /> },
      { key: 'career-3', node: <CareerReadinessVisual /> },
    ],
  ];

  return (
    <div className="w-full h-full relative overflow-hidden" style={{ perspective: '1000px' }}>
      <AnimatePresence mode="popLayout" custom={activeSubStep}>
        {panels.map((pillar, featureIndex) =>
          pillar.map((panel, subIndex) =>
            activeFeature === featureIndex && activeSubStep === subIndex ? (
              <motion.div
                key={panel.key}
                className="absolute inset-0"
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={transition}
              >
                <GradientGrid />
                {panel.node}
              </motion.div>
            ) : null
          )
        )}
      </AnimatePresence>
    </div>
  );
};
