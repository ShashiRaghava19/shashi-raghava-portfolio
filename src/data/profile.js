/**
 * Centralized personal profile configuration for Regadi Shashi Raghava.
 * Edit this file to update bio details, social links, profile photo,
 * resume PDF path, email address, and contact form endpoint.
 */

export const profile = {
  name: 'Regadi Shashi Raghava',
  shortName: 'RSR',
  roleLabel: 'Computer Science Engineering Student',
  headline: 'Computer Science Student | Full Stack Developer | AI/ML Enthusiast',
  heroHeadline: 'Building Intelligent Solutions Through Code.',
  heroDescription:
    'I build practical software applications, explore intelligent technologies, and enjoy turning complex ideas into useful products.',

  // Academic summary (verified)
  academic: {
    university: 'KL University',
    degree: 'B.Tech – Computer Science and Engineering',
    degreeShort: 'B.Tech CSE',
    graduation: 'April 2028',
    graduationYear: 2028,
    cgpa: '8.7',
  },

  // Minimal technology strip below hero
  heroTechStrip: ['Python', 'Java', 'React', 'Spring Boot', 'FastAPI', 'SQL'],

  // Authentic About narrative
  aboutParagraphs: [
    'I am pursuing a B.Tech in Computer Science and Engineering at KL University (expected graduation April 2028, CGPA 8.7). My focus is on building a reliable foundation in data structures, algorithms, object-oriented programming, and database management systems.',
    'Outside coursework, I learn by shipping end-to-end systems. My projects span React frontends, Python FastAPI and Java Spring Boot backends, applied machine learning pipelines with Scikit-learn, and Kubernetes networking concepts on Google Cloud Platform.',
    'I am actively looking for software engineering internships and collaborative engineering environments where I can contribute to real products, learn from experienced engineers, and write clean, maintainable code.',
  ],

  interests: [
    'Software Engineering',
    'Full Stack Development',
    'Backend Engineering',
    'AI / Machine Learning',
    'Cloud Computing',
  ],

  // Social links (verified)
  social: {
    github: 'https://github.com/ShashiRaghava19',
    githubHandle: 'github.com/ShashiRaghava19',
    linkedin: 'https://www.linkedin.com/in/shashi-raghava/',
    linkedinHandle: 'linkedin.com/in/shashi-raghava',
  },

  // Verified email address
  email: 'shashiraghava30@gmail.com',
  emailPlaceholder: 'shashiraghava30@gmail.com',

  // Configurable profile photo path.
  // Save your photo to /public/assets/profile.jpg and set:
  // photoUrl: '/assets/profile.jpg'
  photoUrl: '',
  photoAlt: 'Portrait of Regadi Shashi Raghava',

  // Configurable resume PDF path.
  // Save your PDF to /public/assets/Shashi_Raghava_Resume.pdf and set:
  // resumeUrl: '/assets/Shashi_Raghava_Resume.pdf'
  resumeUrl: '',
  resumeFileName: 'Shashi_Raghava_Resume.pdf',

  // Configurable contact form endpoint (Formspree, Web3Forms, or custom backend).
  // Leave empty until configured; the UI will not fake a submission.
  contactForm: {
    endpoint: '',
    method: 'POST',
  },
};

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];
