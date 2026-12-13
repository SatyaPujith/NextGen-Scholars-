/**
 * NextGen Scholars Academy — central content store.
 * Single-page platform: SAP & Salesforce certification training,
 * delivered on campus with partner colleges.
 */

// ---------------------------------------------------------------- Company ---

export const company = {
  name: 'NextGen Scholars Academy Private Limited',
  shortName: 'NextGen Scholars',
  tagline: 'Your Trusted Training & Global Certification Partner',
  positioning:
    'We partner with colleges and universities to deliver industry-focused training programs, professional certification pathways, and career-readiness initiatives that prepare students for real-world opportunities.',
  email: 'info@nextgen-scholars.in',
  phone: '+91 94946 70153',
  phoneHref: '+919494670153',
  whatsapp: 'https://wa.me/919494670153',
  location: 'Kondapur, Hyderabad, Telangana',
  linkedin: 'https://www.linkedin.com/company/nextgenscholors',
};

// ------------------------------------------------------------------ Stats ---

export const impactStats = [
  { value: '15+', label: 'Partner Colleges' },
  { value: '5,000+', label: 'Students Trained' },
  { value: '2,500+', label: 'Global Certified' },
  { value: '10+', label: 'Industry Programs' },
];

// ------------------------------------------------------------- Milestone ---

export const milestone = {
  label: 'A Milestone in Our Startup Journey!',
  pill: '11 Startups Shortlisted for Seed Funding',
  intro:
    'In 2025, NextGen Scholars Academy Private Limited was shortlisted among 11 startups for seed funding through the Atal Incubation Centre (AIC), marking an important milestone in our journey as an emerging EdTech startup.',
  note: 'Being the only EdTech startup in the shortlisted list makes this recognition particularly special. It reflects our commitment to transforming education through industry-oriented training, global certification opportunities, technology-driven learning and stronger connections between academia and industry.',
  badge: 'The Only EdTech Startup in the Shortlisted List.',
};

// ---------------------------------------------------------- Core values ---

export const coreValues = [
  { name: 'Excellence', desc: 'Delivering quality training and learning experiences.' },
  { name: 'Innovation', desc: 'Embracing emerging technologies and modern learning approaches.' },
  { name: 'Integrity', desc: 'Building transparent and trustworthy partnerships.' },
  { name: 'Collaboration', desc: 'Connecting colleges, students and industry.' },
  { name: 'Student Success', desc: 'Keeping student growth and career development at the centre of everything we do.' },
];

// -------------------------------------------------------------- Services ---

export const services = [
  {
    num: '01',
    title: 'Enterprise Technology Training',
    desc: 'SAP ABAP, FICO, MM, SD and other enterprise technology programs.',
  },
  {
    num: '02',
    title: 'Cloud & Technology Certifications',
    desc: 'AWS and other professional certification pathways, with vouchers wherever applicable.',
  },
  {
    num: '03',
    title: 'Professional Platform Training',
    desc: 'Salesforce and ServiceNow administration and development programs.',
  },
  {
    num: '04',
    title: 'Campus Recruitment Training (CRT)',
    desc: 'Aptitude, reasoning, competitive coding, programming and full-stack development.',
  },
  {
    num: '05',
    title: 'Industry Expert-Led Training',
    desc: 'Sessions delivered by experienced professionals from product-based and service-based companies.',
  },
];

export const offers = [
  'Industry-Oriented Training',
  'Global Certifications',
  'Hands-on Learning',
  'Real-Time Industry Experts',
  'Placement Readiness Support',
];

// Signature result
export const highlight = {
  stat: '147/150',
  title: 'students certified in a single Salesforce batch',
  description:
    'A full-semester Salesforce Platform Developer program delivered on campus — trainer-led sessions, daily hands-on labs and a structured mock-exam cycle. 147 of the 150 enrolled students earned the global certification.',
};

// --------------------------------------------------------------- Programs ---

export type ProgramDomain = 'SAP' | 'AWS' | 'Salesforce' | 'ServiceNow' | 'CRT';

export interface Program {
  slug: string;
  domain: ProgramDomain;
  name: string;
}

/** Program options for the enquiry form dropdown */
export const programs: Program[] = [
  { slug: 'sap-abap-on-hana', domain: 'SAP', name: 'SAP ABAP on HANA' },
  { slug: 'sap-fico', domain: 'SAP', name: 'SAP FICO' },
  { slug: 'sap-mm', domain: 'SAP', name: 'SAP MM' },
  { slug: 'sap-sd', domain: 'SAP', name: 'SAP SD' },
  { slug: 'sap-successfactors', domain: 'SAP', name: 'SAP SuccessFactors / HR' },
  { slug: 'aws-cloud-practitioner', domain: 'AWS', name: 'AWS Cloud Practitioner' },
  { slug: 'aws-solutions-architect', domain: 'AWS', name: 'AWS Solutions Architect' },
  { slug: 'salesforce-platform-developer', domain: 'Salesforce', name: 'Salesforce Platform Developer' },
  { slug: 'salesforce-administrator', domain: 'Salesforce', name: 'Salesforce Administration' },
  { slug: 'servicenow-csa', domain: 'ServiceNow', name: 'ServiceNow CSA' },
  { slug: 'servicenow-cad', domain: 'ServiceNow', name: 'ServiceNow CAD' },
  { slug: 'campus-recruitment-training', domain: 'CRT', name: 'Campus Recruitment Training' },
];

// --------------------------------------------------------- Training tracks ---

export interface Track {
  id: string;
  title: string;
  items: string;
  cta: string;
  logo?: string;
  icon?: 'code';
  border: string;
  text: string;
}

export const tracks: Track[] = [
  {
    id: 'sap',
    title: 'SAP Technologies',
    items: 'ABAP | FICO | MM | SD | HR',
    cta: 'Training + Certification',
    logo: '/images/brands/sap.svg',
    border: '#2E9BE6',
    text: '#1D7FC4',
  },
  {
    id: 'aws',
    title: 'AWS Cloud',
    items: 'Cloud Practitioner | Solutions Architect',
    cta: 'Training + Certification',
    logo: '/images/brands/aws.svg',
    border: '#F7941E',
    text: '#E07E06',
  },
  {
    id: 'salesforce',
    title: 'Salesforce',
    items: 'Platform Developer | Administration',
    cta: 'Training Only',
    logo: '/images/brands/salesforce.svg',
    border: '#2E9BE6',
    text: '#1D7FC4',
  },
  {
    id: 'servicenow',
    title: 'ServiceNow',
    items: 'CSA | CAD | Admin & Developer',
    cta: 'Training Only',
    logo: '/images/brands/servicenow.svg',
    border: '#7CB342',
    text: '#5C9026',
  },
  {
    id: 'crt',
    title: 'Campus Recruitment Training (CRT)',
    items: 'Coding | Aptitude | React.js | Spring Boot | Node.js',
    cta: 'Placement Readiness',
    icon: 'code',
    border: '#9B7ED9',
    text: '#7E5FC4',
  },
];

// Certification brands
export const certBrands = [
  { name: 'SAP', logo: '/images/brands/sap.svg' },
  { name: 'AWS', logo: '/images/brands/aws.svg' },
  { name: 'Salesforce', logo: '/images/brands/salesforce.svg' },
  { name: 'ServiceNow', logo: '/images/brands/servicenow.svg' },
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

export interface StudentTestimonial {
  name: string;
  college: string;
  collegeLogo: string;
  program: string;
  avatar: string;
  quote: string;
}

export const studentTestimonials: StudentTestimonial[] = [
  {
    name: 'Satya Pujith',
    college: 'IARE — Institute of Aeronautical Engineering',
    collegeLogo: '/images/partners/iare-small.png',
    program: 'Salesforce Platform Developer',
    avatar: '/images/testimonials/satya-pujith.jpg',
    quote:
      'The hands-on Salesforce labs and daily mock assessments made complex Apex and Lightning concepts click right away. Earning my global certification on campus gave me real confidence going into placement drives.',
  },
  {
    name: 'Karthik',
    college: "Vignan's Foundation for Science, Technology & Research",
    collegeLogo: '/images/partners/vignan.svg',
    program: 'SAP FICO',
    avatar: '/images/testimonials/karthik.jpg',
    quote:
      'Instead of dry slides, our trainers walked us through live SAP ERP configurations and real business workflows. Clearing my global SAP certification alongside the regular semester felt smooth with their guidance.',
  },
  {
    name: 'Sai Kiran',
    college: 'IARE — Institute of Aeronautical Engineering',
    collegeLogo: '/images/partners/iare-small.png',
    program: 'Salesforce Administration',
    avatar: '/images/testimonials/sai-kiran.jpg',
    quote:
      'From data modeling and security rules to building automated Flows, every Salesforce session felt like real CRM consulting work. The trainers broke down concepts clearly and helped us bridge classroom learning with industry expectations.',
  },
  {
    name: 'Pranav Reddy',
    college: 'BVRIT — B.V. Raju Institute of Technology',
    collegeLogo: '/images/partners/bvrit.webp',
    program: 'SAP ABAP on HANA',
    avatar: '/images/testimonials/pranav.jpg',
    quote:
      'From ABAP fundamentals to real-time SAP HANA development labs, the structured pace kept our entire batch engaged. The mentorship and certification readiness sessions were genuinely game-changing.',
  },
  {
    name: 'Rahul Verma',
    college: 'CMR Engineering College',
    collegeLogo: '/images/partners/cmr-dark.png',
    program: 'SAP ABAP on HANA',
    avatar: '/images/testimonials/rahul.jpg',
    quote:
      'Every session felt like working on an actual enterprise SAP project. The industry experts explained ABAP on HANA workflows with practical exercises, giving me strong technical clarity for interviews.',
  },
];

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
