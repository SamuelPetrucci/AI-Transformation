/** The named products in the AIT suite. Each has its own page under /products. */
export type SuiteProduct = {
  slug: string
  name: string
  tagline: string
  summary: string
  features: { title: string; text: string }[]
  price: string
  image?: { src: string; alt: string; width: number; height: number }
  link?: { href: string; label: string }
}

export const SUITE: SuiteProduct[] = [
  {
    slug: 'plans',
    name: 'AIT Plans',
    tagline: 'Show clients the house, and what it costs, before you build it.',
    summary: 'Home design and budgeting for builders and remodelers.',
    features: [
      { title: 'Design in 2D and 3D', text: 'An editable concept you can change with the client in the room.' },
      { title: 'Drawings and schedules', text: 'Plans, elevations and schedules as PDF, SVG or DXF. Concept drawings, not permit documents.' },
      { title: 'Cost and budget', text: 'A cost breakdown and budget planner for the project.' },
      { title: 'Client share link', text: 'The client comments and approves from a link.' },
    ],
    price: 'Founder special: from $99 a month, with $1,500 hands-on setup. Includes AIT Crew Hub, plus bug fixes and updates based on your needs.',
    image: { src: '/images/construction/app-budget.webp', alt: 'AIT Plans budget planner showing a sample project', width: 1800, height: 762 },
    link: { href: 'https://true-north-plans.vercel.app', label: 'Visit AIT Plans' },
  },
  {
    slug: 'crew-hub',
    name: 'AIT Crew Hub',
    tagline: 'Know who’s where, and what hours went into it.',
    summary: 'Crew scheduling, hours and timesheet approvals from a phone.',
    features: [
      { title: 'Schedule', text: 'Jobs on a calendar with a lead and crew assigned.' },
      { title: 'Hours and receipts', text: 'A weekly sheet per person, split across jobs, with receipts attached.' },
      { title: 'Approvals and export', text: 'Approve or return a week, then export approved hours as CSV.' },
      { title: 'Your own workspace', text: 'Your company name and logo. Other builders cannot see your data.' },
    ],
    price: 'Included with every AIT Plans founder tier.',
    link: { href: 'https://crew.aitransformationllc.com', label: 'Visit AIT Crew Hub' },
  },
  {
    slug: 'customer-management',
    name: 'Customer Management',
    tagline: 'One place for leads, jobs and customer history.',
    summary: 'A CRM set up around how your business works.',
    features: [
      { title: 'Your pipeline', text: 'Stages and roles matched to your process.' },
      { title: 'Connected', text: 'Integrations to your forms, text messages, email and payments.' },
      { title: 'Yours to keep', text: 'You own the system of record.' },
      { title: 'Team trained', text: 'We train your team, with retainer options for care.' },
    ],
    price: 'Quoted per project.',
    image: { src: '/images/work/ops-overview.jpg', alt: 'AI Transformation’s own CRM and operations dashboard', width: 1280, height: 800 },
  },
  {
    slug: 'ai-receptionist',
    name: 'AI Receptionist',
    tagline: 'Stop losing jobs to missed calls.',
    summary: 'A voice agent that answers your calls, with a dashboard of every one.',
    features: [
      { title: 'Answers in your words', text: 'Your greeting, hours and the questions you want every caller asked.' },
      { title: 'Escalates what it cannot solve', text: 'The details go to your team for follow-up.' },
      { title: 'Logs every lead', text: 'Caller details, outcome and transcript land in your dashboard.' },
    ],
    price: 'Quoted per setup.',
    image: { src: '/images/work/receptionist.jpg', alt: 'Voice receptionist dashboard, shown with sample data', width: 1280, height: 800 },
    link: { href: '/receptionist', label: 'Call our demo agent' },
  },
]
