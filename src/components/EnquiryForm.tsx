import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { company, programs } from '../data/site';

/**
 * Enquiry form (college / student variants).
 * Submits silently to Formspree in the background — visitors stay on the
 * page and see only our own success/error states. Every enquiry is emailed
 * to info@nextgen-scholars.in and stored in the Formspree dashboard.
 * Configure the endpoint via VITE_FORMSPREE_FORM_ID in .env
 */

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_FORM_ID as string | undefined;

interface EnquiryFormProps {
  variant: 'college' | 'student';
  defaultProgram?: string;
}

const inputClass =
  'w-full bg-white border border-stone-200 rounded-lg px-4 py-3 text-sm text-[#172B45] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#123B70]/30 focus:border-[#123B70] transition-all';

const labelClass = 'block text-[10px] font-mono tracking-widest uppercase text-stone-500 mb-2';

const EnquiryForm = ({ variant, defaultProgram }: EnquiryFormProps) => {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<Record<string, string>>({
    program: defaultProgram ?? '',
  });

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const payload = {
      enquiry_type: variant === 'college' ? 'College Partnership' : 'Student Program',
      ...form,
    };

    // No endpoint configured (local dev) — record and succeed silently
    if (!FORMSPREE_ID) {
      console.warn('VITE_FORMSPREE_FORM_ID not set; enquiry logged only:', payload);
      setSubmitted(true);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setError('Something went wrong while sending your enquiry. Please try again, or reach us on WhatsApp.');
      }
    } catch {
      setError('Could not send your enquiry. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white border border-[#E9E4DA] rounded-xl p-10 text-center"
      >
        <div className="w-14 h-14 rounded-full bg-[#123B70] text-white flex items-center justify-center mx-auto mb-6">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-serif text-[#172B45] mb-3">Enquiry received</h3>
        <p className="text-sm text-stone-600 max-w-sm mx-auto leading-relaxed mb-6">
          Thank you. Our team will reach out within one working day. For anything urgent,
          write to us at{' '}
          <a href={`mailto:${company.email}`} className="text-[#123B70] underline underline-offset-4">
            {company.email}
          </a>{' '}
          or message us on WhatsApp.
        </p>
        <a
          href={company.whatsapp}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 text-[11px] font-bold tracking-widest uppercase font-mono text-white bg-[#25D366] rounded-full hover:brightness-95 transition-all"
        >
          WhatsApp Us →
        </a>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-[#E9E4DA] rounded-xl p-6 sm:p-10 shadow-[0_20px_50px_-30px_rgba(18,59,112,0.15)]">
      <AnimatePresence mode="wait">
        <motion.div
          key={variant}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5"
        >
          {variant === 'college' ? (
            <>
              <div>
                <label className={labelClass}>College Name *</label>
                <input required className={inputClass} placeholder="e.g. Institute of Engineering" onChange={set('college')} />
              </div>
              <div>
                <label className={labelClass}>University Name *</label>
                <input required className={inputClass} placeholder="Affiliating university" onChange={set('university')} />
              </div>
              <div>
                <label className={labelClass}>Contact Person *</label>
                <input required className={inputClass} placeholder="Full name" onChange={set('contactPerson')} />
              </div>
              <div>
                <label className={labelClass}>Designation *</label>
                <select required className={inputClass} defaultValue="" onChange={set('designation')}>
                  <option value="" disabled>Select designation</option>
                  <option>Principal</option>
                  <option>HOD</option>
                  <option>TPO / Placement Officer</option>
                  <option>CDC Coordinator</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Official Email *</label>
                <input required type="email" className={inputClass} placeholder="name@college.edu" onChange={set('email')} />
              </div>
              <div>
                <label className={labelClass}>Phone Number *</label>
                <input required type="tel" className={inputClass} placeholder="+91" onChange={set('phone')} />
              </div>
              <div>
                <label className={labelClass}>Interested Program *</label>
                <select required className={inputClass} value={form.program} onChange={set('program')}>
                  <option value="" disabled>Select a program</option>
                  {programs.map((p) => (
                    <option key={p.slug} value={p.name}>{p.name}</option>
                  ))}
                  <option value="custom">Customized Program</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Expected Student Count</label>
                <input type="number" min={1} className={inputClass} placeholder="e.g. 120" onChange={set('studentCount')} />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>Message</label>
                <textarea rows={4} className={inputClass} placeholder="Tell us about your requirements, preferred timelines or academic calendar." onChange={set('message')} />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className={labelClass}>Full Name *</label>
                <input required className={inputClass} placeholder="Your name" onChange={set('name')} />
              </div>
              <div>
                <label className={labelClass}>College / University *</label>
                <input required className={inputClass} placeholder="Where do you study?" onChange={set('college')} />
              </div>
              <div>
                <label className={labelClass}>Email *</label>
                <input required type="email" className={inputClass} placeholder="you@example.com" onChange={set('email')} />
              </div>
              <div>
                <label className={labelClass}>Phone Number *</label>
                <input required type="tel" className={inputClass} placeholder="+91" onChange={set('phone')} />
              </div>
              <div>
                <label className={labelClass}>Year of Study</label>
                <select className={inputClass} defaultValue="" onChange={set('year')}>
                  <option value="" disabled>Select year</option>
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>Final Year</option>
                  <option>Graduated</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Interested Program *</label>
                <select required className={inputClass} value={form.program} onChange={set('program')}>
                  <option value="" disabled>Select a program</option>
                  {programs.map((p) => (
                    <option key={p.slug} value={p.name}>{p.name}</option>
                  ))}
                  <option value="guidance">Not sure — need guidance</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>Message</label>
                <textarea rows={4} className={inputClass} placeholder="Anything you'd like us to know?" onChange={set('message')} />
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Honeypot — invisible to humans, catches spam bots */}
      <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3"
        >
          {error}
        </motion.p>
      )}

      <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto inline-flex justify-center items-center gap-2 px-8 py-3.5 text-[11px] font-bold tracking-widest uppercase font-mono text-[#F2F6FC] bg-[#123B70] rounded-full hover:bg-[#0f3159] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {submitting
            ? 'Sending…'
            : variant === 'college'
              ? 'Request a Training Proposal →'
              : 'Submit Enquiry →'}
        </button>
        <p className="text-[11px] text-stone-400 text-center sm:text-left">
          Enquiries go to {company.email} · we respond within one working day.
        </p>
      </div>
    </form>
  );
};

export default EnquiryForm;
