/**
 * Centralized engineering case studies.
 * Add new projects to `projects` without modifying any component logic.
 */

export const projectFilters = [
  'All Projects',
  'AI/ML',
  'Full Stack',
  'Backend',
  'Cloud & DevOps',
  'Hackathons',
];

export const projects = [
  {
    id: 'careerlens-ai',
    index: '01',
    featured: true,
    title: 'CareerLens AI',
    subtitle: 'Intelligent Resume Analyzer & Job Matcher',
    categoryLabel: 'Featured Case Study · AI/ML & Full Stack',
    categories: ['AI/ML', 'Full Stack', 'Backend'],
    summary:
      'An AI-powered resume analysis platform that evaluates candidate resumes, matches relevant jobs, identifies skill gaps, and provides career recommendations.',
    problem:
      'Candidates often struggle to evaluate how closely their resume matches a target role, which technical skills are missing, and what concrete improvements will strengthen their application.',
    approach:
      'Separated the user workflow into a fast React + Vite client and a Python FastAPI backend backed by SQLAlchemy persistence and Scikit-learn matching logic.',
    implementation:
      'Implemented resume upload and parsing endpoints, structured storage with SQLAlchemy, job-role similarity matching using Scikit-learn, skill-gap extraction, and tailored career recommendations.',
    features: [
      'Resume upload & evaluation',
      'Automated job matching',
      'Skill gap identification',
      'Career recommendations',
    ],
    technologies: ['React', 'Vite', 'Python', 'FastAPI', 'SQLAlchemy', 'Scikit-learn'],
    githubUrl: 'https://github.com/ShashiRaghava19/CareerLens-AI',
    liveUrl: 'https://career-lens-ai-murex.vercel.app/',
    previewType: 'careerlens',
    screenshotUrl: '', // Add '/assets/careerlens.png' if you capture a real screenshot
  },
  {
    id: 'talent-acquisition-engine',
    index: '02',
    featured: false,
    title: 'Enterprise Talent Acquisition & Candidate Pipeline Orchestration Engine',
    subtitle: 'Microservices Recruitment Management Platform',
    categoryLabel: 'Hackathon Project · Backend & Microservices',
    categories: ['Backend', 'Full Stack', 'Cloud & DevOps', 'Hackathons'],
    summary:
      'A microservices-based recruitment management platform designed to manage candidate information and recruitment pipeline workflows.',
    problem:
      'Managing candidate profiles, authentication, and multi-stage hiring workflows in a single tightly coupled codebase makes independent service evolution difficult.',
    approach:
      'Decomposed the platform into dedicated Spring Boot microservices coordinated behind an API Gateway with Eureka service discovery and JWT-based authentication.',
    implementation:
      'Built Java Spring Boot services backed by MySQL, configured Spring Cloud API Gateway and Netflix Eureka discovery, secured endpoints with JWT, and containerized services with Docker.',
    features: [
      'Microservices architecture',
      'Eureka service discovery',
      'Centralized API Gateway',
      'JWT authentication & pipeline workflows',
    ],
    technologies: ['Java', 'Spring Boot', 'Microservices', 'MySQL', 'Docker', 'API Gateway', 'Eureka'],
    githubUrl: '',
    liveUrl: '',
    previewType: 'microservices',
    screenshotUrl: '',
  },
  {
    id: 'gke-ingress-gateway',
    index: '03',
    featured: false,
    title: 'GKE Ingress and Gateway API Configuration',
    subtitle: 'Kubernetes Networking & Traffic Routing on GCP',
    categoryLabel: 'Cloud & DevOps · Kubernetes',
    categories: ['Cloud & DevOps'],
    summary:
      'A Google Kubernetes Engine project demonstrating application routing and gateway configuration using Kubernetes networking concepts.',
    problem:
      'Exposing containerized services cleanly in Kubernetes requires understanding how external HTTP traffic moves through Ingress rules, Gateway API resources, and internal Services.',
    approach:
      'Structured a GKE deployment comparing traditional Kubernetes Ingress configuration against the role-oriented Gateway API routing model.',
    implementation:
      'Defined Kubernetes Deployment and Service manifests on Google Cloud Platform (GKE), configured Ingress and Gateway API routing resources, and validated internal service communication.',
    features: [
      'Kubernetes deployment architecture',
      'Ingress configuration',
      'Gateway API routing',
      'Internal service communication',
    ],
    technologies: ['Google Cloud Platform', 'GKE', 'Kubernetes', 'Ingress', 'Gateway API'],
    githubUrl: '',
    liveUrl: '',
    previewType: 'gke',
    screenshotUrl: '',
  },
];
