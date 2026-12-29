export const aboutParagraphs = [
  'Full stack developer with a B.S. in Computational Artificial Intelligence from RIT and a track record of shipping production software independently. Built and launched three SaaS products from scratch: LockedIn, InfoDiet, and CodeDuel. All with real users, Stripe billing, JWT authentication, and MongoDB Atlas backends. CodeDuel integrates the Anthropic Claude API to compete against developers on real coding problems in real time.',
  'Currently a Junior Developer and Microsoft 365 Systems Specialist at Constellation Software Engineering, maintaining backend services and deploying containerized applications with Kubernetes. Previously built AI data tooling at Civic Tech DC and automation software at Honeywell. Fluent in JavaScript, TypeScript, Python, Go, C++, Java, and C# — building across React, Node.js, Next.js, Django, PostgreSQL, AWS, and Azure.',
]

export const contactLinks = [
  { label: 'Email', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=NahomAshagrea2002@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/Nahom2162002' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nahom-ashagrea-1626151b9/' },
]

export const levelDefs = [
  { num: '01', title: 'ABOUT ME', desc: 'Meet the character', id: 'about', route: '/about' },
  { num: '02', title: 'EDUCATION', desc: 'Skill tree origins', id: 'education', route: '/education' },
  { num: '03', title: 'SKILLS', desc: 'Character stats', id: 'skills', route: '/skills' },
  { num: '04', title: 'EXPERIENCE', desc: 'Quest log', id: 'experience', route: '/experience' },
  { num: '05', title: 'PROJECTS', desc: 'Item vault', id: 'projects', route: '/projects' },
  { num: '06', title: 'HIRE ME', desc: 'Open for new quests', id: 'hire', route: '/hire' },
]

export const skillGroups = [
  {
    name: 'Languages',
    items: 'Java, C#, C++, Python, TypeScript, JavaScript, Go',
    level: 5,
  },
  {
    name: 'Frontend',
    items: 'React, Vue, HTML5, CSS3',
    level: 5,
  },
  {
    name: 'Backend',
    items: 'Node.js, Express, Next.js, Django, .NET, RESTful APIs',
    level: 4,
  },
  {
    name: 'Cloud & AI',
    items: 'AWS, Azure, OpenClaw, Claude Code',
    level: 3,
  },
  {
    name: 'Tools & DevOps',
    items: 'Docker, GitHub Actions, CI/CD, Git, Redis, SQL, PostgreSQL, Kubernetes, Vercel',
    level: 4,
  },
]

export const education = [
  {
    school: 'ROCHESTER INSTITUTE OF TECHNOLOGY',
    degree: 'B.S. in Computational Artificial Intelligence',
    dates: 'Aug 2020 — Dec 2024',
    activities: [
      'Black Awareness Coordinating Committee (BACC)',
      'The Black Thought Collective at RIT (TBTC)',
      'Organization of African Students (OAS)',
      'National Society of Black Engineers (NSBE)',
      'League of Curly Haired Students (LOCS)',
      'RIT AI Club',
    ],
  },
]

export const experience = [
  {
    role: 'Junior Developer / M365 Systems Specialist',
    company: 'Constellation Software Engineering LLC',
    dates: 'Sep 2026 — Present',
    location: 'Bethesda, MD',
    tech: ['Python', 'Go', 'JavaScript', 'PostgreSQL', 'Azure', 'Kubernetes'],
    bullets: [
      'Maintained and monitored a highly available production backend service, fixing bugs and shipping feature updates.',
      'Built and deployed a containerized application to a UNIX environment using Kubernetes.',
      'Supported Microsoft 365 systems and resolved technical issues for headquarters staff.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Civic Tech DC',
    dates: 'Feb 2026 — Present',
    location: 'Remote',
    tech: ['React', 'Node.js', 'Hugging Face Hub', 'Python', 'Git'],
    bullets: [
      'Architected and implemented a data ingestion feature utilizing the Hugging Face Hub API, enabling the seamless import of large-scale datasets for AI model training and refinement.',
      'Collaborated on the development of AI-driven features, streamlining the pipeline between raw data sources and model integration to improve tool accuracy.',
      'Participated in code reviews and sprint ceremonies within an Agile/Scrum team.',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Honeywell',
    dates: 'May 2024 — Aug 2024',
    location: 'Atlanta, GA',
    tech: ['React', 'Node.js', 'REST APIs', 'GitHub Actions', 'CI/CD'],
    bullets: [
      'Engineered a React-based scheduling dashboard for the Opintel Automation suite, reducing manual operational workload by 20%.',
      'Developed Node.js REST APIs and optimized task dependency handling using asynchronous job queues.',
      'Increased test coverage to 85% by writing unit and integration tests.',
      'Automated CI/CD workflows using GitHub Actions, improving release speed by 30%.',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'RIT School of IGME',
    dates: 'May 2023 — Aug 2023',
    location: 'Rochester, NY',
    tech: ['Python', 'OpenCV', 'Mediapipe', 'Redis'],
    bullets: [
      'Developed an OpenCV-based computer vision system for real-time object detection and masking.',
      'Integrated Mediapipe for accurate object tracking in interactive AI installations.',
      'Optimized server communication using Redis, improving responsiveness of live video processing.',
    ],
  },
]

export const hireRate = '$45–65/hr'

export const hireServices = [
  'Full-stack web apps — React, Next.js, Node.js',
  'SaaS products with auth and Stripe billing',
  'Chrome extensions',
  'REST APIs and MongoDB backends',
  'AI integrations — Claude API, OpenAI, Hugging Face',
  'Vercel and AWS deployments',
]

export const hirePastWork = [
  { name: 'REPO-HELPER', link: 'https://repo-helper-three.vercel.app/' },
  { name: 'SENTINEL', link: 'https://sentinel-orpin-tau.vercel.app/' },
  { name: 'VIBECHECK', link: 'https://vibecheck-web-pi.vercel.app/' },
  { name: 'LOCKEDIN', link: 'https://deeplockin.com' },
  { name: 'INFODIET', link: 'https://getinfodiet.app' },
  { name: 'CODEDUEL', link: 'https://www.duelai.dev/' },
]

export const projects = [
  {
    name: 'REPO-HELPER',
    icon: 'R',
    link: 'https://repo-helper-three.vercel.app/',
    desc: 'An agent that answers questions about any public GitHub repo on its website (or any local codebase from the CLI) with exact file:line citations, built on a hand-written Claude tool-use loop with sandboxed list, read, and search tools plus LangChain + ChromaDB semantic search over 10k+ code chunks. A line-level eval harness caught a reported 100% accuracy that was really 85% — fixing file reads and adding prompt caching took it to 100% while cutting cost per question ~80%. The same tools ship as an MCP server for Claude Desktop and Claude Code.',
    tags: ['Python', 'Claude API', 'Flask', 'LangChain', 'ChromaDB', 'MCP'],
    animation: 'repohelper',
  },
  {
    name: 'SENTINEL',
    icon: 'S',
    link: 'https://sentinel-orpin-tau.vercel.app/',
    desc: "A URL change-watcher with a Flask web dashboard and a standalone CLI twin sharing the same watch logic. Diffs whole pages, CSS selectors, or JSON feeds via BeautifulSoup and SHA-256 hashing, stores state in Upstash Redis since Vercel Functions have no persistent disk, and posts to Discord the moment a tracked target shifts — swept every 5 minutes by cron-job.org with GitHub Actions and Vercel's own cron as idempotent backups.",
    tags: ['Python', 'Flask', 'BeautifulSoup4', 'Upstash Redis', 'Discord Webhooks', 'Vercel Cron'],
    animation: 'sentinel',
  },
  {
    name: 'VIBECHECK',
    icon: 'V',
    link: 'https://vibecheck-web-pi.vercel.app/',
    desc: "A security auditor for AI-generated ('vibe-coded') repos, built as an npm-workspaces monorepo spanning a TypeScript engine, a published CLI, and a Next.js web app. Runs 8 static checks — hardcoded secrets, secret history, SQL injection, missing auth, IDOR, CORS, and rate-limiting — via isomorphic-git history scanning, with Claude Opus called in for ambiguous findings. Scan jobs run through Upstash QStash with live progress over Server-Sent Events, and the engine ships standalone as @nahom_a/vibecheck on npm.",
    tags: ['TypeScript', 'Next.js', 'React', 'Claude API', 'Upstash Redis', 'Upstash QStash'],
    animation: 'vibecheck',
  },
  {
    name: 'CODEDUEL',
    icon: 'C',
    link: 'https://www.duelai.dev/',
    desc: 'A full-stack platform where developers duel Claude AI head-to-head on coding problems, with a Monaco-based editor, sandboxed Judge0 execution, and real-time scoring across correctness, speed, and quality. Features an ELO rating system, a performance dashboard with AI-powered weak-spot detection, and Claude-generated solutions with post-duel explanations.',
    tags: ['React', 'TypeScript', 'Next.js', 'MongoDB Atlas', 'Stripe', 'Claude API', 'Judge0'],
    animation: 'beatclaude',
  },
  {
    name: 'INFODIET',
    icon: 'I',
    link: 'https://getinfodiet.app',
    desc: 'A Chrome extension SaaS that tracks browsing across 8 content categories and enforces daily time budgets with real-time blocking. MV3 service-worker persistence, $3/mo Stripe billing with 7-day trial, and a Recharts analytics dashboard.',
    tags: ['React', 'TypeScript', 'Next.js', 'Stripe', 'MongoDB'],
    animation: 'infodiet',
  },
  {
    name: 'LOCKEDIN',
    icon: 'L',
    link: 'https://deeplockin.com',
    desc: 'A full-stack SaaS Chrome extension for digital detox with a $7/mo Pro tier (14-day trial): recurring schedules, category blocking, strict mode, cross-device sync, and a stats dashboard for focus time and streaks.',
    tags: ['React', 'TypeScript', 'Next.js', 'Stripe', 'MongoDB'],
    animation: 'lockedin',
  },
  {
    name: 'SAFE HAVEN',
    icon: 'S',
    link: 'https://github.com/Nahom2162002/Safe-Haven',
    desc: 'A hackathon prototype (UN Tech Over 2026) building a governance layer for child-safety in AI chat systems: a rules dashboard and prompt tester that explain policy, matched risks, and required actions, backed by UNICEF/UNESCO/AESIA sources. Exposed as an MCP server so dev tools can vet code and features before risky child-safety logic ships.',
    tags: ['TypeScript', 'Vite', 'MCP', 'Gemini API'],
    animation: 'safehaven',
  },
]
