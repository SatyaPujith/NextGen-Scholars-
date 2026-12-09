/**
 * NextGen Scholars Academy — central content store.
 *
 * All marketing content lives here so it can later be managed
 * through the admin dashboard without touching components.
 *
 * NOTE: Statistics marked "placeholder" are illustrative and must be
 * replaced with verified company figures before going live.
 */

// ---------------------------------------------------------------- Company ---

export const company = {
  name: 'NextGen Scholars Academy Private Limited',
  shortName: 'NextGen Scholars',
  tagline: 'Bridging the Gap Between Academia and Industry',
  email: 'info@nextgen-scholars.in',
  phone: '+91 94946 70153',
  phoneHref: '+919494670153',
  whatsapp: 'https://wa.me/919494670153',
  location: 'Kondapur, Hyderabad, Telangana',
  linkedin: 'https://www.linkedin.com/company/nextgenscholors',
};

// ------------------------------------------------------------------ Stats ---

export const impactStats = [
  { value: '15+', label: 'Partner\ncolleges', desc: 'Institutional MOUs\nacross Telangana & AP' },
  { value: '5000+', label: 'Students\ntrained', desc: 'Across SAP, AWS,\nSalesforce & ServiceNow' },
  { value: '2500+', label: 'Global\ncertifications', desc: 'Earned by students\nthrough our programs' },
  { value: '96%', label: 'Certification\nsuccess rate', desc: 'Measured across\nrecent batches' },
];

// --------------------------------------------------------------- Programs ---

export type ProgramDomain = 'SAP' | 'AWS' | 'Salesforce' | 'ServiceNow' | 'CRT';

export interface SyllabusModule {
  title: string;
  topics: string[];
}

export interface Program {
  slug: string;
  domain: ProgramDomain;
  name: string;
  tagline: string;
  overview: string;
  audience: string[];
  prerequisites: string[];
  duration: string;
  hours: string;
  mode: string[];
  certification: string;
  /** true = program includes a global certification voucher, false = training only */
  includesVoucher: boolean;
  outcomes: string[];
  syllabus: SyllabusModule[];
  featured?: boolean;
}

export const domains: { id: ProgramDomain; name: string; description: string }[] = [
  {
    id: 'SAP',
    name: 'SAP Technologies',
    description:
      'Enterprise resource planning skills across functional and technical SAP modules, aligned to SAP global certification pathways.',
  },
  {
    id: 'AWS',
    name: 'Cloud Computing',
    description:
      'Amazon Web Services training from cloud fundamentals to solution architecture, mapped to AWS certification exams.',
  },
  {
    id: 'Salesforce',
    name: 'Salesforce',
    description:
      'CRM platform administration and development programs preparing students for Salesforce global certifications.',
  },
  {
    id: 'ServiceNow',
    name: 'ServiceNow',
    description:
      'IT service management platform training covering administration and application development on ServiceNow.',
  },
  {
    id: 'CRT',
    name: 'Campus Recruitment Training',
    description:
      'Placement preparation combining aptitude, reasoning, competitive programming and full-stack development skills.',
  },
];

export const programs: Program[] = [
  // ------------------------------------------------------------- SAP ------
  {
    slug: 'sap-abap-on-hana',
    domain: 'SAP',
    name: 'SAP ABAP on HANA',
    tagline: 'Core development on SAP’s in-memory platform',
    overview:
      'A complete technical program on ABAP development for SAP S/4HANA. Students learn classical and modern ABAP, CDS views, AMDP and OData services, and build real business applications on the HANA in-memory database.',
    audience: [
      'B.Tech / MCA students targeting SAP technical roles',
      'Programmers moving into the SAP ecosystem',
      'College batches under institutional training MOUs',
    ],
    prerequisites: [
      'Basic programming knowledge in any language',
      'Understanding of databases and SQL fundamentals',
      'No prior SAP experience required',
    ],
    duration: '8 weeks',
    hours: '80 hours',
    mode: ['On-campus', 'Live online', 'Hybrid'],
    certification: 'SAP Certified Development Associate — ABAP with SAP HANA',
    includesVoucher: true,
    outcomes: [
      'Write optimized ABAP code for HANA using CDS views and AMDP',
      'Build and expose OData services for Fiori applications',
      'Debug, tune and transport ABAP developments in real landscapes',
      'Attempt the SAP global certification exam with confidence',
    ],
    syllabus: [
      { title: 'Introduction to SAP & S/4HANA', topics: ['SAP landscape and architecture', 'S/4HANA and in-memory computing', 'ABAP development tools (ADT)'] },
      { title: 'ABAP Programming Fundamentals', topics: ['Data types, structures and internal tables', 'Modularization and function modules', 'Object-oriented ABAP'] },
      { title: 'ABAP on HANA', topics: ['Code-to-data paradigm', 'Core Data Services (CDS) views', 'ABAP Managed Database Procedures (AMDP)'] },
      { title: 'OData & Fiori Integration', topics: ['Building OData services', 'SAP Gateway', 'Consuming services in Fiori apps'] },
      { title: 'Performance & Certification Prep', topics: ['SQL performance tuning', 'Debugging and testing', 'Mock certification exams'] },
    ],
    featured: true,
  },
  {
    slug: 'sap-fico',
    domain: 'SAP',
    name: 'SAP FICO',
    tagline: 'Financial accounting and controlling on S/4HANA',
    overview:
      'A functional program covering Financial Accounting (FI) and Controlling (CO) configuration and end-user processes on SAP S/4HANA, preparing students for finance and SAP consulting roles.',
    audience: [
      'B.Com / MBA / BBA students targeting SAP functional roles',
      'Finance graduates entering ERP consulting',
      'Institutional batches under college partnerships',
    ],
    prerequisites: ['Basic accounting concepts', 'Familiarity with business processes', 'No prior SAP experience required'],
    duration: '8 weeks',
    hours: '70 hours',
    mode: ['On-campus', 'Live online', 'Hybrid'],
    certification: 'SAP Certified Associate — SAP S/4HANA for Financial Accounting',
    includesVoucher: true,
    outcomes: [
      'Configure general ledger, accounts payable and receivable',
      'Manage asset accounting and bank processes',
      'Set up cost centers, profit centers and internal orders',
      'Attempt the SAP FICO certification exam with confidence',
    ],
    syllabus: [
      { title: 'Enterprise Structure & General Ledger', topics: ['Company code and fiscal year', 'Chart of accounts', 'GL master data and postings'] },
      { title: 'Accounts Payable & Receivable', topics: ['Vendor and customer master data', 'Invoice processing and payments', 'Dunning and clearing'] },
      { title: 'Asset Accounting & Banking', topics: ['Asset classes and depreciation', 'Acquisition and retirement', 'Bank reconciliation'] },
      { title: 'Controlling (CO)', topics: ['Cost element and cost center accounting', 'Internal orders', 'Profit center accounting'] },
      { title: 'Integration & Certification Prep', topics: ['FI-MM and FI-SD integration', 'Period-end closing', 'Mock certification exams'] },
    ],
  },
  {
    slug: 'sap-mm',
    domain: 'SAP',
    name: 'SAP MM',
    tagline: 'Materials management and procurement',
    overview:
      'Functional training on SAP Materials Management covering the complete procure-to-pay cycle, inventory management and invoice verification on S/4HANA.',
    audience: ['Supply chain and operations students', 'Graduates targeting SAP functional consulting', 'Institutional training batches'],
    prerequisites: ['Understanding of procurement or supply chain basics', 'No prior SAP experience required'],
    duration: '6 weeks',
    hours: '60 hours',
    mode: ['On-campus', 'Live online', 'Hybrid'],
    certification: 'SAP Certified Associate — SAP S/4HANA Sourcing and Procurement',
    includesVoucher: true,
    outcomes: [
      'Run the complete procure-to-pay cycle in S/4HANA',
      'Configure purchasing organizations and document types',
      'Manage inventory, goods movement and invoice verification',
    ],
    syllabus: [
      { title: 'MM Overview & Master Data', topics: ['Enterprise structure', 'Material and vendor master', 'Purchasing info records'] },
      { title: 'Procurement Processes', topics: ['Purchase requisitions and orders', 'RFQs and contracts', 'Release strategies'] },
      { title: 'Inventory Management', topics: ['Goods receipts and issues', 'Stock types and transfers', 'Physical inventory'] },
      { title: 'Invoice Verification & Reporting', topics: ['Three-way match', 'Credit memos and reversals', 'Standard MM reports'] },
    ],
  },
  {
    slug: 'sap-sd',
    domain: 'SAP',
    name: 'SAP SD',
    tagline: 'Sales and distribution processes',
    overview:
      'Functional training on SAP Sales and Distribution covering the order-to-cash cycle, pricing, shipping and billing on S/4HANA.',
    audience: ['Marketing and operations students', 'Graduates targeting SAP functional consulting', 'Institutional training batches'],
    prerequisites: ['Understanding of sales or distribution processes', 'No prior SAP experience required'],
    duration: '6 weeks',
    hours: '60 hours',
    mode: ['On-campus', 'Live online', 'Hybrid'],
    certification: 'SAP Certified Associate — SAP S/4HANA Sales',
    includesVoucher: true,
    outcomes: [
      'Run the complete order-to-cash cycle',
      'Configure pricing procedures and condition techniques',
      'Manage delivery, shipping and billing documents',
    ],
    syllabus: [
      { title: 'SD Overview & Master Data', topics: ['Sales organizations and channels', 'Customer and material master', 'Partner functions'] },
      { title: 'Sales Order Processing', topics: ['Inquiry, quotation and order', 'Schedule lines and availability check', 'Order types and item categories'] },
      { title: 'Pricing & Shipping', topics: ['Condition technique', 'Delivery processing and picking', 'Transportation basics'] },
      { title: 'Billing & Reporting', topics: ['Billing document types', 'Credit and debit memos', 'Standard SD reports'] },
    ],
  },
  {
    slug: 'sap-successfactors',
    domain: 'SAP',
    name: 'SAP SuccessFactors / HR',
    tagline: 'Cloud HR and people management',
    overview:
      'Training on SAP SuccessFactors, the cloud-based human capital management suite, covering Employee Central and core HR processes for modern HR technology roles.',
    audience: ['HR and management students', 'Graduates targeting HCM consulting', 'Institutional training batches'],
    prerequisites: ['Basic understanding of HR processes', 'No prior SAP experience required'],
    duration: '6 weeks',
    hours: '50 hours',
    mode: ['On-campus', 'Live online'],
    certification: 'SAP Certified Associate — SAP SuccessFactors Employee Central',
    includesVoucher: false,
    outcomes: [
      'Navigate and configure Employee Central',
      'Manage employee lifecycle events and workflows',
      'Understand position management and organizational structures',
    ],
    syllabus: [
      { title: 'HCM & SuccessFactors Overview', topics: ['Cloud HCM landscape', 'SuccessFactors modules', 'Instance navigation'] },
      { title: 'Employee Central Core', topics: ['Foundation objects', 'Employee data model', 'Workflows and approvals'] },
      { title: 'Talent & Reporting Basics', topics: ['Position and org management', 'Time-off basics', 'Standard reports and dashboards'] },
    ],
  },

  // ------------------------------------------------------------- AWS ------
  {
    slug: 'aws-cloud-practitioner',
    domain: 'AWS',
    name: 'AWS Cloud Practitioner',
    tagline: 'Foundational cloud fluency for every student',
    overview:
      'An entry-level cloud program that builds foundational understanding of AWS services, cloud economics, security and the shared responsibility model, preparing students for the AWS Certified Cloud Practitioner exam.',
    audience: ['Students from any branch starting their cloud journey', 'Non-technical students needing cloud literacy', 'First and second year institutional batches'],
    prerequisites: ['No prior cloud experience required', 'Basic computer literacy'],
    duration: '4 weeks',
    hours: '32 hours',
    mode: ['On-campus', 'Live online', 'Hybrid'],
    certification: 'AWS Certified Cloud Practitioner (CLF-C02)',
    includesVoucher: true,
    outcomes: [
      'Explain cloud concepts, value and economics',
      'Identify core AWS services across compute, storage, database and networking',
      'Describe AWS security, compliance and the shared responsibility model',
      'Pass the AWS Cloud Practitioner certification exam',
    ],
    syllabus: [
      { title: 'Cloud Concepts', topics: ['What is cloud computing', 'Deployment models', 'Cloud economics and TCO'] },
      { title: 'Core AWS Services', topics: ['EC2, S3, RDS and Lambda', 'VPC and networking basics', 'Global infrastructure'] },
      { title: 'Security & Compliance', topics: ['Shared responsibility model', 'IAM fundamentals', 'Compliance programs'] },
      { title: 'Billing, Pricing & Exam Prep', topics: ['Pricing models and calculators', 'Support plans', 'Practice exams'] },
    ],
    featured: true,
  },
  {
    slug: 'aws-solutions-architect',
    domain: 'AWS',
    name: 'AWS Solutions Architect',
    tagline: 'Design resilient, cost-optimized cloud architectures',
    overview:
      'An intermediate-to-advanced program on designing distributed systems on AWS. Students architect highly available, fault-tolerant and cost-optimized solutions and prepare for the AWS Certified Solutions Architect – Associate exam.',
    audience: ['Final-year students targeting cloud engineer roles', 'Students who completed cloud fundamentals', 'Institutional advanced batches'],
    prerequisites: ['AWS Cloud Practitioner level knowledge', 'Basic networking concepts', 'Familiarity with Linux is helpful'],
    duration: '8 weeks',
    hours: '72 hours',
    mode: ['On-campus', 'Live online', 'Hybrid'],
    certification: 'AWS Certified Solutions Architect – Associate (SAA-C03)',
    includesVoucher: true,
    outcomes: [
      'Design highly available and fault-tolerant architectures',
      'Select appropriate compute, storage and database services per workload',
      'Apply the AWS Well-Architected Framework to real scenarios',
      'Pass the Solutions Architect Associate certification exam',
    ],
    syllabus: [
      { title: 'Design Resilient Architectures', topics: ['Multi-AZ and multi-region design', 'ELB, Auto Scaling and Route 53', 'Backup and disaster recovery'] },
      { title: 'High-Performing Architectures', topics: ['Compute and storage selection', 'Caching with CloudFront and ElastiCache', 'Database scaling patterns'] },
      { title: 'Secure Architectures', topics: ['IAM deep dive', 'KMS and encryption', 'VPC security design'] },
      { title: 'Cost Optimization & Exam Prep', topics: ['Cost-optimized storage and compute', 'Well-Architected review practice', 'Scenario-based mock exams'] },
    ],
  },

  // ------------------------------------------------------- Salesforce -----
  {
    slug: 'salesforce-platform-developer',
    domain: 'Salesforce',
    name: 'Salesforce Platform Developer',
    tagline: 'Build applications on the world’s #1 CRM platform',
    overview:
      'A hands-on development program covering Apex, Lightning Web Components, SOQL and platform integration. Students build real applications on the Salesforce platform and prepare for the Platform Developer I certification.',
    audience: ['B.Tech / MCA students targeting Salesforce developer roles', 'Programmers entering the Salesforce ecosystem', 'Institutional certification batches'],
    prerequisites: ['Object-oriented programming basics', 'Understanding of web technologies (HTML, JS)', 'No prior Salesforce experience required'],
    duration: '8 weeks',
    hours: '80 hours',
    mode: ['On-campus', 'Live online', 'Hybrid'],
    certification: 'Salesforce Certified Platform Developer I',
    includesVoucher: true,
    outcomes: [
      'Write Apex classes, triggers and asynchronous processes',
      'Build Lightning Web Components for modern UIs',
      'Query and manipulate data with SOQL and SOSL',
      'Pass the Platform Developer I certification exam',
    ],
    syllabus: [
      { title: 'Platform Fundamentals', topics: ['Salesforce data model', 'Declarative automation with Flow', 'Security and sharing model'] },
      { title: 'Apex Programming', topics: ['Apex classes and triggers', 'SOQL and SOSL', 'Asynchronous Apex and batch jobs'] },
      { title: 'Lightning Web Components', topics: ['LWC lifecycle and composition', 'Wire services and events', 'Lightning App Builder'] },
      { title: 'Testing & Deployment', topics: ['Apex unit testing', 'Change sets and deployment', 'Certification mock exams'] },
    ],
    featured: true,
  },
  {
    slug: 'salesforce-administrator',
    domain: 'Salesforce',
    name: 'Salesforce Administration',
    tagline: 'Configure and manage Salesforce orgs',
    overview:
      'A functional program covering Salesforce configuration, user management, automation and reporting. Prepares students for the Salesforce Certified Administrator exam without requiring a programming background.',
    audience: ['Students from any branch targeting CRM admin roles', 'Non-programmers entering the Salesforce ecosystem', 'Institutional certification batches'],
    prerequisites: ['Basic computer and spreadsheet skills', 'No programming knowledge required'],
    duration: '6 weeks',
    hours: '60 hours',
    mode: ['On-campus', 'Live online', 'Hybrid'],
    certification: 'Salesforce Certified Administrator',
    includesVoucher: true,
    outcomes: [
      'Configure objects, fields, page layouts and record types',
      'Automate business processes with Flow',
      'Build reports and dashboards for business users',
      'Pass the Salesforce Administrator certification exam',
    ],
    syllabus: [
      { title: 'Org Setup & Data Model', topics: ['Company and user setup', 'Objects, fields and relationships', 'Page layouts and record types'] },
      { title: 'Security & Access', topics: ['Profiles and permission sets', 'Roles and sharing rules', 'Login and session security'] },
      { title: 'Automation with Flow', topics: ['Record-triggered flows', 'Approval processes', 'Validation rules'] },
      { title: 'Analytics & Exam Prep', topics: ['Reports and report types', 'Dashboards', 'Certification mock exams'] },
    ],
  },

  // ------------------------------------------------------- ServiceNow -----
  {
    slug: 'servicenow-csa',
    domain: 'ServiceNow',
    name: 'ServiceNow CSA',
    tagline: 'System administration on the Now Platform',
    overview:
      'A foundational program on ServiceNow system administration covering instance configuration, ITSM workflows, tables and UI policies, preparing students for the Certified System Administrator exam.',
    audience: ['Students targeting ServiceNow admin roles', 'IT and CSE students in institutional batches', 'Support engineers moving to the Now Platform'],
    prerequisites: ['Basic IT concepts', 'No prior ServiceNow experience required'],
    duration: '6 weeks',
    hours: '60 hours',
    mode: ['On-campus', 'Live online', 'Hybrid'],
    certification: 'ServiceNow Certified System Administrator (CSA)',
    includesVoucher: true,
    outcomes: [
      'Configure and administer a ServiceNow instance',
      'Manage users, groups, roles and access controls',
      'Work with tables, forms, lists, UI policies and client scripts',
      'Pass the CSA certification exam',
    ],
    syllabus: [
      { title: 'Platform & ITSM Overview', topics: ['Now Platform architecture', 'Incident, problem and change management', 'Service catalog basics'] },
      { title: 'Data & UI Configuration', topics: ['Tables, forms and lists', 'UI policies and UI actions', 'Client scripts'] },
      { title: 'Access & Automation', topics: ['Users, groups and roles', 'ACLs', 'Notifications and workflows'] },
      { title: 'Reporting & Exam Prep', topics: ['Reports and dashboards', 'Update sets', 'CSA mock exams'] },
    ],
    featured: true,
  },
  {
    slug: 'servicenow-cad',
    domain: 'ServiceNow',
    name: 'ServiceNow CAD',
    tagline: 'Application development on the Now Platform',
    overview:
      'A developer program on building scoped applications on ServiceNow, covering scripting, data modeling, integrations and application security, preparing students for the Certified Application Developer exam.',
    audience: ['Students with programming basics targeting developer roles', 'CSA holders advancing to development', 'Institutional advanced batches'],
    prerequisites: ['JavaScript fundamentals', 'ServiceNow CSA level knowledge is helpful'],
    duration: '8 weeks',
    hours: '70 hours',
    mode: ['On-campus', 'Live online'],
    certification: 'ServiceNow Certified Application Developer (CAD)',
    includesVoucher: false,
    outcomes: [
      'Design and build scoped applications',
      'Write server-side and client-side scripts',
      'Integrate applications using REST APIs',
      'Prepare for the CAD certification exam',
    ],
    syllabus: [
      { title: 'Application Design', topics: ['Scoped applications', 'Data model and tables', 'Application security'] },
      { title: 'Scripting', topics: ['Business rules and script includes', 'Glide API', 'Client-side scripting'] },
      { title: 'Integration & Deployment', topics: ['REST integrations', 'Flow Designer', 'Source control and deployment'] },
    ],
  },
  {
    slug: 'servicenow-administration',
    domain: 'ServiceNow',
    name: 'ServiceNow Administration & Development',
    tagline: 'Combined admin and developer track',
    overview:
      'A combined track covering both ServiceNow administration and application development, designed for colleges that want a single comprehensive ServiceNow program for their students.',
    audience: ['Institutional batches seeking a complete ServiceNow track', 'Final-year students targeting platform roles'],
    prerequisites: ['Basic IT and programming concepts'],
    duration: '10 weeks',
    hours: '100 hours',
    mode: ['On-campus', 'Hybrid'],
    certification: 'ServiceNow CSA and CAD exam preparation',
    includesVoucher: false,
    outcomes: [
      'Administer and configure ServiceNow instances',
      'Build scoped applications end-to-end',
      'Prepare for both CSA and CAD certifications',
    ],
    syllabus: [
      { title: 'Administration Track', topics: ['Instance configuration', 'ITSM processes', 'Access controls and automation'] },
      { title: 'Development Track', topics: ['Scoped app development', 'Server and client scripting', 'Integrations'] },
      { title: 'Capstone & Exam Prep', topics: ['End-to-end capstone project', 'CSA and CAD mock exams'] },
    ],
  },

  // ------------------------------------------------------------- CRT ------
  {
    slug: 'campus-recruitment-training',
    domain: 'CRT',
    name: 'Campus Recruitment Training',
    tagline: 'Complete placement preparation for campus drives',
    overview:
      'A comprehensive placement-readiness program combining quantitative aptitude, logical reasoning, verbal ability, competitive programming and in-demand full-stack skills (React, Java/Spring Boot, Node.js) to maximize campus placement outcomes.',
    audience: ['Pre-final and final year students preparing for placements', 'College placement cells (TPOs) for batch-wide training', 'Students targeting product and service companies'],
    prerequisites: ['Basic programming exposure is helpful', 'No other prerequisites'],
    duration: '12 weeks',
    hours: '120 hours',
    mode: ['On-campus', 'Hybrid'],
    certification: 'Program completion certificate with assessment scores',
    includesVoucher: false,
    outcomes: [
      'Solve aptitude and reasoning problems within placement time limits',
      'Write optimized code for online assessment rounds',
      'Build full-stack projects with React, Spring Boot and Node.js',
      'Perform confidently in technical and HR interviews',
    ],
    syllabus: [
      { title: 'Aptitude & Reasoning', topics: ['Quantitative aptitude', 'Logical and verbal reasoning', 'Company-specific test patterns'] },
      { title: 'Competitive Programming', topics: ['Data structures and algorithms', 'Problem-solving practice', 'Mock coding assessments'] },
      { title: 'Full-Stack Development', topics: ['React.js fundamentals', 'Java with Spring Boot', 'Node.js and REST APIs'] },
      { title: 'Interview Readiness', topics: ['Resume building', 'Group discussions', 'Mock technical and HR interviews'] },
    ],
    featured: true,
  },
];

export const getProgram = (slug: string) => programs.find((p) => p.slug === slug);

// --------------------------------------------------------------- Partners ---

export const partnerColleges = [
  { name: 'KLH', fullName: 'KL University, Hyderabad', highlight: 'Salesforce & AWS certification batches', logo: '/images/partners/klh.png' },
  { name: 'IARE', fullName: 'Institute of Aeronautical Engineering', highlight: 'SAP ABAP institutional training', logo: '/images/partners/iare-small.png' },
  { name: 'CMR Group', fullName: 'CMR Engineering College', highlight: 'Campus recruitment training', logo: '/images/partners/cmr-dark.png' },
  { name: 'Geethanjali', fullName: 'Geethanjali College of Engineering & Technology', highlight: 'ServiceNow CSA program', logo: '/images/partners/geethanjali-full.png' },
  { name: 'BVRIT', fullName: 'B.V. Raju Institute of Technology', highlight: 'AWS Cloud Practitioner batches', logo: '/images/partners/bvrit.webp' },
  { name: 'KITS', fullName: 'Kakatiya Institute of Technology & Science', highlight: 'CRT and placement preparation', logo: '/images/partners/kits.jpg' },
  { name: 'KLU', fullName: 'Koneru Lakshmaiah University', highlight: 'Certification pathway programs', logo: '/images/partners/klu.png' },
  { name: 'Vignan', fullName: "Vignan's Foundation for Science, Technology & Research", highlight: 'Technology training partnership', logo: '/images/partners/vignan.svg' },
  { name: 'RVR & JC', fullName: 'RVR & JC College of Engineering', highlight: 'Institutional training MOU', logo: '/images/partners/rvrjc-crest.png' },
];

// ----------------------------------------------------------- Testimonials ---

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  org: string;
}

export const testimonials: Testimonial[] = [
  {
    quote: 'The Salesforce program delivered on our campus was structured, disciplined and outcome-driven. 147 of our 150 students walked away with a global certification.',
    name: 'Dr. Placement Officer',
    role: 'Training & Placement Officer',
    org: 'Partner Engineering College',
  },
  {
    quote: 'NextGen Scholars understands how colleges work. Their trainers coordinated with our HODs, matched our academic calendar and delivered within the semester.',
    name: 'Head of Department',
    role: 'HOD, Computer Science',
    org: 'Partner College, Hyderabad',
  },
  {
    quote: 'I went from never opening the AWS console to clearing my Cloud Practitioner exam in six weeks. The mock exams made all the difference.',
    name: 'Final Year Student',
    role: 'AWS Certified Cloud Practitioner',
    org: 'B.Tech, CSE',
  },
  {
    quote: 'Their CRT program runs like a placement season rehearsal. Our students cleared online assessments they used to fail consistently.',
    name: 'Professor & TPO',
    role: 'Placement Cell',
    org: 'Partner College, Telangana',
  },
  {
    quote: 'The SAP ABAP trainers brought real project experience into the classroom. Every lab felt like actual client work, not textbook exercises.',
    name: 'Third Year Student',
    role: 'SAP ABAP on HANA Batch',
    org: 'B.Tech, IT',
  },
  {
    quote: 'A reliable institutional partner. Proposals are clear, pricing is transparent and reporting after every batch is thorough.',
    name: 'Dean',
    role: 'Academics',
    org: 'Partner College Group',
  },
];

// -------------------------------------------------------- Success stories ---

export interface SuccessStory {
  slug: string;
  category: string;
  title: string;
  description: string;
  stat: string;
  statLabel: string;
  featured?: boolean;
}

export const successStories: SuccessStory[] = [
  {
    slug: 'salesforce-147-of-150',
    category: 'CERTIFICATION SUCCESS',
    title: '147 of 150 students certified in a single Salesforce Platform Developer batch',
    description:
      'A full-semester Salesforce Platform Developer program delivered on campus, combining trainer-led sessions, daily hands-on labs and a structured mock-exam cycle. 147 of the 150 enrolled students earned the global certification — a 98% success rate for the batch.',
    stat: '98%',
    statLabel: 'batch certification rate',
    featured: true,
  },
  {
    slug: 'aws-first-cloud-certs',
    category: 'CLOUD',
    title: 'First-ever global certifications for 120 second-year students through AWS Cloud Practitioner',
    stat: '120+',
    statLabel: 'students certified',
    description: 'An early-intervention batch that gave second-year students their first global certification.',
  },
  {
    slug: 'crt-assessment-clearance',
    category: 'PLACEMENTS',
    title: 'CRT batch triples online-assessment clearance rate ahead of placement season',
    stat: '3x',
    statLabel: 'OA clearance improvement',
    description: 'A 12-week campus recruitment training program run in sync with the academic calendar.',
  },
  {
    slug: 'sap-abap-cohort',
    category: 'SAP',
    title: 'SAP ABAP on HANA cohort completes capstone projects on a live S/4HANA landscape',
    stat: '40',
    statLabel: 'capstone projects shipped',
    description: 'Students built and transported real ABAP developments, reviewed like client work.',
  },
  {
    slug: 'servicenow-csa-batch',
    category: 'SERVICENOW',
    title: 'ServiceNow CSA batch achieves 92% first-attempt pass rate',
    stat: '92%',
    statLabel: 'first-attempt pass rate',
    description: 'Structured admin labs and weekly practice exams drove a strong first-attempt result.',
  },
];
