// ============================================================
//  EDIT THIS FILE to make the site yours.
//  Every page reads its content from here — no need to touch
//  the components unless you want to change the design.
// ============================================================

export const profile = {
  name: 'Karthik Madarapu',
  role: 'Backend Engineer | Full-Stack Developer',
  tagline:
    'I build fast, clean web apps and backend APIs — and help local businesses get online through my agency, DREAM FLOW.',
  location: 'Toronto, ON',
  email: 'you@example.com',
  available: true, // shows the "Open to opportunities" badge on Home

  // Put your résumé at public/resume.pdf (or set to '' to hide the button)
  resume: '', // set to 'resume.pdf' once the file is in public/ (the link was a 404)

  // Get a free form ID at https://formspree.io → paste it here.
  // Leave empty and the contact form falls back to opening the visitor's email app.
  formspreeId: '',

  socials: [
    { label: 'GitHub', url: 'https://github.com/your-username' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/your-handle' },
  ],

  about: [
    "I'm a developer who likes building things people actually use — from REST APIs and data tools to complete websites for small businesses.",
    "Right now I'm going deeper on backend development (Python, Java, Kotlin) while running DREAM FLOW, a web development agency for local businesses.",
  ],
}

export const skills = [
  { group: 'Frontend', items: ['React', 'Next.js', 'JavaScript', 'HTML', 'CSS', 'Tailwind'] },
  { group: 'Backend', items: ['Python', 'Java', 'Kotlin', 'Node.js', 'REST APIs'] },
  { group: 'Data & Tools', items: ['SQL', 'Git', 'GitHub Actions', 'Pandas', 'Vite'] },
]

// Newest first. type: 'work' | 'education' | 'venture'
export const timeline = [
  {
    type: 'venture',
    title: 'Founder',
    org: 'DREAM FLOW',
    period: '2026 — Present',
    detail: 'Web development agency building websites for local businesses.',
  },
  {
    type: 'education',
    title: 'Your Program',
    org: 'Your College / University',
    period: '20XX — 2027',
    detail: 'Coursework in backend development, full-stack apps and applied data science.',
  },
]
