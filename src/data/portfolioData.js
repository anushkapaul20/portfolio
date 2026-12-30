// Single source of truth for all portfolio content.
// Edit facts, links, skills, projects, or achievements here.

export const PORTFOLIO = {
  profile: {
    name: 'Anushka Paul',
    shortName: 'Anushka',
    role: 'Data Science & AI undergraduate | Backend and ML developer',
    openToBadge: 'Open to SDE/SWE and AI/ML internships',
    tagline: 'I build scalable backends and smart ML apps, with a smile.',
    bio: 'I build scalable backend systems and ML-driven applications, with a customer-first approach to problem solving.',
    education: {
      degree: 'B.Tech in Data Science and AI',
      school: 'IIIT Naya Raipur',
      period: 'Aug 2024 – May 2028',
      coursework: [
        'Data Structures & Algorithms',
        'Operating Systems',
        'Reinforcement Learning',
      ],
    },
    // Real resume PDF in public/
    resumeUrl: '/Anushka_Paul_Resume.pdf',
    // When you drop your photo in public/ (e.g. "/anushka.jpg"), we can match
    // the SVG caricature to it or swap it in here.
    caricatureImage: '/anushka.jpg',
  },

  contact: {
    email: 'anushka011005@gmail.com',
    linkedin: 'https://www.linkedin.com/in/anushka-paul-927520329/',
    github: 'https://github.com/anushkapaul20',
    leetcode: 'https://leetcode.com/u/anushka_paul2003/',
  },

  // Clickable speech bubbles for the hero portrait.
  caricatureFacts: [
    {
      label: 'Hello',
      text: "Heyo! Let's connect!",
      accent: 'sun',
    },
    {
      label: 'Open To',
      text: 'SDE/SWE & AI/ML internships!',
      accent: 'teal',
    },
    {
      label: 'Say Hi',
      text: 'Reach out anytime: anushka011005@gmail.com',
      accent: 'coral',
    },
    {
      label: 'Let’s Chat',
      text: 'Always happy to talk backend, ML & ideas!',
      accent: 'violet',
    },
  ],

  skills: [
    {
      category: 'Languages',
      color: 'sun',
      items: ['Python', 'C++', 'JavaScript', 'SQL'],
    },
    {
      category: 'Core CS',
      color: 'coral',
      items: [
        'DSA',
        'Operating Systems',
        'Complexity Analysis',
        'Distributed Systems Design',
      ],
    },
    {
      category: 'Backend and Web',
      color: 'teal',
      items: ['Node.js', 'Express.js', 'Flask', 'React', 'REST APIs', 'JWT'],
    },
    {
      category: 'Databases',
      color: 'violet',
      items: ['PostgreSQL', 'Redis'],
    },
    {
      category: 'Tools and Testing',
      color: 'sun',
      items: ['Docker', 'Git', 'GitHub', 'BullMQ', 'unit testing', 'fast-check'],
    },
    {
      category: 'ML and Data',
      color: 'coral',
      items: [
        'PyTorch',
        'NLP',
        'Sentence Transformers',
        'FAISS',
        'Scikit-learn',
        'NumPy',
        'Pandas',
      ],
    },
    {
      category: 'Systems and Security',
      color: 'teal',
      items: ['ECC', 'AES-256', 'SHA-256', 'IoT', 'Raspberry Pi'],
    },
  ],

  projects: [
    {
      id: 'shortly',
      title: 'Shortly',
      subtitle: 'Scalable distributed URL shortener',
      period: 'Mar–May 2026',
      status: 'Completed',
      accent: 'sun',
      shortSummary:
        'Full-stack distributed URL shortener with Redis caching, rate limiting, BullMQ workers, and 4-partition simulated sharding.',
      details:
        'Full-stack app with React, Node.js, Express, PostgreSQL, JWT, Redis caching and rate limiting, BullMQ workers, Docker, simulated sharding across 4 partitions, 15 correctness properties verified.',
      highlights: [
        '4 simulated shard partitions',
        '15 correctness properties verified',
        'Redis caching & rate limiting + BullMQ workers',
      ],
      stack: [
        'React',
        'Node.js',
        'Express',
        'PostgreSQL',
        'JWT',
        'Redis',
        'BullMQ',
        'Docker',
      ],
      githubUrl: 'https://github.com/anushkapaul20/url-shortener',
      demoUrl: null,
      hasVisualDemo: false,
    },
    {
      id: 'paper-rec',
      title: 'Research Paper Recommendation System',
      subtitle: 'Live semantic search over ArXiv papers',
      period: 'Jun–Jul 2026',
      status: 'Completed',
      accent: 'teal',
      shortSummary:
        'Live semantic search over 1,500+ ArXiv papers across 10 domains with PDF upload, keyword extraction, and CSV export.',
      details:
        'Live semantic search over 1,500+ ArXiv papers in 10 domains, using Sentence Transformers, FAISS and Streamlit, with PDF upload, keyword extraction and CSV export.',
      highlights: [
        '1,500+ ArXiv papers across 10 domains',
        'PDF upload & keyword extraction',
        'One-click CSV export',
      ],
      stack: ['Sentence Transformers', 'FAISS', 'Streamlit', 'Python', 'NLP'],
      githubUrl: 'https://github.com/anushkapaul20/research-paper-recommendation',
      // Replace null with your real live demo URL when ready; the Demo button appears automatically.
      demoUrl: null,
      hasVisualDemo: false,
    },
    {
      id: 'wearcheck',
      title: 'WearCheck',
      subtitle: 'AI + IoT return-fraud detection',
      period: 'Nov 2026 – present',
      status: 'In progress',
      accent: 'coral',
      shortSummary:
        'Designing SmartSeal, an ESP32 smart tag with sensors and NFC; computer vision module is planned.',
      details:
        'Designing SmartSeal, an ESP32 smart tag with sensors and NFC; computer vision module is planned.',
      highlights: [
        'SmartSeal ESP32 smart tag design',
        'Sensors and NFC integration',
        'Computer vision module planned',
      ],
      stack: ['ESP32', 'IoT', 'NFC', 'Sensors', 'Computer Vision (planned)'],
      githubUrl: 'https://github.com/anushkapaul20/wearcheck',
      demoUrl: null,
      hasVisualDemo: false,
    },
  ],

  research: [
    {
      id: 'iiith',
      role: 'Summer Research Intern',
      org: 'IIIT Hyderabad',
      period: 'May–Jul 2026',
      summary:
        'Implemented SeBAC-IoD, a published drone authentication protocol (IEEE TVT 2026), in Python with a Raspberry Pi prototype. Per-drone authentication time fell from about 11 ms to 5.7 ms with batching. Wrote 105 unit tests.',
      metrics: [
        { label: 'Without batching', value: '~11 ms' },
        { label: 'With batching', value: '5.7 ms' },
        { label: 'Unit tests', value: '105' },
      ],
      accent: 'teal',
      hasDroneWidget: true,
    },
    {
      id: 'cmu',
      role: 'Research Intern, with a PhD researcher',
      org: 'Carnegie Mellon University',
      period: 'Nov 2026 – present',
      // Strict confidentiality: display ONLY this single line.
      summary: 'Self-supervised denoising and multi-image fusion for MRI.',
      confidentialOnlyLine: true,
      accent: 'violet',
      hasDroneWidget: false,
    },
  ],

  // Road-trip stops in chronological order using only provided facts.
  timelineStops: [
    {
      id: 'iiitnr-start',
      date: 'Aug 2024',
      kind: 'Education',
      title: 'IIIT Naya Raipur',
      subtitle: 'B.Tech in Data Science and AI',
      description:
        'Coursework: Data Structures & Algorithms, Operating Systems, Reinforcement Learning.',
      accent: 'sun',
      emoji: '🎓',
    },
    {
      id: 'shortly-stop',
      date: 'Mar–May 2026',
      kind: 'Project',
      title: 'Shortly',
      subtitle: 'Scalable distributed URL shortener',
      description:
        'React, Node.js, Express, PostgreSQL, JWT, Redis, BullMQ, Docker, 4-partition simulated sharding, 15 correctness properties verified.',
      accent: 'sun',
      emoji: '🔗',
    },
    {
      id: 'iiith-stop',
      date: 'May–Jul 2026',
      kind: 'Research',
      title: 'IIIT Hyderabad',
      subtitle: 'Summer Research Intern',
      description:
        'Implemented SeBAC-IoD (IEEE TVT 2026) in Python with a Raspberry Pi prototype. Per-drone authentication fell from about 11 ms to 5.7 ms with batching. 105 unit tests.',
      accent: 'teal',
      emoji: '🛸',
      hasDronePreview: true,
    },
    {
      id: 'paper-rec-stop',
      date: 'Jun–Jul 2026',
      kind: 'Project',
      title: 'Research Paper Recommendation System',
      subtitle: 'Semantic search with Sentence Transformers & FAISS',
      description:
        'Live search over 1,500+ ArXiv papers in 10 domains with Streamlit, PDF upload, keyword extraction, and CSV export.',
      accent: 'teal',
      emoji: '📚',
    },
    {
      id: 'cmu-stop',
      date: 'Nov 2026 – present',
      kind: 'Research',
      title: 'Carnegie Mellon University',
      subtitle: 'Research Intern, with a PhD researcher',
      // Strictly ONLY this single line.
      description: 'Self-supervised denoising and multi-image fusion for MRI.',
      accent: 'violet',
      emoji: '🧠',
      confidentialOnlyLine: true,
    },
    {
      id: 'wearcheck-stop',
      date: 'Nov 2026 – present',
      kind: 'Project',
      title: 'WearCheck',
      subtitle: 'AI + IoT return-fraud detection (in progress)',
      description:
        'Designing SmartSeal, an ESP32 smart tag with sensors and NFC; computer vision module is planned.',
      accent: 'coral',
      emoji: '🏷️',
    },
    {
      id: 'iiitnr-grad',
      date: 'May 2028',
      kind: 'Education',
      title: 'B.Tech Graduation',
      subtitle: 'IIIT Naya Raipur (expected)',
      description: 'Data Science and AI',
      accent: 'sun',
      emoji: '✨',
    },
  ],

  achievements: [
    {
      id: 'dsa',
      stat: '300+',
      title: 'DSA Problems Solved',
      detail: 'Consistent problem solving across data structures & algorithms.',
      accent: 'sun',
      badge: 'Code',
      href: 'https://leetcode.com/u/anushka_paul2003/',
    },
    {
      id: 'big-code',
      stat: 'Top 15,000',
      title: "Google's The Big Code Challenge",
      detail: 'Ranked in the top 15,000 globally.',
      accent: 'teal',
      badge: 'Global',
    },
    {
      id: 'flipkart-grid',
      stat: 'National Semi-Finalist',
      title: 'Flipkart GRiD 8.0 (2026)',
      detail: 'Reached the national semi-finals.',
      accent: 'coral',
      badge: '2026',
    },
    {
      id: 'ntse',
      stat: 'State Rank 5',
      title: 'NTSE Scholar',
      detail: 'National Talent Search Examination Scholar.',
      accent: 'violet',
      badge: 'Scholar',
    },
  ],
};

export const MOODS = [
  {
    id: 'sunny',
    label: 'Sunny',
    swatch: '#FFD93D',
    description: 'Sunny yellow default',
  },
  {
    id: 'coral',
    label: 'Coral',
    swatch: '#FF6B6B',
    description: 'Coral sunset mood',
  },
  {
    id: 'turquoise',
    label: 'Turquoise',
    swatch: '#2EC4B6',
    description: 'Turquoise breeze mood',
  },
  {
    id: 'violet',
    label: 'Violet',
    swatch: '#845EC2',
    description: 'Violet pop mood',
  },
  {
    id: 'starry',
    label: 'Starry',
    swatch: '#1E163E',
    description: 'Twilight starry night mood',
  },
];

