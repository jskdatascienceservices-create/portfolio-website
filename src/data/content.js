/* ============================================================================
 *  ALL SITE CONTENT LIVES HERE.
 *  Edit this file to change the site — you should not need to touch any
 *  component to update copy, projects, links, or images.
 *
 *  IMAGES
 *  ------
 *  Every image is written as:   { src: null, label: 'What goes here — 1200x1500' }
 *
 *  While `src` is null the site renders a labelled placeholder box showing the
 *  label text, so you can see exactly what is missing and where.
 *  To add a real image: drop the file in /public and set
 *      src: '/my-photo.jpg'
 *  The label is then used as the alt text, so keep it descriptive.
 * ========================================================================= */

export const meta = {
  name: 'Himanshu Khudriya',
  initials: 'HK',
  role: 'Data Science & Analytics',
  title: 'Himanshu Khudriya — Data, Decisions & Loomvex',
  description:
    'Himanshu Khudriya — B.Tech ECE student working in analytics and applied data science, and building Loomvex for textile mills. Explore projects in Python, SQL, Excel, Tableau and Power BI.',
  // Optional: set your final Vercel/custom-domain URL here. On Vercel the
  // deployment URL is detected at build time if you leave this empty.
  siteUrl: '',
  socialImage: '/portrait.jpg',
}

// Interface copy is editable here too; components only define the layout.
export const ui = {
  skipLink: 'Skip to content',
  loader: 'Preparing portfolio',
  menu: 'Menu',
  closeMenu: 'Close menu',
  openMenu: 'Open menu',
  menuTitle: 'Explore',
  home: 'Back to top',
  journeyTitle: 'The Journey',
  journeyHint: 'Scroll to move through the story',
  journeyStaticHint: 'Swipe or use the arrow keys to explore',
  journeyRegion: 'Journey milestones',
  projectsTitle: 'Selected Work',
  projectLabels: { problem: 'Problem', approach: 'Approach', result: 'Result' },
  projectPreview: 'Switch project preview',
  previewHint: 'Tap / click to switch view',
  alternateView: 'Alternate view',
  primaryView: 'Primary view',
  skillsTitle: 'The Toolkit',
  skillLevelsTitle: 'Self-assessed proficiency',
  skillLevelsNote: 'Personal estimates from my original portfolio, not test scores.',
  skillTableLabel: 'View proficiency as a table',
  skillColumn: 'Skill',
  levelColumn: 'Proficiency',
  pauseMotion: 'Pause marquee',
  resumeMotion: 'Resume marquee',
  certificationTitle: 'Certification',
  contactTitle: 'Let’s Talk',
  emailAction: 'Email me',
  imagePlaceholder: 'Image placeholder',
  placeholderFallback: 'Add your image',
  noScript: 'Enable JavaScript to explore the animated portfolio. You can still reach me below.',
}

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  // Shown in huge condensed type. Each string is its own line.
  nameLines: ['HIMANSHU', 'KHUDRIYA'],
  eyebrow: 'Data Science & Analytics',
  // Small print beside the portrait.
  standfirst:
    'B.Tech ECE student in Bhilwara. I build Loomvex — production-tracking software for textile mills — and turn raw datasets into decisions.',
  location: 'Bhilwara, Rajasthan — IN',
  // The hero uses ONE photo rendered two ways: a desaturated base layer, and a
  // full-colour version revealed under the cursor. Replace this to change both.
  portrait: { src: '/portrait.jpg', label: 'Portrait of Himanshu Khudriya' },
  portraitHint: 'Move your cursor to reveal another side',
  portraitTapHint: 'Colour / mono',
  portraitToggle: 'Show portrait in full colour',
  signature: 'Data-driven. Always in motion.',
  cta: { label: 'Explore my work', href: '#projects' },
}

export const about = {
  heading: 'The Brief',
  // Each word lights up as you scroll. Keep it punchy — 35-55 words reads best.
  statement:
    'Most businesses already write the numbers down. On paper, in a register, in a spreadsheet nobody opens. I turn that into something you can act on before the shift ends — not dashboards for their own sake, but answers, fast enough to still matter.',
  // Small stat block beside the statement.
  facts: [
    { k: 'Base', v: 'Bhilwara, Rajasthan' },
    { k: 'Program', v: 'B.Tech ECE — Year 3' },
    { k: 'Building', v: 'Loomvex — JSK DataX' },
    { k: 'Status', v: 'Open to opportunities' },
  ],
}

/* Only the certification date was supplied in the original portfolio.
 * Undated milestones use descriptive labels instead of invented years.
 * Replace each `year` with your actual date whenever you want. */
export const journey = [
  {
    year: 'Foundation',
    title: 'B.Tech ECE',
    body: 'Started Electronics & Communication Engineering at M.L.V. Textile and Engineering College, Bhilwara.',
    image: { src: null, label: 'College / campus photo — 1000x1250' },
  },
  {
    year: 'Exploration',
    title: 'The Turn To Data',
    body: 'Most of my hours stopped going into circuits and started going into datasets. Built a working toolkit across Python, SQL, Excel, Tableau and Power BI.',
    image: { src: null, label: 'Desk / working photo — 1000x1250' },
  },
  {
    year: 'Recognition',
    title: 'Noticed',
    body: 'Published the Himalayan expeditions analysis on LinkedIn. It got picked up and noticed by Maven Analytics.',
    image: { src: null, label: 'Screenshot of the LinkedIn post — 1000x1250' },
  },
  {
    year: 'Jul 2026',
    title: 'Certified',
    body: 'Completed the 8-week Data Science with AI certificate from Internshala.',
    image: { src: null, label: 'Certificate image — 1000x1250' },
  },
  {
    year: 'Now',
    title: 'Loomvex Ships',
    body: 'Built, sold and supported solo under JSK DataX Services. Production tracking for the weaving mills of Bhilwara.',
    image: { src: null, label: 'Loomvex dashboard or a mill floor — 1000x1250' },
  },
]

/* Projects grid. `image` is the resting state, `hoverImage` is swapped in on
 * hover (desktop) or tap (touch). Leave either null for a placeholder. */
export const projects = [
  {
    id: 'loomvex',
    index: '01',
    title: 'Loomvex',
    subtitle: 'Production Tracking for Textile Mills',
    tags: ['Next.js', 'SaaS', 'Dashboards'],
    problem:
      'Small weaving mills still log shift output on paper. By the time a loom running 4% defects surfaces in a report, it has been running that way for a week.',
    approach:
      'Built and shipped the product solo — phone-based shift entry feeding a live dashboard of metres, defect %, revenue and target, with WhatsApp reports, per-loom defect alerts and yarn stock as days remaining.',
    result:
      'A live product on month-to-month plans, with Razorpay billing, encryption in transit and at rest, and per-mill row-level data isolation.',
    image: { src: null, label: 'Loomvex landing page — 1200x1500' },
    hoverImage: { src: null, label: 'Loomvex dashboard close-up — 1200x1500' },
    links: [{ label: 'Visit Live Site', href: 'https://jsk-datax.vercel.app/' }],
  },
  {
    id: 'himalayan',
    index: '02',
    title: 'Himalayan Expeditions',
    subtitle: 'Success & Risk Analysis',
    tags: ['Tableau', 'Python'],
    problem:
      'Decades of Himalayan expedition records with no clear read on success and risk patterns.',
    approach:
      'Cleaned and analysed the dataset in Python, then built exploratory Tableau visuals.',
    result: 'Published on LinkedIn — picked up and noticed by Maven Analytics.',
    image: { src: null, label: 'Tableau dashboard screenshot — 1200x1500' },
    hoverImage: { src: null, label: 'Detail view / chart close-up — 1200x1500' },
    links: [
      { label: 'View Report (PDF)', href: '/himalayan-expeditions-analysis.pdf' },
    ],
  },
  {
    id: 'funnel',
    index: '03',
    title: 'E-Commerce Funnel',
    subtitle: 'Marketing Conversion Analysis',
    tags: ['Excel', 'Tableau', 'Python'],
    problem:
      'Maven Fuzzy Factory dataset — finding where the marketing funnel was leaking conversions.',
    approach:
      'Cross-tool analysis spanning Excel, Tableau and Python to trace every funnel stage.',
    result:
      'A clear funnel-stage breakdown highlighting where drop-off concentrated.',
    image: { src: null, label: 'Funnel chart — 1200x1500' },
    hoverImage: { src: null, label: 'Workbook / analysis detail — 1200x1500' },
    links: [{ label: 'View Report (PDF)', href: '/maven-fuzzy-factory.pdf' }],
  },
  {
    id: 'abg',
    index: '04',
    title: 'ABG Motors',
    subtitle: 'Market Entry Classification',
    tags: ['Logistic Regression', 'Excel'],
    problem:
      'Predicting customer segments for a market-entry decision across Japan and India.',
    approach: 'Capstone project — logistic regression modelling on customer data.',
    result: 'Delivered as a multi-sheet Excel workbook with embedded charts.',
    image: { src: null, label: 'Model output / confusion matrix — 1200x1500' },
    hoverImage: { src: null, label: 'Excel workbook view — 1200x1500' },
    // No link: the .xlsx was never uploaded. Drop it in /public and add:
    // links: [{ label: 'View Workbook', href: '/abg-motors-classification.xlsx' }],
    links: [],
  },
  {
    id: 'manufacturing',
    index: '05',
    title: 'Manufacturing Productivity',
    subtitle: 'Data Cleaning & Dashboard',
    tags: ['Excel', 'Tableau'],
    problem: 'A messy manufacturing workbook with unreliable efficiency metrics.',
    approach:
      'Cleaned and restructured the data, unpivoted downtime records, corrected the metrics.',
    result: 'A Tableau-ready dataset with accurate, trustworthy efficiency figures.',
    image: { src: null, label: 'Before / after of the data — 1200x1500' },
    hoverImage: { src: null, label: 'Final dashboard — 1200x1500' },
    links: [],
  },
  {
    id: 'datacraft',
    index: '06',
    title: 'DataCraft',
    subtitle: 'Interactive Learning Platform',
    tags: ['HTML/CSS/JS', 'EdTech'],
    problem:
      'Beginners in India need an approachable, practical way to learn data science.',
    approach:
      'Built a full interactive learning platform as a single-file web app, with gamification and India-market examples.',
    result: 'Expandable curriculum modules ready to teach real beginners.',
    image: { src: null, label: 'DataCraft interface — 1200x1500' },
    hoverImage: { src: null, label: 'A lesson module — 1200x1500' },
    links: [],
  },
  {
    id: 'co2',
    index: '07',
    title: 'World CO₂ & Economy',
    subtitle: 'Emissions vs Economic Indicators',
    tags: ['Excel', 'Tableau', 'Python'],
    problem:
      'Understanding how national CO₂ emissions relate to broader economic indicators across countries.',
    approach:
      'Combined global emissions and economic datasets, analysed in Excel and Python, visualised in Tableau.',
    result:
      'A clear cross-country view of the link between emissions and economic activity.',
    image: { src: null, label: 'World map visual — 1200x1500' },
    hoverImage: { src: null, label: 'Scatter / correlation chart — 1200x1500' },
    links: [
      { label: 'CO₂ Report', href: '/world-co2-emissions.pdf' },
      { label: 'Economic Data', href: '/world-economy-data.pdf' },
    ],
  },
]

/* The marquee. Repeated automatically — no need to duplicate entries. */
export const skills = [
  'PYTHON',
  'SQL',
  'EXCEL',
  'TABLEAU',
  'POWER BI',
]

/* Shown as a secondary list under the marquee, with proficiency bars. */
export const skillLevels = [
  { label: 'Python', value: 88 },
  { label: 'SQL', value: 82 },
  { label: 'Excel', value: 92 },
  { label: 'Tableau', value: 85 },
  { label: 'Power BI', value: 78 },
]

export const certifications = [
  {
    name: 'Data Science with AI — 8-Week Certificate',
    issuer: 'Internshala',
    date: 'July 2026',
  },
]

export const contact = {
  closingLine: ['GOT A', 'PROJECT?'],
  blurb:
    'Open to analytics roles, freelance data work, and conversations with mills or SMEs that want their own numbers back.',
  email: 'jskdatascienceservices@gmail.com',
  socials: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/himanshu-khudria-50943b350',
    },
    { label: 'GitHub', href: 'https://github.com/jskdatascienceservices-create' },
    { label: 'Loomvex', href: 'https://jsk-datax.vercel.app/' },
  ],
  footerNote: 'Built with data, not templates.',
}
