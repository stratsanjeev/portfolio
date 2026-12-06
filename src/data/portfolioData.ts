export interface ServiceItem {
  index: string;
  title: string;
  summary: string;
  items: string[];
  ctaLabel?: string;
  ctaHref?: string;
}

export interface ProjectItem {
  id: 'dentalcare' | 'aileadflow';
  index: string;
  titlePrefix: string;
  titleItalic: string;
  subtitle: string;
  description: string;
  highlights: string[];
  stack: string[];
  architectureNote: string;
}

export const PERSONAL_INFO = {
  fullName: 'SANJEEV GURUNG',
  shortName: 'SANJEEV',
  displayName: 'Sanjeev Gurung',
  rolePrefix: 'Full-Stack & ',
  roleItalic: 'AI Automation Developer',
  identities: [
    'Full-Stack Developer',
    'AI Automation Developer',
    'Computer Engineer',
    'Aspiring SaaS Founder',
  ],
  bio: 'I am Sanjeev Gurung, a Computer Engineer passionate about building modern web applications, intelligent AI-powered solutions, and creative digital experiences. I specialize in combining software engineering, full-stack development, and AI automation to build practical, scalable, and innovative digital products. My goal is to develop impactful software solutions and eventually build my own SaaS products.',
  availabilityText:
    'Open for full-stack web engineering, AI automation workflows, and SaaS product collaborations.',
  email: 'sanjeevgurung787@gmail.com',
  phone: '+977 976902947',
  phoneHref: 'tel:+977976902947',
  location: 'Computer Engineering · Full-Stack & AI',
};

export const STACK_ROWS: { direction: 'left' | 'right'; duration: string; items: string[] }[] = [
  {
    direction: 'left',
    duration: '48s',
    items: [
      'React',
      'TypeScript',
      'JavaScript',
      'Next.js',
      'Vite',
      'Tailwind CSS',
      'Framer Motion',
      'Three.js',
      'React Three Fiber',
    ],
  },
  {
    direction: 'right',
    duration: '56s',
    items: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'PostgreSQL',
      'REST APIs',
      'Authentication',
      'Admin Dashboards',
      'Database Design',
    ],
  },
  {
    direction: 'left',
    duration: '52s',
    items: [
      'AI Automation',
      'LLM Workflows',
      'AI Agents',
      'Lead Qualification',
      'Prompt Engineering',
      'Python',
      'API Integration',
      'Webhook Pipelines',
    ],
  },
  {
    direction: 'right',
    duration: '50s',
    items: [
      'Git',
      'GitHub',
      'Docker',
      'VS Code',
      'Postman',
      'Responsive UI',
      'WebGL Shaders',
      'SaaS Architecture',
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'FULL-STACK WEB DEVELOPMENT',
    summary:
      'End-to-end modern web applications engineered with React, TypeScript, Node.js, and scalable database architectures.',
    items: [
      'Modern Responsive Frontends',
      'Administrator Dashboards',
      'Role-Based Authentication',
      'RESTful API Architecture',
      'MongoDB & SQL Integration',
      'Clean Component Systems',
    ],
    ctaLabel: 'VIEW PROJECTS',
    ctaHref: '#project',
  },
  {
    index: '02',
    title: 'AI AUTOMATION & WORKFLOWS',
    summary:
      'Intelligent automation pipelines that connect AI reasoning with practical business and developer workflows.',
    items: [
      'AI-Powered Lead Management',
      'Automated Workflow Routing',
      'LLM API Integrations',
      'Structured Data Extraction',
      'Webhook & Event Triggers',
      'Scalable Task Orchestration',
    ],
  },
  {
    index: '03',
    title: '3D & INTERACTIVE WEB EXPERIENCES',
    summary:
      'Immersive browser-native 3D environments and spatial UI built with Three.js, React Three Fiber, and Framer Motion.',
    items: [
      'Three.js & R3F Scenes',
      'Interactive 3D Showcases',
      'Custom WebGL Shaders',
      'Scroll-Driven Motion',
      'Depth & Parallax Systems',
      'Mobile-Optimized Rendering',
    ],
  },
  {
    index: '04',
    title: 'BACKEND & DATABASE SYSTEMS',
    summary:
      'Reliable server-side foundations designed for data integrity, secure access control, and predictable performance.',
    items: [
      'MongoDB Schema Modeling',
      'Secure Auth Flows',
      'Appointment & State Logic',
      'Contact & Message Pipelines',
      'Validation & Error Handling',
      'Modular Service Layers',
    ],
  },
  {
    index: '05',
    title: 'SAAS PRODUCT ENGINEERING',
    summary:
      'Turning practical software ideas into focused, user-centric digital products built to grow from prototype to SaaS.',
    items: [
      'MVP Architecture & Scoping',
      'User-Centric UI/UX Design',
      'Iterative Feature Delivery',
      'Performance Optimization',
      'Maintainable Codebases',
      'Product-Minded Execution',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'dentalcare',
    index: '01',
    titlePrefix: 'DENTAL',
    titleItalic: 'Care',
    subtitle: 'FULL-STACK CLINIC PLATFORM',
    description:
      'A full-stack dental clinic website featuring a modern responsive frontend, administrator dashboard, appointment management, authentication, MongoDB database integration, and contact message management.',
    highlights: [
      'Modern responsive frontend for patients and visitors',
      'Secure authentication protecting administrative workflows',
      'Administrator dashboard for managing clinic operations',
      'End-to-end appointment booking and management',
      'MongoDB database integration for structured persistence',
      'Dedicated contact message management system',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Authentication', 'Responsive UI'],
    architectureNote:
      'Built as a cohesive full-stack application connecting a responsive patient-facing interface with an authenticated admin dashboard backed by MongoDB.',
  },
  {
    id: 'aileadflow',
    index: '02',
    titlePrefix: 'AI LEAD',
    titleItalic: 'Flow',
    subtitle: 'AI AUTOMATION SYSTEM',
    description:
      'An AI-powered lead management and automation project focused on streamlining lead capture, intelligent processing, and automated workflow coordination.',
    highlights: [
      'AI-powered lead management architecture',
      'Automated workflow orchestration for incoming leads',
      'Structured pipeline stages for lead handling',
      'Modular design built for scalability and integration',
    ],
    stack: ['AI Automation', 'Full-Stack Web', 'Workflow Pipelines', 'API Integration'],
    architectureNote:
      'Designed around modular automation stages that pair modern web interfaces with AI-assisted lead management workflows.',
  },
];
