/**
 * NextGen Scholars Academy — central content store.
 * Single-page platform: SAP & Salesforce certification training,
 * delivered on campus with partner colleges.
 */

// ---------------------------------------------------------------- Company ---

export const company = {
  name: 'NextGen Scholars Academy Private Limited',
  shortName: 'NextGen Scholars',
  tagline: 'Global Certification Training, On Your Campus',
  email: 'info@nextgen-scholars.in',
  phone: '+91 94946 70153',
  phoneHref: '+919494670153',
  whatsapp: 'https://wa.me/919494670153',
  location: 'Kondapur, Hyderabad, Telangana',
  linkedin: 'https://www.linkedin.com/company/nextgenscholors',
};

// ------------------------------------------------------------------ Stats ---

export const impactStats = [
  { value: '15+', label: 'Partner\ncolleges' },
  { value: '5000+', label: 'Students\ntrained' },
  { value: '2500+', label: 'Global\ncertifications' },
  { value: '96%', label: 'Certification\nsuccess rate' },
];

// Signature result
export const highlight = {
  stat: '147/150',
  title: 'students certified in a single Salesforce batch',
  description:
    'A full-semester Salesforce Platform Developer program delivered on campus — trainer-led sessions, daily hands-on labs and a structured mock-exam cycle. 147 of the 150 enrolled students earned the global certification.',
};

// --------------------------------------------------------------- Programs ---

export type ProgramDomain = 'SAP' | 'Salesforce';

export interface Program {
  slug: string;
  domain: ProgramDomain;
  name: string;
  tagline: string;
  duration: string;
  hours: string;
  certification: string;
  /** true = program includes the official global certification exam voucher */
  includesVoucher: boolean;
}

export const domains: { id: ProgramDomain; name: string; color: string }[] = [
  { id: 'SAP', name: 'SAP', color: '#0A6ED1' },
  { id: 'Salesforce', name: 'Salesforce', color: '#00A1E0' },
];

export const programs: Program[] = [
  {
    slug: 'sap-abap-on-hana',
    domain: 'SAP',
    name: 'SAP ABAP on HANA',
    tagline: 'Core development on SAP’s in-memory platform',
    duration: '8 weeks',
    hours: '80 hours',
    certification: 'SAP Certified Development Associate',
    includesVoucher: true,
  },
  {
    slug: 'sap-fico',
    domain: 'SAP',
    name: 'SAP FICO',
    tagline: 'Financial accounting and controlling on S/4HANA',
    duration: '8 weeks',
    hours: '70 hours',
    certification: 'SAP Certified Associate — Financial Accounting',
    includesVoucher: true,
  },
  {
    slug: 'sap-mm',
    domain: 'SAP',
    name: 'SAP MM',
    tagline: 'Materials management and procurement',
    duration: '6 weeks',
    hours: '60 hours',
    certification: 'SAP Certified Associate — Sourcing & Procurement',
    includesVoucher: true,
  },
  {
    slug: 'sap-sd',
    domain: 'SAP',
    name: 'SAP SD',
    tagline: 'Sales and distribution processes',
    duration: '6 weeks',
    hours: '60 hours',
    certification: 'SAP Certified Associate — Sales',
    includesVoucher: true,
  },
  {
    slug: 'salesforce-administrator',
    domain: 'Salesforce',
    name: 'Salesforce Administrator',
    tagline: 'Configure and manage Salesforce orgs — no coding needed',
    duration: '6 weeks',
    hours: '60 hours',
    certification: 'Salesforce Certified Administrator',
    includesVoucher: true,
  },
  {
    slug: 'salesforce-platform-developer',
    domain: 'Salesforce',
    name: 'Salesforce Platform Developer',
    tagline: 'Apex, Lightning Web Components and platform integration',
    duration: '8 weeks',
    hours: '80 hours',
    certification: 'Salesforce Certified Platform Developer I',
    includesVoucher: true,
  },
];

// Certification brands
export const certBrands = [
  { name: 'SAP', logo: '/images/brands/sap.svg' },
  { name: 'Salesforce', logo: '/images/brands/salesforce.svg' },
];

// --------------------------------------------------------------- Partners ---

export const partnerColleges = [
  { name: 'KLH', fullName: 'KL University, Hyderabad', logo: '/images/partners/klh.png' },
  { name: 'IARE', fullName: 'Institute of Aeronautical Engineering', logo: '/images/partners/iare-small.png' },
  { name: 'CMR Group', fullName: 'CMR Engineering College', logo: '/images/partners/cmr-dark.png' },
  { name: 'Geethanjali', fullName: 'Geethanjali College of Engineering & Technology', logo: '/images/partners/geethanjali-full.png' },
  { name: 'BVRIT', fullName: 'B.V. Raju Institute of Technology', logo: '/images/partners/bvrit.webp' },
  { name: 'KITS', fullName: 'Kakatiya Institute of Technology & Science', logo: '/images/partners/kits.jpg' },
  { name: 'KLU', fullName: 'Koneru Lakshmaiah University', logo: '/images/partners/klu.png' },
  { name: 'Vignan', fullName: "Vignan's Foundation for Science, Technology & Research", logo: '/images/partners/vignan.svg' },
  { name: 'RVR & JC', fullName: 'RVR & JC College of Engineering', logo: '/images/partners/rvrjc-crest.png' },
];

// ----------------------------------------------------------- Testimonials ---

export const testimonials = [
  {
    quote: 'The Salesforce program delivered on our campus was structured, disciplined and outcome-driven. 147 of our 150 students walked away with a global certification.',
    role: 'Training & Placement Officer',
    org: 'Partner Engineering College',
  },
  {
    quote: 'NextGen Scholars understands how colleges work. Their trainers coordinated with our HODs, matched our academic calendar and delivered within the semester.',
    role: 'HOD, Computer Science',
    org: 'Partner College, Hyderabad',
  },
  {
    quote: 'The trainers brought real project experience into the classroom. Every lab felt like actual client work, not textbook exercises.',
    role: 'Final Year Student',
    org: 'SAP ABAP on HANA Batch',
  },
];
