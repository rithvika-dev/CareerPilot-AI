// Mock Data for CareerPilot Frontend

export const careersData = [
  {
    id: "frontend-developer",
    title: "Frontend React Developer",
    category: "Software Development",
    description: "Builds responsive, high-performance web applications using modern React, CSS, and browser technologies. Focuses on user interfaces, user experiences, and client-side logic.",
    growthRate: "+18% (Very Fast)",
    salaryRange: "$85,000 - $130,000",
    demandLevel: "High",
    matchScore: 92,
    skills: ["HTML5 & CSS3", "Modern JavaScript (ES6+)", "React.js & Hooks", "Git & Version Control", "Tailwind CSS / CSS Modules", "State Management (Redux/Zustand)", "RESTful APIs", "Responsive Layouts"],
    responsibilities: [
      "Develop high-quality React components based on Figma design mocks.",
      "Optimize web applications for maximum speed and scalability.",
      "Collaborate with backend developers to integrate APIs and services."
    ]
  },
  {
    id: "ai-engineer",
    title: "AI & Machine Learning Engineer",
    category: "Data Science & AI",
    description: "Designs, trains, and deploys machine learning models and integrates Large Language Models (LLMs) into production-grade consumer and enterprise software.",
    growthRate: "+35% (Explosive)",
    salaryRange: "$110,000 - $175,000",
    demandLevel: "Extreme",
    matchScore: 85,
    skills: ["Python", "PyTorch / TensorFlow", "Scikit-Learn", "LLM APIs (OpenAI, Anthropic)", "SQL & NoSQL Databases", "Data Preprocessing", "Prompt Engineering", "Vector Databases (Pinecone, Chroma)"],
    responsibilities: [
      "Fine-tune pre-trained models for specific text, image, or classification tasks.",
      "Implement retrieval-augmented generation (RAG) pipelines.",
      "Monitor AI model drift and optimization in cloud environments."
    ]
  },
  {
    id: "product-manager",
    title: "Technical Product Manager (TPM)",
    category: "Product Management",
    description: "Bridges the gap between engineering teams and business goals. Writes product requirement docs, prioritizes backlogs, and defines user journeys for technical products.",
    growthRate: "+12% (Fast)",
    salaryRange: "$95,000 - $145,000",
    demandLevel: "Medium",
    matchScore: 78,
    skills: ["Agile/Scrum Methodologies", "System Design Basics", "Product Analytics (Amplitude, Mixpanel)", "Jira / Confluence", "UX Research", "Data Analysis (SQL)", "A/B Testing", "Roadmapping"],
    responsibilities: [
      "Define the feature roadmap and communicate goals with engineering leads.",
      "Conduct user research to identify user friction points and feature gaps.",
      "Establish product metrics and monitor post-release analytics."
    ]
  },
  {
    id: "devops-engineer",
    title: "Cloud & DevOps Engineer",
    category: "Infrastructure & Security",
    description: "Automates deployment pipelines, manages cloud infrastructure, and monitors system reliability and server security using modern Infrastructure as Code (IaC) principles.",
    growthRate: "+24% (Very Fast)",
    salaryRange: "$98,000 - $155,000",
    demandLevel: "High",
    matchScore: 65,
    skills: ["AWS / GCP / Azure", "Docker & Kubernetes", "CI/CD (GitHub Actions, Jenkins)", "Terraform (IaC)", "Linux System Administration", "Bash & Python Scripting", "Prometheus & Grafana", "Network Security"],
    responsibilities: [
      "Maintain 99.9% uptime for core production environments.",
      "Optimize CI/CD build speeds and cloud infrastructure costs.",
      "Implement automatic scaling and disaster recovery protocols."
    ]
  },
  {
    id: "ui-ux-designer",
    title: "UI/UX Product Designer",
    category: "Design & UX",
    description: "Creates stunning, intuitive interfaces and experiences. Focuses on wireframing, high-fidelity prototypes, typography, color theory, and user journey optimization.",
    growthRate: "+15% (Fast)",
    salaryRange: "$75,000 - $120,000",
    demandLevel: "High",
    matchScore: 70,
    skills: ["Figma / Adobe XD", "UI Layouts & Typography", "Wireframing & Prototyping", "Design Systems", "User Persona Research", "Usability Testing", "Basic HTML/CSS", "Design Tokens"],
    responsibilities: [
      "Maintain and expand the company design system libraries.",
      "Design complex interactive layouts, transitions, and landing pages.",
      "Review implemented features to ensure perfect parity with design systems."
    ]
  }
];

export const skillAnalysisRoles = {
  "frontend-developer": {
    requiredSkills: [
      { name: "HTML5 & CSS3", level: "Expert", category: "Core Frontend" },
      { name: "Modern JavaScript (ES6+)", level: "Expert", category: "Core Frontend" },
      { name: "React.js & Hooks", level: "Expert", category: "Libraries" },
      { name: "State Management (Redux/Zustand)", level: "Intermediate", category: "Libraries" },
      { name: "Git & Version Control", level: "Intermediate", category: "Tools" },
      { name: "RESTful APIs", level: "Intermediate", category: "Networking" },
      { name: "Responsive Layouts", level: "Expert", category: "Core Frontend" },
      { name: "CSS Preprocessors / Tailwind", level: "Intermediate", category: "Core Frontend" },
      { name: "Testing (Jest / React Testing Library)", level: "Beginner", category: "Quality" }
    ],
    defaultUserSkills: ["HTML5 & CSS3", "Modern JavaScript (ES6+)", "Git & Version Control", "Responsive Layouts"]
  },
  "ai-engineer": {
    requiredSkills: [
      { name: "Python Programming", level: "Expert", category: "Languages" },
      { name: "Data Manipulation (Pandas, NumPy)", level: "Expert", category: "Data Science" },
      { name: "PyTorch or TensorFlow", level: "Expert", category: "Machine Learning" },
      { name: "SQL Databases", level: "Intermediate", category: "Data Storage" },
      { name: "NoSQL / Vector Databases", level: "Intermediate", category: "Data Storage" },
      { name: "LLM Fine-tuning & APIs", level: "Intermediate", category: "Generative AI" },
      { name: "Git & Collaboration", level: "Intermediate", category: "Tools" },
      { name: "Math & Statistics", level: "Expert", category: "Core Theory" },
      { name: "Model Deployment (Docker/AWS)", level: "Beginner", category: "DevOps" }
    ],
    defaultUserSkills: ["Python Programming", "SQL Databases", "Math & Statistics", "Git & Collaboration"]
  },
  "devops-engineer": {
    requiredSkills: [
      { name: "Linux Administration", level: "Expert", category: "OS & Shell" },
      { name: "Bash & Python Scripting", level: "Expert", category: "Automation" },
      { name: "Docker Containers", level: "Expert", category: "Containers" },
      { name: "Kubernetes Orchestration", level: "Intermediate", category: "Containers" },
      { name: "AWS Cloud Infrastructure", level: "Expert", category: "Cloud Providers" },
      { name: "Terraform (IaC)", level: "Intermediate", category: "Infrastructure" },
      { name: "CI/CD Pipelines", level: "Expert", category: "Automation" },
      { name: "Prometheus & Grafana Monitoring", level: "Intermediate", category: "Telemetry" },
      { name: "Git & Branching Workflows", level: "Expert", category: "Tools" }
    ],
    defaultUserSkills: ["Linux Administration", "Bash & Python Scripting", "Git & Branching Workflows"]
  }
};

export const roadmapsData = {
  "frontend-developer": [
    {
      phase: "Phase 1: Web Fundamentals",
      weeks: "Weeks 1-4",
      description: "Master the structure, styling, and interactivity of standard browser pages.",
      topics: [
        { title: "HTML5 Semantic Tags & Accessibility", completed: true },
        { title: "CSS Flexbox & CSS Grid Layouts", completed: true },
        { title: "JavaScript ES6+ Syntax & Scope Rules", completed: false },
        { title: "Asynchronous Javascript (Promises, Fetch, Async/Await)", completed: false }
      ],
      resources: [
        { name: "MDN Web Docs - Learn HTML/CSS", url: "https://developer.mozilla.org" },
        { name: "JavaScript.info - The Modern JS Tutorial", url: "https://javascript.info" }
      ]
    },
    {
      phase: "Phase 2: React Framework Core",
      weeks: "Weeks 5-8",
      description: "Shift to component-driven design systems, custom state hooks, and virtual DOM concepts.",
      topics: [
        { title: "React Component Lifecycle & Rendering Rules", completed: false },
        { title: "Hooks in depth: useState, useEffect, useRef, useMemo", completed: false },
        { title: "Handling Forms & Custom Input Validation", completed: false },
        { title: "Context API for global page variables", completed: false }
      ],
      resources: [
        { name: "React Official Docs (react.dev)", url: "https://react.dev" },
        { name: "Scrimba - Learn React for Free", url: "https://scrimba.com" }
      ]
    },
    {
      phase: "Phase 3: Advanced Ecosystem & Architecture",
      weeks: "Weeks 9-12",
      description: "Upgrade components with routing, testing suites, advanced state managers, and deployment pipelines.",
      topics: [
        { title: "React Router DOM & Dynamic Nested Slugs", completed: false },
        { title: "Zustand or Redux Toolkit for clean state flow", completed: false },
        { title: "Unit Testing components with Vitest & React Testing Library", completed: false },
        { title: "Building and deploying to Vercel, Netlify, or Github Pages", completed: false }
      ],
      resources: [
        { name: "Zustand Official Documentation", url: "https://zustand-demo.pmnd.rs" },
        { name: "Testing Library Best Practices", url: "https://testing-library.com" }
      ]
    }
  ],
  "ai-engineer": [
    {
      phase: "Phase 1: Math & Foundations",
      weeks: "Weeks 1-4",
      description: "Grasp mathematical concepts under ML and build clean Python pipelines.",
      topics: [
        { title: "Linear Algebra & Matrix Transformations", completed: true },
        { title: "Calculus (Partial Derivatives & Gradient Descent)", completed: false },
        { title: "Python Advanced OOP & File/API Parsers", completed: true },
        { title: "Data Wrangling with NumPy, Pandas, and Matplotlib", completed: false }
      ],
      resources: [
        { name: "3Blue1Brown - Essence of Linear Algebra", url: "https://www.youtube.com" },
        { name: "Kaggle Learn - Pandas & Python", url: "https://www.kaggle.com" }
      ]
    },
    {
      phase: "Phase 2: Core Machine Learning Models",
      weeks: "Weeks 5-8",
      description: "Build, evaluate, and diagnose problems with traditional and deep learning architectures.",
      topics: [
        { title: "Regression, Classification, and Decision Trees", completed: false },
        { title: "Neural Networks (Backpropagation, Activation Functions)", completed: false },
        { title: "Convolutional (CNNs) & Recurrent (RNNs) Architectures", completed: false },
        { title: "Model Tuning (Overfitting, Dropout, Regularization)", completed: false }
      ],
      resources: [
        { name: "Andrew Ng - Machine Learning Specialization", url: "https://www.coursera.org" },
        { name: "Scikit-Learn documentation guides", url: "https://scikit-learn.org" }
      ]
    },
    {
      phase: "Phase 3: Modern Generative AI & Deployment",
      weeks: "Weeks 9-12",
      description: "Incorporate pre-trained foundations, prompt frameworks, and Vector databases into real apps.",
      topics: [
        { title: "Transformer Architecture & Self-Attention Mechanisms", completed: false },
        { title: "RAG (Retrieval-Augmented Generation) Pipelines", completed: false },
        { title: "LangChain or LlamaIndex frameworks", completed: false },
        { title: "Deploying models via FastAPI and Docker", completed: false }
      ],
      resources: [
        { name: "DeepLearning.AI - LangChain for Application Development", url: "https://www.deeplearning.ai" },
        { name: "Hugging Face Course", url: "https://huggingface.co/learn" }
      ]
    }
  ]
};

export const projectIdeasData = [
  {
    id: "proj-1",
    title: "AI Smart Resume Tailor",
    difficulty: "Intermediate",
    stack: "React, Node.js, OpenAI API, PDF-Parse",
    description: "An application that allows students to upload their resume (PDF) and target job description, then generates a custom resume summary, keywords match rating, and revision tips.",
    features: [
      "Drag-and-drop file upload interface with visual file states.",
      "Comparison sidebar highlighting matched keywords vs. missing keywords.",
      "Download button exporting custom customized revisions as clean TXT/MD."
    ],
    milestones: [
      "Design a responsive React layout with active progress loaders.",
      "Integrate file upload state parsing in local memory.",
      "Format AI response templates using JSON structures to feed progress cards."
    ]
  },
  {
    id: "proj-2",
    title: "DevOps Automated Site Monitor",
    difficulty: "Advanced",
    stack: "Python, Docker, AWS EC2, Slack APIs, Github Actions",
    description: "A continuous deployment and status monitoring script that pings servers, parses status codes, tracks memory usage thresholds, and pushes notifications directly to Discord or Slack channels.",
    features: [
      "Dockerized script running on crontab scheduling.",
      "Custom Slack/Discord webhook alerts with color-coded severity cards.",
      "Interactive Grafana dashboard visualizing uptime and server delays."
    ],
    milestones: [
      "Write a Python ping engine with proper error exceptions.",
      "Dockerize the application and set environment variables dynamically.",
      "Configure Github Actions to build, scan, and deploy images on AWS EC2."
    ]
  },
  {
    id: "proj-3",
    title: "Personal Finance Analytics Hub",
    difficulty: "Beginner",
    stack: "HTML5, Vanilla CSS, React, LocalStorage, Chart.js",
    description: "A dashboard dashboard helping students track income, group subscriptions, visualize spending by categories, and simulate savings plans towards goals.",
    features: [
      "Responsive budget cards with inline editing capability.",
      "Categorized visual charts (doughnut and bar graphs).",
      "Persistent state storing database updates locally using LocalStorage."
    ],
    milestones: [
      "Build modular custom input grids for transactions.",
      "Integrate Chart.js or visual canvas representation for distributions.",
      "Implement CRUD transactions persisting on reload."
    ]
  },
  {
    id: "proj-4",
    title: "Interactive Markdown Course Platform",
    difficulty: "Intermediate",
    stack: "React, Markdown-Parser, CSS Variables, localStorage",
    description: "A developer training portal that loads lessons from markdown files, tracks complete checkboxes, and houses mini code playgrounds inside the browser.",
    features: [
      "Sleek document drawer menu grouping chapters.",
      "Interactive code textarea validating standard output results.",
      "Toggle light/dark glassmorphic styles with responsive mobile sizing."
    ],
    milestones: [
      "Write React markdown converters rendering clean styled containers.",
      "Build context variables tracking user completion ratios across units.",
      "Integrate JavaScript string compilers evaluating playground answers."
    ]
  }
];

export const interviewQuestionsData = [
  {
    id: "q-1",
    topic: "React",
    difficulty: "Intermediate",
    question: "What is the difference between UseMemo and UseCallback in React, and when should you use them?",
    modelAnswer: "UseMemo returns a memoized VALUE, whereas UseCallback returns a memoized FUNCTION. UseMemo is used to cache expensive calculations across renders (e.g., filtering large arrays). UseCallback is used to cache function definitions to prevent unnecessary re-renders of child components that depend on reference equality of functions passed as props (often combined with React.memo).",
    keyPoints: [
      "useMemo: Caches a calculated value to avoid repeating heavy math on every render.",
      "useCallback: Caches a function reference to prevent child components from re-rendering due to visual changes in parent scopes.",
      "Use cases: Prevent premature optimizations; only use them when measuring performance shows a slow element."
    ]
  },
  {
    id: "q-2",
    topic: "JavaScript",
    difficulty: "Beginner",
    question: "What is the difference between double equality (==) and triple equality (===) in JavaScript?",
    modelAnswer: "Double equality (==) performs type coercion before comparing two values, meaning it tries to convert them to a common type (e.g., '5' == 5 yields true). Triple equality (===), or strict equality, compares both the value and the type without coercion, returning false if types differ (e.g., '5' === 5 yields false).",
    keyPoints: [
      "== compares values with type coercion (e.g., 1 == true yields true).",
      "=== compares values strictly, requiring identical types (e.g., 1 === true yields false).",
      "Best practice: Always use === to prevent silent conversion bugs in application logic."
    ]
  },
  {
    id: "q-3",
    topic: "Web Performance",
    difficulty: "Advanced",
    question: "Explain what Critical Rendering Path (CRP) is and how you would optimize it in a web application.",
    modelAnswer: "The Critical Rendering Path (CRP) represents the sequence of steps the browser takes to convert HTML, CSS, and JavaScript into pixels on the screen. The steps include: DOM, CSSOM, Render Tree, Layout, Paint, and Composite. To optimize CRP: minimize critical resource counts, defer/async non-critical JS files, inline critical CSS, optimize images, and leverage CDN deliveries.",
    keyPoints: [
      "CRP Steps: DOM -> CSSOM -> Render Tree -> Layout -> Paint -> Composite.",
      "Optimization: Minify styles, use media queries for conditional loads, compress bundles.",
      "Script flags: Use 'async' (fetch in parallel, execute immediately) or 'defer' (fetch in parallel, execute after HTML parsed)."
    ]
  },
  {
    id: "q-4",
    topic: "DevOps",
    difficulty: "Intermediate",
    question: "What is a container, how does it differ from a Virtual Machine (VM), and why is it useful?",
    modelAnswer: "A container is a lightweight package containing code and all its dependencies, running as an isolated process on the host OS. Containers share the host OS kernel, making them start in seconds and consume megabytes. Virtual Machines include an entire Guest OS and run on hypervisors, causing high memory usage and slower start times. Containers ensure 'it works on my machine' consistency from development to cloud hosting.",
    keyPoints: [
      "Containers: Share host kernel, lightweight, fast startup, small file sizes.",
      "VMs: Hypervisor based, include full Guest OS, slow boot, heavy memory footprint.",
      "Key tool: Docker is the industry standard for packaging and running containers."
    ]
  }
];
