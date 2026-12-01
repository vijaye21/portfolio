// ============================================================
// PORTFOLIO DATA — Content for Vijay E Portfolio
// Synced with public/Vijay_E_QA_Resume.pdf
// ============================================================

export type SkillLevel = 'Hands-On' | 'Currently Learning';

export interface SkillItem {
  name: string;
  level: SkillLevel;
}

export interface SkillCategory {
  id: string;
  category: string;
  summary: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  duration: string;
  location: string;
  summary: string;
  responsibilities: string[];
  tools: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  role: string;
  status: 'Internship Project' | 'Learning Project (In Progress)';
  isLearning: boolean;
  description: string;
  technologies: string[];
  activities: string[];
  reportPreview: {
    scopeLabel: string;
    checklist: string[];
    artifactNote: string;
  };
  githubUrl?: string;
}

export interface GitHubRepoItem {
  name: string;
  description: string;
  language: string | null;
  htmlUrl: string;
  topics: string[];
  updatedAt?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  platform: string;
  completionDate: string; // e.g., "May 2025" — leave empty if not yet added
  credentialUrl: string;  // e.g., "https://coursera.org/verify/..."
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  grade: string;
  level: 'undergraduate' | 'hsc' | 'sslc';
}

export const personalInfo = {
  name: 'Vijay E',
  roleTitle: 'AI QA Engineer | QA Automation Engineer',
  targetRoles: ['AI QA Engineer', 'QA Automation Engineer', 'Software Test Engineer'],
  tagline: 'Ensuring Software Quality Through Intelligent Testing and Automation.',
  heroIntro:
    'QA Engineer with hands-on experience in manual testing, API testing, performance testing, compatibility testing and AI application testing. Passionate about building reliable software through automation, intelligent evaluation and continuous quality improvement.',
  aboutParagraphs: [
    'I am a Computer Science Engineering graduate (B.E.) and QA Engineer with 6 months of paid QA internship experience at Home Ideas Technologies Private Limited. During my internship, I tested real-world web and mobile applications—including HIT Furnish, Vigoe AI, HIT Chronicle, HIT Learn, and HIT Pro—focusing on functional accuracy, compatibility, and release readiness.',
    'My hands-on experience spans designing positive, negative, and boundary-value test cases, managing defects in Agile/Scrum teams, cross-browser and cross-device testing using BrowserStack and LambdaTest, REST API testing with Postman and Newman, and performance testing & monitoring using Apache JMeter, k6, Grafana, and Prometheus.',
    'Alongside core QA, I have practical exposure to AI chatbot and agent testing (including Promptfoo and RAGAS evaluation) and am actively building deeper expertise in Python with Selenium, Appium, Maestro, DeepEval, Burp Suite, Docker, and GitHub Actions.',
  ],
  location: 'Coimbatore, Tamil Nadu, India',
  shortLocation: 'Coimbatore, India',
  phone: '+91 9361949931',
  email: 'evijay045@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vijaye045/',
  github: 'https://github.com/vijaye21',
  githubUsername: 'vijaye21',
  portfolioUrl: 'https://vijaye21.github.io/portfolio/',
  resumeUrl: './Vijay_E_QA_Resume.pdf',
  profilePhoto: './profile.jpg',
  availabilityStatus: 'Open to Opportunities',
  availabilityNote:
    'Seeking full-time entry-level or junior roles as an AI QA Engineer, QA Automation Engineer, or Software Test Engineer.',
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'manual-testing',
    category: 'Manual Testing',
    summary: 'Functional, regression, smoke, sanity, exploratory, and cross-browser/device QA (BrowserStack, LambdaTest, Jira).',
    items: [
      { name: 'Functional Testing', level: 'Hands-On' },
      { name: 'Regression Testing', level: 'Hands-On' },
      { name: 'Smoke Testing', level: 'Hands-On' },
      { name: 'Sanity Testing', level: 'Hands-On' },
      { name: 'Compatibility Testing', level: 'Hands-On' },
    ],
  },
  {
    id: 'api-testing',
    category: 'API Testing',
    summary: 'REST API validation (HTTP methods, status codes, payloads, auth) and scripted checks.',
    items: [
      { name: 'Postman', level: 'Hands-On' },
      { name: 'Newman', level: 'Hands-On' },
      { name: 'Python Requests', level: 'Currently Learning' },
    ],
  },
  {
    id: 'performance-testing',
    category: 'Performance Testing',
    summary: 'Load, stress, spike, and endurance testing to evaluate stability and responsiveness.',
    items: [
      { name: 'JMeter', level: 'Hands-On' },
      { name: 'k6', level: 'Currently Learning' },
    ],
  },
  {
    id: 'monitoring',
    category: 'Monitoring',
    summary: 'Observing response time, throughput, and error-rate metrics during load runs.',
    items: [
      { name: 'Grafana', level: 'Hands-On' },
      { name: 'Prometheus', level: 'Hands-On' },
    ],
  },
  {
    id: 'web-automation',
    category: 'Web Automation',
    summary: 'Foundational browser automation scripting with Python, Selenium WebDriver, and Pytest.',
    items: [
      { name: 'Python', level: 'Currently Learning' },
      { name: 'Selenium', level: 'Currently Learning' },
    ],
  },
  {
    id: 'mobile-automation',
    category: 'Mobile Automation',
    summary: 'Foundational mobile UI test automation for Android and iOS workflows.',
    items: [
      { name: 'Appium', level: 'Currently Learning' },
      { name: 'Maestro', level: 'Currently Learning' },
    ],
  },
  {
    id: 'ai-testing',
    category: 'AI Testing',
    summary: 'Evaluating AI chatbots, agents, MCP workflows, faithfulness, and hallucination checks.',
    items: [
      { name: 'Promptfoo', level: 'Currently Learning' },
      { name: 'DeepEval', level: 'Currently Learning' },
      { name: 'Ragas', level: 'Currently Learning' },
    ],
  },
  {
    id: 'security-testing',
    category: 'Security Testing',
    summary: 'Foundational exposure to HTTP traffic inspection and network discovery.',
    items: [
      { name: 'Burp Suite', level: 'Currently Learning' },
      { name: 'Nmap', level: 'Currently Learning' },
    ],
  },
  {
    id: 'devops-cicd',
    category: 'DevOps & CI/CD',
    summary: 'Containerized test runners and automated GitHub Actions test workflows.',
    items: [
      { name: 'Docker', level: 'Currently Learning' },
      { name: 'GitHub Actions', level: 'Currently Learning' },
    ],
  },
];

export const experience: ExperienceItem[] = [
  {
    role: 'QA Intern (Paid Internship)',
    company: 'Home Ideas Technologies Private Limited',
    period: 'April 2026 – October 2026',
    duration: '6 Months',
    location: 'Tiruppur / Coimbatore, Tamil Nadu, India',
    summary:
      'Tested web, mobile, and AI-enabled applications in Agile/Scrum sprints—covering functional, compatibility, API, performance, and AI chatbot evaluation prior to release.',
    responsibilities: [
      'Executed functional, regression, smoke, and field validation testing across web and mobile applications to verify core user workflows and release readiness.',
      'Designed and maintained test cases covering positive, negative, boundary value, and end-to-end scenarios to expand requirement coverage across application modules.',
      'Identified, documented, tracked, and retested software defects related to UI rendering, form validation, navigation, file uploads, and functional behavior with developers.',
      'Validated cross-browser and cross-device compatibility using LambdaTest and BrowserStack across target environments.',
      'Performed REST API testing using Postman (HTTP methods, status codes, request/response bodies, authentication) and explored API automation with Python Requests and Newman.',
      'Evaluated application performance under varied user loads using Apache JMeter and k6, monitoring metrics with Grafana and Prometheus.',
      'Tested AI chatbots and AI agents for response accuracy, conversational flow, tool execution, and error handling.',
      'Documented test execution results, maintained defect reports in Jira, and participated in Agile/Scrum sprint ceremonies and defect triage.',
    ],
    tools: [
      'Manual Testing',
      'Jira',
      'BrowserStack',
      'LambdaTest',
      'Postman',
      'Newman',
      'Apache JMeter',
      'k6',
      'Grafana',
      'Prometheus',
      'AI Chatbot Testing',
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'hit-furnish',
    title: 'HIT Furnish',
    subtitle: 'Mobile Application Testing',
    category: 'Mobile QA & Multi-Device Testing',
    role: 'QA Intern',
    status: 'Internship Project',
    isLearning: false,
    description:
      'Tested mobile application modules and business workflows manually to verify functional accuracy, UI behavior, and multi-device compatibility.',
    technologies: ['Manual Testing', 'BrowserStack', 'LambdaTest', 'Mobile Devices', 'Jira'],
    activities: [
      'Tested mobile application modules and business workflows manually to verify functional accuracy and UI behavior.',
      'Executed compatibility testing across physical mobile devices, BrowserStack, and LambdaTest to identify device-specific defects.',
      'Logged reproducible defects and verified fixes across updated mobile builds.',
    ],
    reportPreview: {
      scopeLabel: 'Mobile QA & Multi-Device Scope',
      checklist: [
        'Mobile module & business workflow validation',
        'Physical device, BrowserStack & LambdaTest testing',
        'UI rendering & field validation checks',
        'Defect logging & fix re-verification',
      ],
      artifactNote: 'Internship project from Home Ideas Technologies Private Limited.',
    },
  },
  {
    id: 'vigoe-ai',
    title: 'Vigoe AI',
    subtitle: 'Website & Performance Testing',
    category: 'Web Functional & Performance QA',
    role: 'QA Intern',
    status: 'Internship Project',
    isLearning: false,
    description:
      'Executed manual functional and UI testing across Vigoe website modules alongside JMeter load, stress, spike, and endurance scenarios monitored with Prometheus and Grafana.',
    technologies: ['Apache JMeter', 'Prometheus', 'Grafana', 'Postman', 'Manual Testing'],
    activities: [
      'Executed manual functional and UI testing across website modules and end-to-end user journeys.',
      'Designed and ran Load, Stress, Spike, and Endurance performance test scenarios in Apache JMeter under varied workload conditions.',
      'Monitored and analyzed response time, throughput, and error-rate metrics using Prometheus and Grafana.',
    ],
    reportPreview: {
      scopeLabel: 'Performance & Functional QA Scope',
      checklist: [
        'JMeter Load, Stress, Spike & Endurance test plans',
        'Prometheus & Grafana response time, throughput & error-rate monitoring',
        'End-to-end website UI & functional journey checks',
        'REST API verification via Postman',
      ],
      artifactNote: 'Internship project from Home Ideas Technologies Private Limited.',
    },
  },
  {
    id: 'hit-chronicle',
    title: 'HIT Chronicle',
    subtitle: 'Compatibility & Regression Testing',
    category: 'Web Compatibility & Defect Lifecycle QA',
    role: 'QA Intern',
    status: 'Internship Project',
    isLearning: false,
    description:
      'Performed functional, compatibility, and regression testing across HIT Chronicle website pages to ensure UI consistency, responsiveness, and navigation stability.',
    technologies: ['Compatibility Testing', 'Regression Testing', 'LambdaTest', 'Chrome DevTools'],
    activities: [
      'Performed functional and regression test execution across website pages to verify UI consistency and navigation stability.',
      'Checked responsive layouts and cross-browser rendering across desktop and mobile environments.',
      'Documented defects and conducted post-fix retesting to confirm expected application behavior.',
    ],
    reportPreview: {
      scopeLabel: 'Compatibility & Regression Scope',
      checklist: [
        'Cross-browser UI consistency & navigation checks',
        'Responsive viewport & layout verification',
        'Regression suite execution across updated pages',
        'Defect lifecycle tracking & post-fix retesting',
      ],
      artifactNote: 'Internship project from Home Ideas Technologies Private Limited.',
    },
  },
  {
    id: 'hit-learn',
    title: 'HIT Learn',
    subtitle: 'Mobile Application Testing',
    category: 'Mobile QA & Compatibility Testing',
    role: 'QA Intern',
    status: 'Internship Project',
    isLearning: false,
    description:
      'Performed manual functional and cross-device compatibility testing for the HIT Learn mobile application across physical devices, BrowserStack, and LambdaTest.',
    technologies: ['Manual Testing', 'BrowserStack', 'LambdaTest', 'Mobile QA'],
    activities: [
      'Performed manual functional testing across mobile navigation flows, UI elements, and core user workflows.',
      'Conducted cross-device and operating system compatibility testing across physical mobile devices, BrowserStack, and LambdaTest.',
      'Reported issues with reproduction steps and verified fixes before release.',
    ],
    reportPreview: {
      scopeLabel: 'Mobile QA & Compatibility Scope',
      checklist: [
        'Mobile navigation flows & core learning workflows',
        'Cross-OS testing on physical devices, BrowserStack & LambdaTest',
        'UI element alignment & boundary checks',
        'Defect verification & regression testing',
      ],
      artifactNote: 'Internship project from Home Ideas Technologies Private Limited.',
    },
  },
  {
    id: 'hit-pro',
    title: 'HIT Pro',
    subtitle: 'Mobile Application Testing',
    category: 'Scenario Validation & Retesting',
    role: 'QA Intern',
    status: 'Internship Project',
    isLearning: false,
    description:
      'Validated mobile functionality, navigation, and user workflows for HIT Pro through structured positive and negative test scenarios and verification retesting.',
    technologies: ['Manual Testing', 'Positive & Negative Scenarios', 'Mobile QA', 'Jira'],
    activities: [
      'Validated mobile functionality, navigation, and user workflows through structured positive and negative test scenarios.',
      'Logged defects with clear reproduction evidence and performed verification retesting following developer fixes.',
    ],
    reportPreview: {
      scopeLabel: 'Scenario Validation & Retesting Scope',
      checklist: [
        'Structured positive & negative test scenarios',
        'Mobile navigation & workflow validation',
        'Defect logging & post-fix verification retesting',
      ],
      artifactNote: 'Internship project from Home Ideas Technologies Private Limited.',
    },
  },
  {
    id: 'ai-chatbot-testing',
    title: 'AI Chatbot Testing Framework',
    subtitle: 'Promptfoo & LLM Evaluation',
    category: 'AI QA · Learning Project',
    role: 'QA Automation Learner',
    status: 'Learning Project (In Progress)',
    isLearning: true,
    description:
      'Ongoing hands-on learning project building structured LLM & chatbot evaluation workflows using Promptfoo, DeepEval, and Ragas.',
    technologies: ['Promptfoo', 'DeepEval', 'Ragas', 'Python'],
    activities: [
      'Learning to structure YAML-based prompt test suites and assertion rules in Promptfoo.',
      'Exploring RAG and LLM evaluation concepts including faithfulness, relevance, and hallucination checks.',
      'Practicing repeatable evaluation workflows for conversational AI and chatbot outputs.',
    ],
    reportPreview: {
      scopeLabel: 'Learning Roadmap & Practice Scope',
      checklist: [
        'Prompt regression test cases with expected output assertions',
        'Adversarial & edge-case prompt testing practice',
        'Exploring Ragas & DeepEval evaluation metrics',
      ],
      artifactNote: 'In-progress learning project — actively developing test suites.',
    },
  },
  {
    id: 'api-automation-testing',
    title: 'API Automation Testing',
    subtitle: 'Python Requests, Postman & Newman',
    category: 'API Automation · Learning Project',
    role: 'QA Automation Learner',
    status: 'Learning Project (In Progress)',
    isLearning: true,
    description:
      'Practice project expanding internship Postman and Newman API testing experience into automated Python Requests and Pytest scripts.',
    technologies: ['Python Requests', 'Pytest', 'Postman', 'Newman'],
    activities: [
      'Structuring reusable Postman collections with environment variables and response assertions.',
      'Running automated CLI collection checks with Newman for repeatable API verification.',
      'Learning to write Python Requests & Pytest scripts for status codes, schema checks, and negative cases.',
    ],
    reportPreview: {
      scopeLabel: 'API Automation Practice Scope',
      checklist: [
        'GET/POST/PUT/DELETE status & JSON payload assertions',
        'Negative & boundary input test cases',
        'Newman CLI report generation & Python Requests practice',
      ],
      artifactNote: 'In-progress learning project expanding Postman/Newman work into Python.',
    },
  },
  {
    id: 'docker-qa-automation',
    title: 'Docker-Based QA Automation',
    subtitle: 'Selenium & API Testing in Containers',
    category: 'Automation & CI/CD · Learning Project',
    role: 'QA Automation Learner',
    status: 'Learning Project (In Progress)',
    isLearning: true,
    description:
      'Learning project focused on packaging Python Selenium and API test scripts inside Docker containers and automating runs with GitHub Actions.',
    technologies: ['Docker', 'Python', 'Selenium', 'GitHub Actions'],
    activities: [
      'Practicing UI test scripts with Python and Selenium WebDriver.',
      'Learning Dockerfile configuration to run browser and API tests in consistent environments.',
      'Exploring GitHub Actions workflow files to automate test execution on repository updates.',
    ],
    reportPreview: {
      scopeLabel: 'Containerized QA Practice Scope',
      checklist: [
        'Python + Selenium headless browser test setup',
        'Dockerized test runner environment configuration',
        'GitHub Actions workflow trigger practice',
      ],
      artifactNote: 'In-progress learning project — building reproducible CI test runners.',
    },
  },
];

export const featuredGitHubRepos: GitHubRepoItem[] = [
  {
    name: 'portfolio',
    description:
      'Personal QA Engineering portfolio built with React, TypeScript, and Tailwind CSS, deployed via GitHub Actions to GitHub Pages.',
    language: 'TypeScript',
    htmlUrl: 'https://github.com/vijaye21/portfolio',
    topics: ['React', 'TypeScript', 'Tailwind CSS', 'GitHub Pages'],
  },
  {
    name: 'jmeter',
    description:
      'Performance testing practice repository for Apache JMeter scripts, test notes, and load-testing experiments.',
    language: 'JMeter / Practice',
    htmlUrl: 'https://github.com/vijaye21/jmeter',
    topics: ['Apache JMeter', 'Performance Testing'],
  },
  {
    name: 'Building-simple-game-with-gemini-model',
    description:
      'Interactive web game experiment exploring Gemini AI model integration with HTML and JavaScript.',
    language: 'HTML / JavaScript',
    htmlUrl: 'https://github.com/vijaye21/Building-simple-game-with-gemini-model',
    topics: ['Gemini', 'HTML', 'JavaScript'],
  },
  {
    name: 'Weatherapp',
    description:
      'JavaScript web application fetching and displaying live weather data—useful for practicing UI and API validation.',
    language: 'JavaScript',
    htmlUrl: 'https://github.com/vijaye21/Weatherapp',
    topics: ['JavaScript', 'API Integration'],
  },
  {
    name: 'practiceportfolio',
    description:
      'Early QA Automation Engineer portfolio draft built with semantic HTML, CSS, and vanilla JavaScript.',
    language: 'HTML / CSS',
    htmlUrl: 'https://github.com/vijaye21/practiceportfolio',
    topics: ['HTML', 'CSS', 'JavaScript'],
  },
];

export const certifications: CertificationItem[] = [
  {
    title: 'Software Testing',
    issuer: 'University of Leeds',
    platform: 'Coursera',
    completionDate: '',
    credentialUrl: '',
  },
  {
    title: 'Python Selenium',
    issuer: 'Packt',
    platform: 'Coursera',
    completionDate: '',
    credentialUrl: '',
  },
  {
    title: 'Postman and Newman',
    issuer: 'Packt',
    platform: 'Coursera',
    completionDate: '',
    credentialUrl: '',
  },
  {
    title: 'Master JMeter on Live Apps for Performance Testing',
    issuer: 'Packt',
    platform: 'Coursera',
    completionDate: '',
    credentialUrl: '',
  },
  {
    title: 'Prompt Engineering',
    issuer: 'Vanderbilt University',
    platform: 'Coursera',
    completionDate: '',
    credentialUrl: '',
  },
  {
    title: 'Burp Suite',
    issuer: 'Packt',
    platform: 'Coursera',
    completionDate: '',
    credentialUrl: '',
  },
  {
    title: 'JavaScript',
    issuer: 'Meta',
    platform: 'Coursera',
    completionDate: '',
    credentialUrl: '',
  },
  {
    title: 'Git and GitHub',
    issuer: 'Packt',
    platform: 'Coursera',
    completionDate: '',
    credentialUrl: '',
  },
  {
    title: 'Jira',
    issuer: 'Coursera Project Network',
    platform: 'Coursera',
    completionDate: '',
    credentialUrl: '',
  },
  {
    title: 'Docker',
    issuer: 'Google',
    platform: 'Coursera',
    completionDate: '',
    credentialUrl: '',
  },
  {
    title: 'GitHub Actions',
    issuer: 'Duke University',
    platform: 'Coursera',
    completionDate: '',
    credentialUrl: '',
  },
];

export const currentLearningTracks = [
  {
    topic: 'AI Application & LLM Evaluation',
    tools: 'Promptfoo, DeepEval, Ragas',
    focus: 'Structured prompt assertions, chatbot quality checks, and RAG evaluation metrics.',
  },
  {
    topic: 'Web & Mobile Test Automation',
    tools: 'Python, Selenium, Pytest, Appium, Maestro',
    focus: 'Automating browser regressions and cross-platform mobile user journeys.',
  },
  {
    topic: 'Containerized QA & CI/CD',
    tools: 'Docker, GitHub Actions, Python Requests',
    focus: 'Packaging test suites in Docker and automating API/UI checks on every commit.',
  },
];

export const testingWorkflow = [
  {
    id: 1,
    stage: 'Requirement Analysis',
    description:
      'Review user stories, acceptance criteria, and edge cases early to clarify expected behavior and test scope.',
  },
  {
    id: 2,
    stage: 'Test Planning & Design',
    description:
      'Design positive, negative, boundary-value, compatibility, and API test scenarios aligned with release priorities.',
  },
  {
    id: 3,
    stage: 'Execution & API/Load Checks',
    description:
      'Execute manual test cases, run Postman/Newman API collections, and evaluate performance with JMeter, Grafana, and Prometheus.',
  },
  {
    id: 4,
    stage: 'Defect Reporting & Triage',
    description:
      'Log clear, reproducible defects in Jira with steps, environment details, and screenshots so engineers can resolve issues quickly.',
  },
  {
    id: 5,
    stage: 'Regression & Sign-Off',
    description:
      'Retest resolved defects, verify cross-browser/device compatibility, and validate build readiness for release.',
  },
];

export const education: EducationItem[] = [
  {
    degree: 'Bachelor of Engineering (B.E.) in Computer Science',
    institution: 'Dr. N.G.P. Institute of Technology',
    period: 'September 2021 – April 2025',
    grade: 'CGPA: 7.29 / 10',
    level: 'undergraduate',
  },
  {
    degree: 'Higher Secondary (12th Grade)',
    institution: 'Sri Hayakgrevar Vidhyalaya Matric. Hr. Sec. School',
    period: 'March 2019 – May 2021',
    grade: '90.2% (May 2021)',
    level: 'hsc',
  },
  {
    degree: 'Secondary (10th Grade)',
    institution: 'Sri Hayakgrevar Vidhyalaya Matric. Hr. Sec. School',
    period: 'Completed March 2019',
    grade: '88.4% (Mar 2019)',
    level: 'sslc',
  },
];
