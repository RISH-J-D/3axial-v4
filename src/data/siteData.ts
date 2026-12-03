import type { SampleDrawing, TeamMember, JobOpening } from '../types';

export const SAMPLE_DRAWINGS: SampleDrawing[] = [
  {
    id: 'sd-1',
    title: 'Shop Drawing Detail 01',
    category: 'shop',
    categoryLabel: 'Shop Drawings',
    image: 'https://www.3axialsteeldetail.com/wp-content/uploads/2025/08/Shop-Drawings-1-400x284.jpg'
  },
  {
    id: 'sd-2',
    title: 'Shop Drawing Detail 02',
    category: 'shop',
    categoryLabel: 'Shop Drawings',
    image: 'https://www.3axialsteeldetail.com/wp-content/uploads/2025/08/Shop-Drawings-2-400x284.jpg'
  },
  {
    id: 'sd-3',
    title: 'Shop Drawing Detail 03',
    category: 'shop',
    categoryLabel: 'Shop Drawings',
    image: 'https://www.3axialsteeldetail.com/wp-content/uploads/2025/08/Shop-Drawings-3-400x284.jpg'
  },
  {
    id: 'sd-4',
    title: 'Shop Drawing Detail 04',
    category: 'shop',
    categoryLabel: 'Shop Drawings',
    image: 'https://www.3axialsteeldetail.com/wp-content/uploads/2025/08/Shop-Drawings-4-400x284.jpg'
  },
  {
    id: 'sd-5',
    title: 'AB Plan & Embed Plan 01',
    category: 'ab',
    categoryLabel: 'AB & Embed Plans',
    image: 'https://www.3axialsteeldetail.com/wp-content/uploads/2025/08/AB-Plan-And-Embed-Plan-Drawings-1-400x284.jpg'
  },
  {
    id: 'sd-6',
    title: 'AB Plan & Embed Plan 02',
    category: 'ab',
    categoryLabel: 'AB & Embed Plans',
    image: 'https://www.3axialsteeldetail.com/wp-content/uploads/2025/08/AB-Plan-And-Embed-Plan-Drawings-2-400x284.jpg'
  },
  {
    id: 'sd-7',
    title: 'Structural Framing Plan 01',
    category: 'structural',
    categoryLabel: 'Structural Steel',
    image: 'https://www.3axialsteeldetail.com/wp-content/uploads/2025/08/Structural-steel-Drawings-1-400x284.jpg'
  },
  {
    id: 'sd-8',
    title: 'Structural Framing Plan 02',
    category: 'structural',
    categoryLabel: 'Structural Steel',
    image: 'https://www.3axialsteeldetail.com/wp-content/uploads/2025/08/Structural-steel-Drawings-2-400x284.jpg'
  },
  {
    id: 'sd-9',
    title: 'Misc Steel Stair Elevation',
    category: 'misc',
    categoryLabel: 'Miscellaneous Steel',
    image: 'https://www.3axialsteeldetail.com/wp-content/uploads/2025/08/Miscellaneous-Steel-Drawings-1-400x284.jpg'
  },
  {
    id: 'sd-10',
    title: 'Misc Steel Handrail Detail',
    category: 'misc',
    categoryLabel: 'Miscellaneous Steel',
    image: 'https://www.3axialsteeldetail.com/wp-content/uploads/2025/08/Miscellaneous-Steel-Drawings-2-400x284.jpg'
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tm-1',
    name: 'Jagatheesh R',
    role: 'President / Owner',
    image: 'https://www.3axialsteeldetail.com/wp-content/uploads/2025/07/6.jpg'
  },
  {
    id: 'tm-2',
    name: 'Jamuna Kumar',
    role: 'Director',
    image: 'https://www.3axialsteeldetail.com/wp-content/uploads/2025/07/Untitled-design-2-4.jpg'
  },
  {
    id: 'tm-3',
    name: 'Manoj Kumar',
    role: 'Vice President',
    image: 'https://www.3axialsteeldetail.com/wp-content/uploads/2025/07/5-1.jpg'
  },
  {
    id: 'tm-4',
    name: 'Anand Kailash',
    role: 'Sr. Project Manager',
    image: 'https://www.3axialsteeldetail.com/wp-content/uploads/2025/07/4-2.jpg'
  },
  {
    id: 'tm-5',
    name: 'Sathish Subramanian',
    role: 'Project Manager',
    image: 'https://www.3axialsteeldetail.com/wp-content/uploads/2025/07/1-3.jpg'
  },
  {
    id: 'tm-6',
    name: 'Antony Arokiam Ulaganathan',
    role: 'Project Manager',
    image: 'https://www.3axialsteeldetail.com/wp-content/uploads/2025/07/2-3.jpg'
  },
  {
    id: 'tm-7',
    name: 'Selva Perumal',
    role: 'Head - Execution & Deliveries',
    image: 'https://www.3axialsteeldetail.com/wp-content/uploads/2025/07/3.jpg'
  }
];

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'job-1',
    title: 'Business Development Manager – BDM',
    department: 'Sales & Market Growth',
    location: 'Bangalore (HQ) / Remote',
    description: 'We’re seeking a Business Development Manager to drive growth by building client relationships and expanding our presence in global steel detailing markets. Strong communication, market insight, and experience in B2B sales within AISC or construction industry are essential.',
    requirements: [
      '5+ years in B2B construction / steel sales',
      'Knowledge of AISC / CISC steel detailing markets',
      'Track record in international client acquisition',
      'Strong negotiation & proposal writing skills'
    ]
  },
  {
    id: 'job-2',
    title: 'Connection Design Engineer',
    department: 'Structural Engineering',
    location: 'Bangalore (HQ) / Coimbatore Branch',
    description: 'We’re seeking a Connection Design Engineer to develop safe, efficient, and code-compliant steel connections for diverse structural projects. Strong understanding of AISC 360/341 standards and proficiency in RAM, STAAD.Pro, or IDEA StatiCa preferred.',
    requirements: [
      'B.Tech / M.Tech in Civil / Structural Engineering',
      'Proficiency in IDEA StatiCa & RAM Connection',
      'In-depth knowledge of AISC & CISC codes',
      'PE Stamping experience is a major plus'
    ]
  },
  {
    id: 'job-3',
    title: 'Research & Development (R & D) Specialist',
    department: 'Tekla Automation & BIM',
    location: 'Bangalore (HQ)',
    description: 'We are building an R&D team dedicated to innovation in steel detailing technology. Ideal candidates will create Tekla C# Open API plugins, custom components, and automated BIM workflows.',
    requirements: [
      'Experience in Tekla Open API development (C# / .NET)',
      'Background in BIM workflow optimization',
      'Strong algorithmic problem solving',
      'Passion for automation in structural drafting'
    ]
  },
  {
    id: 'job-4',
    title: 'Tekla Administrator',
    department: 'Systems & CAD Operations',
    location: 'Bangalore (HQ) / Coimbatore Branch',
    description: 'We are seeking skilled Tekla Admin professionals to support and stream our steel detailing operations. Manages Tekla Structures licenses, environment settings, firm folders, and project setups.',
    requirements: [
      'Advanced Tekla Structures administration',
      'Custom environment & template configuration',
      'License server setup & team troubleshooting',
      'Quality assurance setup for shop drawings'
    ]
  }
];
