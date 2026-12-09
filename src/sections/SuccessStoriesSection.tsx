import { motion } from 'framer-motion';
import { successStories } from '../data/site';

const StatVisual = ({ stat, label, large }: { stat: string; label: string; large?: boolean }) => (
  <div className={`w-full ${large ? 'aspect-[16/10]' : 'aspect-video'} bg-[#123B70] relative overflow-hidden flex items-center justify-center`}>
    {/* subtle grid texture */}
    <div
      className="absolute inset-0 opacity-[0.12]"
      style={{
        backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
        backgroundSize: '32px 32px',
      }}
    />
    <div className="relative text-center text-white px-6">
      <div className={`${large ? 'text-6xl sm:text-7xl' : 'text-4xl sm:text-5xl'} font-serif mb-2`}>{stat}</div>
      <div className="text-[10px] font-mono tracking-[0.25em] uppercase text-white/60">{label}</div>
    </div>
    <div className="absolute top-3 left-4 text-[9px] font-mono tracking-widest text-white/40 uppercase">
      Verified batch result
    </div>
  </div>
);

const SuccessStoriesSection = () => {
  const featured = successStories.find((s) => s.featured);
  const others = successStories.filter((s) => !s.featured);

  return (
    <section className="bg-background pt-16 pb-16 sm:pt-24 sm:pb-24 border-t border-stone-200 border-dashed">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 items-end">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-6"
            >
              Success Stories
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#172B45]"
            >
              Batches we are<br />proud of
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-stone-600 text-sm md:text-base leading-relaxed md:max-w-md ml-auto"
          >
            Real outcomes from real programs — certification results, placement improvements
            and capstone work from our partner campuses. Shared with college permission.
          </motion.p>
        </div>

        {/* Stories Grid */}
        <div className="border border-stone-200 border-dashed">
          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-stone-200 divide-dashed">

            {/* Featured story */}
            {featured && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group relative p-6 sm:p-8 hover:bg-[#fbfbf9] transition-colors"
              >
                <div className="mb-8 border border-stone-100 overflow-hidden">
                  <StatVisual stat={featured.stat} label={featured.statLabel} large />
                </div>
                <div className="flex flex-col gap-3">
                  <div className="text-xs font-semibold tracking-wider text-[#123B70] uppercase">{featured.category}</div>
                  <h3 className="text-2xl sm:text-3xl font-medium text-[#172B45] leading-tight">
                    {featured.title}
                  </h3>
                  <p className="text-stone-600 leading-relaxed text-sm mt-2">
                    {featured.description}
                  </p>
                </div>
              </motion.div>
            )}

            {/* Other stories */}
            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-stone-200 divide-dashed">
              {others.map((story, index) => (
                <motion.div
                  key={story.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group block p-6 hover:bg-[#fbfbf9] transition-colors border-b sm:border-b-0 border-stone-200 border-dashed last:border-b-0 sm:[&:nth-child(2n)]:border-b-0 sm:[&:nth-child(3)]:border-t sm:[&:nth-child(4)]:border-t"
                >
                  <div className="mb-4 border border-stone-100 overflow-hidden">
                    <StatVisual stat={story.stat} label={story.statLabel} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="text-[10px] font-semibold tracking-wider text-[#123B70] uppercase">{story.category}</div>
                    <h3 className="text-sm font-medium text-[#172B45] leading-snug">
                      {story.title}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default SuccessStoriesSection;
