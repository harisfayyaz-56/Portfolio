export const me = {
  name: 'Haris Fayyaz',
  email: 'mhf.haris56@gmail.com',
  phone: '+92 333-0565255',
  github: 'https://github.com/harisfayyaz-56',
  linkedin: 'https://linkedin.com/in/haris-fayyaz-6090262a',
  summary:
    'Computer Science senior at FAST-NUCES Lahore. I build full-stack web apps and AI-powered recommendation systems, and I take them from idea all the way to deployment.',
  about: [
    "Hello! I'm Haris Fayyaz, a BS Computer Science senior at FAST-NUCES Lahore, graduating in 2027.",
    'I focus on full-stack web engineering, AI/RAG pipelines, and secure distributed systems—building everything from real-time WebSocket marketplaces and recommendation engines to Ed25519-authenticated edge brokers.',
    'I enjoy taking ideas from zero to production: designing normalized schemas, containerizing services with Docker, and shipping clean, responsive interfaces.',
  ],
  stats: [
    { value: 'FAST-NUCES', label: 'BS CS Senior (2027)' },
    { value: '6+', label: 'Shipped Projects' },
    { value: '2', label: 'Industry Internships' },
  ],
}

export const projects = [
  {
    title: 'LiviSync',
    year: '2026',
    kind: 'Roommate matching & hostel directory',
    desc: 'Role-based accommodation platform with preference-driven roommate matching and dynamic property listings. Real-time messaging via Supabase, plus admin tools for listing verification, user reports and access control.',
    stack: ['React', 'TypeScript', 'FastAPI', 'Supabase'],
    repo: 'https://github.com/harisfayyaz-56/LiviSync',
    link: { label: 'livisync.me', href: 'https://livisync.me' },
  },
  {
    title: 'CineSense',
    year: '2026',
    kind: 'Hybrid movie recommendation platform',
    desc: 'Full-stack movie platform with auth, search, ratings and a watchlist, backed by MovieLens in Firestore. A hybrid content-based + collaborative filtering engine is served through a Flask microservice.',
    stack: ['React', 'Firebase', 'Python', 'Flask'],
    repo: 'https://github.com/harisfayyaz-56/CineSense',
  },
  {
    title: 'CryptQuery',
    year: '2026',
    kind: 'RAG assistant for Information Security (IS)',
    desc: 'Retrieval-augmented Q&A assistant for my Information Security (IS / CS3002) course. Answers strictly from 21 lecture decks (562 chunks) with slide-image citations, rewrites follow-up questions using chat history, and refuses out-of-syllabus questions through a similarity-threshold guardrail calibrated on an evaluation set.',
    stack: ['Python', 'Sentence-Transformers', 'FAISS', 'Groq', 'Gemini', 'Streamlit', 'PyMuPDF'],
    repo: 'https://github.com/harisfayyaz-56/CryptQuery',
  },
  {
    title: 'CognitiveKinetic',
    year: '2026',
    kind: 'Agentic context-to-action platform',
    desc: 'LLM-driven pipeline that turns unstructured feeds into actionable operational metrics. AI agents handle contextual reasoning and workflow automation, with real-time simulation and execution trace logging. Regional Finalist, Google AI Seekho Hackathon.',
    stack: ['React Native', 'Firebase', 'Genkit', 'Grok'],
    repo: 'https://github.com/harisfayyaz-56/CognitiveKinetic',
  },
  {
    title: 'Muallim V1',
    year: '2026',
    kind: 'Micro-learning marketplace',
    desc: 'UAE-focused marketplace connecting students with teachers for personalized sessions. Features real-time WebSocket chat, Google OAuth, timezone-aware slot booking, online payments, and admin-gated teacher onboarding.',
    stack: ['TypeScript', 'Django REST', 'Channels', 'Redis', 'PostgreSQL', 'Docker'],
    repo: 'https://github.com/harisfayyaz-56/Muallim-V1',
  },
  {
    title: 'FogTrust',
    year: '2026',
    kind: 'Secure edge-to-cloud task broker',
    desc: 'Broker for a simulated fog-computing network. Edge nodes enroll with one-time tokens and prove identity with Ed25519 signatures; the broker verifies signed heartbeats, scores node trust, and assigns tasks only to trusted nodes. Includes a React dashboard and adversarial test runs.',
    stack: ['Django REST', 'Ed25519', 'Argon2', 'React', 'SQLite', 'pytest'],
    repo: 'https://github.com/harisfayyaz-56/FogTrust',
  },
]

export const experience = [
  {
    role: 'Web Developer Intern',
    org: 'Bookme',
    when: 'Jul — Aug 2026',
    points: [
      'Built the frontend of the Restaurant Table Booking System in Nuxt (Vue.js): authentication, branch and user management, invitations, role-based access control.',
      'Implemented permission-based routing so admins can create roles and control access to features.',
      'Integrated and validated backend APIs and shipped responsive interfaces with the dev team.',
    ],
  },
  {
    role: 'Software Engineer Intern',
    org: 'Dreamcast Interactive',
    when: 'Jun — Aug 2026',
    points: [
      'Solo full-stack developer on Muallim V1, a UAE-focused micro-learning marketplace for students and teachers: designed, built and deployed.',
      'Real-time WebSocket chat (Django Channels, Redis), Google OAuth, timezone-aware slot booking, admin-gated teacher onboarding.',
      'DRF + PostgreSQL backend, containerised with Docker Compose across three services, deployed on AWS EC2.',
    ],
  },
]

export const skills = {
  Languages: ['C', 'C++', 'C#', 'JavaScript', 'Python', 'SQL', 'Assembly', 'HTML/CSS'],
  Frameworks: ['Django', 'DRF', 'React', 'React Native', 'Vue', 'Nuxt', 'Node.js', 'Flask', 'Streamlit'],
  Data: ['PostgreSQL', 'MS SQL Server', 'SQLite', 'Firebase / Firestore', 'FAISS'],
  'AI / ML': ['RAG', 'Sentence-Transformers', 'Content-Based Filtering', 'Collaborative Filtering', 'Hybrid Recommenders', 'Agentic Workflows', 'Genkit', 'Groq API', 'Gemini API'],
  Security: ['Ed25519 signatures', 'Argon2', 'Encrypted results', 'Hash-chained audit logs', 'Role-based access control'],
  Tools: ['Git', 'Docker', 'Linux', 'REST APIs', 'Postman', 'AWS EC2', 'pytest', 'PyMuPDF'],
}

export const honours = [
  { t: 'Regional Finalist', d: 'AI Seekho 2026, Google Antigravity National Hackathon. Top regional teams out of hundreds of participants.' },
  { t: 'Gold Medalist', d: 'APSACS Matriculation 2020. Outstanding result across Army Public Schools.' },
]
