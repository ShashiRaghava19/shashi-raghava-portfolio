/**
 * Verified achievements & milestones.
 *
 * Keep this list strictly factual. Do not invent awards, hackathon ranks,
 * competitive programming ratings, or placement offers.
 *
 * Example entry when you earn a verified achievement:
 * {
 *   id: 'example-award',
 *   title: 'Finalist — University Hackathon 2027',
 *   issuer: 'KL University',
 *   date: 'March 2027',
 *   category: 'Hackathon',
 *   description: 'Short factual summary of the achievement.',
 *   proofUrl: 'https://...', // optional
 * }
 */

export const achievements = [];

/**
 * Factual academic & engineering snapshot displayed alongside
 * the achievements section. All values are directly verified.
 */
export const verifiedHighlights = [
  {
    id: 'cgpa',
    value: '8.7',
    suffix: '/10',
    label: 'Current CGPA',
    detail: 'B.Tech CSE · KL University',
    numeric: true,
    target: 8.7,
    decimals: 1,
  },
  {
    id: 'graduation',
    value: '2028',
    suffix: '',
    label: 'Graduation Year',
    detail: 'Expected April 2028',
    numeric: false,
  },
  {
    id: 'projects',
    value: '3',
    suffix: '',
    label: 'Documented Projects',
    detail: 'AI/ML · Microservices · GKE',
    numeric: true,
    target: 3,
    decimals: 0,
  },
  {
    id: 'courses',
    value: '8',
    suffix: '',
    label: 'Listed Certifications',
    detail: 'Credentials pending upload',
    numeric: true,
    target: 8,
    decimals: 0,
  },
];
