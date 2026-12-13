import { motion } from 'framer-motion';
import { studentTestimonials, type StudentTestimonial } from '../data/site';

const StarRow = () => (
  <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
    {Array.from({ length: 5 }).map((_, idx) => (
      <svg
        key={idx}
        className="w-3.5 h-3.5 text-[#F5820B]"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.446a1 1 0 00-.364 1.118l1.286 3.957c.3.921-.755 1.688-1.54 1.118l-3.367-2.446a1 1 0 00-1.175 0l-3.367 2.446c-.784.57-1.838-.197-1.539-1.118l1.285-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
      </svg>
    ))}
  </div>
);

const TestimonialCard = ({
  item,
  index,
}: {
  item: StudentTestimonial;
  index: number;
}) => (
  <motion.article
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.07 }}
    className="bg-white border border-stone-100 rounded-2xl p-6 sm:p-7 shadow-[0_14px_40px_-22px_rgba(19,41,75,0.2)] hover:-translate-y-1 hover:shadow-[0_20px_50px_-22px_rgba(19,41,75,0.28)] transition-all duration-300 flex flex-col justify-between"
  >
    <div>
      <div className="flex items-center justify-between gap-3 mb-4">
        <StarRow />
        <span className="inline-block bg-[#EAF3FC] text-[#1D7FC4] text-[11px] font-semibold px-3 py-1 rounded-full">
          {item.program}
        </span>
      </div>

      <p className="text-sm sm:text-[15px] text-stone-700 leading-relaxed mb-6">
        "{item.quote}"
      </p>
    </div>

    <div className="flex items-center justify-between gap-3 pt-4 border-t border-stone-100">
      <div className="flex items-center gap-3 min-w-0">
        <img
          src={item.avatar}
          alt={item.name}
          className="w-12 h-12 rounded-full object-cover ring-2 ring-[#1D7FC4]/25 flex-shrink-0"
          loading="lazy"
        />
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-[#13294B] truncate">
            {item.name}
          </h3>
          <p className="text-[11px] text-stone-500 leading-snug line-clamp-2">
            {item.college}
          </p>
        </div>
      </div>

      <img
        src={item.collegeLogo}
        alt={item.college}
        className="h-7 w-auto max-w-[60px] object-contain opacity-80 flex-shrink-0"
        loading="lazy"
      />
    </div>
  </motion.article>
);

const TestimonialsSection = () => {
  const featured = studentTestimonials.slice(0, 2);
  const secondary = studentTestimonials.slice(2);

  return (
    <section
      id="testimonials"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F2F7FC] scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2.5 text-xs font-semibold text-[#F5820B] mb-5"
          >
            <span className="w-7 h-[3px] rounded-full bg-[#F5820B]" />
            Student Testimonials
            <span className="w-7 h-[3px] rounded-full bg-[#F5820B]" />
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-2xl sm:text-4xl font-semibold text-[#13294B] tracking-tight mb-3"
          >
            Voices From Our Partner Campuses
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-sm text-stone-600 max-w-xl mx-auto"
          >
            Hear directly from certified students across our partner engineering colleges.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {featured.map((item, i) => (
            <TestimonialCard key={item.name} item={item} index={i} />
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {secondary.map((item, i) => (
            <TestimonialCard key={item.name} item={item} index={i + 2} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
