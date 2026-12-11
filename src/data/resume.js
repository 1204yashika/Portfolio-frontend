export const personal = {
  name: 'Yashika Agrawal',
  title: 'Software Developer',
  email: 'yashikaagr12@gmail.com',
  phone: '+91-8938932161',
  linkedin: 'https://linkedin.com/in/yashika-agrawal',
  github: 'https://github.com/1204yashika',
  summary:
    'Software Developer with 3 years of experience owning features end to end — from understanding the problem and designing the solution to building, testing, releasing, and improving it. Strong in system design, clean architecture, problem solving, and debugging; picks the right tool for each problem and learns new languages and frameworks fast. Built a healthcare platform serving 200+ users across 5 hospitals, including LLM-powered AI agents with tool calling, guardrails, and AI voice calls, designed with HIPAA compliance in mind. Cut page load time by 40% and delivery time by 30% with AI-assisted development.',
};

export const skills = [
  {
    category: 'Core Engineering',
    items: ['System Design', 'Data Structures & Algorithms', 'Object-Oriented Programming', 'Layered & Event-Driven Architecture', 'REST API Design', 'Data Modeling', 'Debugging', 'Code Reviews'],
  },
  {
    category: 'Languages',
    items: ['JavaScript (ES6+)', 'TypeScript', 'Python (basic)', 'HTML5', 'CSS3'],
  },
  {
    category: 'Frontend',
    items: ['React.js', 'Next.js (SSR/SSG/ISR)', 'Redux Toolkit + RTK Query', 'Zustand', 'Tailwind CSS', 'Chakra UI', 'Storybook', 'Accessibility (a11y)'],
  },
  {
    category: 'Backend & Real-Time',
    items: ['Node.js', 'Express.js', 'JWT & Refresh Tokens', 'RBAC', 'WebSockets (Socket.io)', 'BullMQ Queues', 'Cron Jobs', 'Rate Limiting'],
  },
  {
    category: 'AI & LLMs',
    items: ['AI Agents (Tool / Function Calling, Guardrails, Knowledge Base)', 'OpenAI GPT', 'Retell AI (Voice)', 'Prompt Engineering', 'Gmail / Drive / Zoom APIs'],
  },
  {
    category: 'Data & Cloud',
    items: ['MongoDB (Aggregation Pipelines)', 'Redis (Upstash)', 'Caching', 'AWS S3', 'Vercel', 'Railway'],
  },
  {
    category: 'Testing & DevOps',
    items: ['Unit & Integration Testing', 'Jest', 'React Testing Library', 'Vitest', 'Playwright (E2E)', 'MSW', 'Git', 'GitHub Actions (CI/CD)', 'Postman'],
  },
  {
    category: 'Ways of Working',
    items: ['Agile/Scrum', 'HIPAA-Aware Development', 'AI-Assisted Development (Claude Code, GitHub Copilot)'],
  },
];

export const experience = [
  {
    role: 'Associate Software Developer',
    company: 'Unthinkable Solutions',
    location: 'India',
    period: 'Jan 2024 – Present',
    bullets: [
      'Owned features end to end — requirements, design, UI, APIs, database, testing, and release — for a healthcare platform serving 200+ users across 5 hospitals, working with Product and Design in Agile/Scrum sprints.',
      'Designed and built the platform’s AI agent (OpenAI GPT) from scratch — a chat agent with Gmail, Google Drive, and Zoom tools and AI voice calls to patients — keeping HIPAA compliance in mind.',
      'Designed and built secure JWT + RBAC access for admins, doctors, and staff, REST APIs, WebSocket real-time updates, and MongoDB aggregation pipelines for automated Excel reports.',
      'Found and fixed performance bottlenecks, cutting page load time by 40%; built a reusable UI Design System with Storybook and unit tests (Jest/RTL).',
      'Used Claude Code and GitHub Copilot for AI-assisted development, reducing delivery time by 30%; shipped changes through CI/CD pipelines with GitHub Actions.',
    ],
  },
];

export const projects = [
  {
    title: 'Healthcare Management System',
    type: 'Company Project',
    description: 'Product Development & AI Integration',
    liveUrl: null,
    bullets: [
      'Built a healthcare platform for 200+ users across 5 hospitals with patient dashboards, appointment scheduling, RBAC, real-time WebSocket updates, and cron-based report automation.',
      'Built an in-app AI agent as a reusable class with a pluggable knowledge base, tools (function calling), and guardrails; tools connect to Gmail, Google Drive, and Zoom, built with HIPAA compliance in mind.',
      'Added AI voice calls: an admin asks the chat agent to call a patient, and Retell AI places the call.',
    ],
    tags: ['React.js', 'Node.js', 'MongoDB', 'OpenAI GPT', 'AI Agents', 'Retell AI', 'WebSockets', 'RBAC'],
  },
  {
    title: 'NotifyFlow',
    type: 'Full Stack',
    description: 'Backend System Design: Queues, Caching & Real-Time',
    liveUrl: 'https://notify-flow-pi.vercel.app',
    githubUrl: 'https://github.com/1204yashika/NotifyFlow',
    bullets: [
      'Designed a layered Route → Controller → Service → Repository backend in Node.js + TypeScript with JWT refresh tokens, RBAC, cursor-based pagination, Redis caching, rate limiting, BullMQ email queues, and S3 presigned uploads.',
      'Added a React + RTK Query Kanban board with optimistic UI and live WebSocket updates; covered it with unit, integration, and E2E tests (Vitest, MSW, Playwright) and shipped via GitHub Actions.',
    ],
    tags: ['Node.js', 'TypeScript', 'React.js', 'RTK Query', 'Redis', 'BullMQ', 'Socket.io', 'Playwright'],
  },
  {
    title: 'NextCart',
    type: 'Frontend',
    description: 'Web Performance & Rendering Strategy',
    liveUrl: 'https://next-cart-delta.vercel.app/',
    githubUrl: 'https://github.com/1204yashika/nextCart',
    bullets: [
      'Built a Next.js 16 storefront choosing the right rendering per page (ISR/SSR/CSR), with typed Route Handlers (BFF), all four Next.js caching layers, tag-based revalidation, and Zustand cart state.',
    ],
    tags: ['Next.js 16', 'TypeScript', 'App Router', 'ISR/SSR/CSR', 'Zustand', 'Tailwind CSS'],
  },
  {
    title: 'Netflix-GPT',
    type: 'Personal Project',
    description: 'AI-Powered Movie Search Application',
    liveUrl: null,
    githubUrl: 'https://github.com/1204yashika/netflix-gpt',
    bullets: [
      'Built a full-stack app with GPT-powered movie search, user authentication, and personalized recommendations; integrated the OpenAI API on the backend with rate limiting and error handling.',
      'Used Redux Toolkit for global state and prompt engineering with structured feedback loops to improve output relevance.',
    ],
    tags: ['React.js', 'Redux Toolkit', 'OpenAI API', 'Prompt Engineering', 'Firebase'],
  },
  {
    title: 'Social Media Learning App',
    type: 'Personal Project',
    description: 'React Component Library & REST APIs',
    liveUrl: null,
    bullets: [
      'Built a full-stack social platform with JWT-based authentication, post creation, likes, follows, and a dynamic news feed powered by REST APIs.',
      'Designed a fully reusable React component library (cards, modals, forms) using Chakra UI and Tailwind CSS with design tokens and theming for a consistent, accessible (a11y / WCAG) UI.',
    ],
    tags: ['React.js', 'Chakra UI', 'Tailwind CSS', 'JWT', 'REST APIs', 'Node.js'],
  },
];

export const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'GLA University',
    location: 'Mathura',
    period: '2022 – 2024',
    gpa: '8.2 / 10',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Rajiv Academy',
    location: 'Mathura',
    period: '2019 – 2022',
    gpa: '7.5 / 10',
  },
  {
    degree: 'Senior Secondary (12th)',
    institution: 'Kanha Makhan Public School',
    location: 'Mathura',
    period: '2019',
    gpa: null,
  },
];
