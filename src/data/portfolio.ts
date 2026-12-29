export interface WebProject {
  id: string;
  index: string;
  title: string;
  category: string;
  url: string;
  displayHost: string;
  summary: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  stack: string[];
}

export interface VideoReel {
  id: string;
  index: string;
  shortcode: string;
  title: string;
  style: string;
  durationSec: number;
  url: string;
  embedUrl: string;
  poster: string;
  posterAlt: string;
  tools: string[];
  description: string;
  filterClass: string;
  scenes: {
    startRatio: number;
    endRatio: number;
    caption: string;
    note: string;
  }[];
}

export interface CodeFile {
  id: 'dental' | 'taj' | 'wedding' | 'theme';
  filename: string;
  projectLabel: string;
  language: 'tsx' | 'css';
  description: string;
  code: string;
}

export interface WhatIDoCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export interface JourneyMilestone {
  id: string;
  role: string;
  org: string;
  period: string;
  description: string;
}

export interface TechSphereItem {
  id: string;
  label: string;
  shortLabel: string;
  category: 'web' | 'video' | 'ai';
  accent: string;
  detail: string;
}

export const PROFILE = {
  name: 'Raghav',
  initials: 'RN',
  role: 'Full-Stack Developer & Video Editor',
  rotatingRoles: ['Full-Stack Developer', 'Video Editor', 'Freelance Creator'],
  location: 'Chandigarh, India',
  origin: 'Uttarakhand, India',
  email: 'raghavnegi307@gmail.com',
  instagramHandle: 'raghav.nox',
  instagramUrl: 'https://www.instagram.com/raghav.nox/',
  githubHandle: 'raghavfullstack7-ux',
  githubUrl: 'https://github.com/raghavfullstack7-ux',
  aboutLead:
    "I'm Raghav — a Full-Stack Developer and Video Editor from Uttarakhand, currently living in Chandigarh, India. I turn business ideas into fast, responsive websites and engaging visual content that help brands grow online.",
  aboutBody:
    'Having completed my 10th and 12th education, I built my craft through practical learning, personal projects, and real freelance work across restaurants, salons, dental clinics, and wedding platforms. My goal is simple: keep learning, create meaningful digital experiences, and help businesses grow through technology and creativity.',
};

export const WHAT_I_DO: WhatIDoCard[] = [
  {
    id: 'web-dev',
    title: 'Web Development',
    subtitle: 'Full-Stack & Responsive Builds',
    description:
      'From restaurant and salon websites to dental clinic and wedding planner platforms, I craft responsive, fast, and user-friendly websites that turn visitors into customers.',
    tags: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'React',
      'Tailwind CSS',
      'Git & GitHub',
      'Vercel',
    ],
  },
  {
    id: 'video-design',
    title: 'Video & Design',
    subtitle: 'Reels, Visuals & AI Workflows',
    description:
      'Alongside web development, I edit high-retention vertical reels, promotional cuts, and crisp social visuals — accelerated by modern AI tools for voiceovers, ideation, and workflow speed.',
    tags: [
      'CapCut',
      'Alight Motion',
      'PicsArt',
      'Canva',
      'Photoshop',
      'Claude',
      'Google Gemini',
      'ElevenLabs',
    ],
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'foundations',
    role: 'School Education & Self-Learning',
    org: 'Uttarakhand, India',
    period: '10th & 12th',
    description:
      'Completed 10th and 12th education while developing hands-on curiosity for web technologies, interface design, and creative digital media through independent practice.',
  },
  {
    id: 'video-craft',
    role: 'Video Editor & Visual Designer',
    org: 'Instagram · @raghav.nox',
    period: 'Creator Path',
    description:
      'Built practical editing fluency across CapCut, Alight Motion, PicsArt, Canva, and Photoshop — delivering rhythmic vertical reels, transitions, and sharp graphic design.',
  },
  {
    id: 'freelance-now',
    role: 'Freelance Full-Stack Developer & Editor',
    org: 'Chandigarh, India',
    period: 'NOW',
    description:
      'Helping local businesses and individuals build their online presence with responsive websites for dental clinics, restaurants, salons, and wedding planners alongside engaging reel edits.',
  },
];

export const WEB_PROJECTS: WebProject[] = [
  {
    id: 'dental-clinic',
    index: '01',
    title: 'Dental Clinic Website',
    category: 'Healthcare Platform',
    url: 'https://dental-clinic-website-six-blush.vercel.app/',
    displayHost: 'dental-clinic-website-six-blush.vercel.app',
    summary:
      'A calm, mobile-first dental practice website designed for clarity, treatment discovery, and straightforward patient appointment booking.',
    image: '/src/assets/images/preview_dental_clinic_1798551628424.jpg',
    imageAlt: 'Modern minimalist dental clinic interior with warm oak and brushed brass accents',
    highlights: [
      'Clean service directory for routine & cosmetic treatments',
      'Responsive booking section engineered for mobile visitors',
      'Fast static delivery deployed on Vercel',
    ],
    stack: ['Responsive UI', 'Frontend', 'Booking Flow', 'Vercel'],
  },
  {
    id: 'the-taj-restaurant',
    index: '02',
    title: 'The Taj Restaurant',
    category: 'Hospitality & Dining',
    url: 'https://the-taj-restaurant.vercel.app/',
    displayHost: 'the-taj-restaurant.vercel.app',
    summary:
      'An atmospheric dining experience website showcasing signature Indian cuisine, structured menu browsing, and effortless table reservation flows.',
    image: '/src/assets/images/preview_taj_restaurant_1798551629434.jpg',
    imageAlt: 'Candlelit Indian fine dining dishes plated on dark matte stoneware',
    highlights: [
      'Visual-first hero highlighting signature culinary presentation',
      'Easy-to-scan menu categories for quick mobile browsing',
      'Direct reservation and contact pathways for diners',
    ],
    stack: ['Responsive UI', 'Menu Architecture', 'Hospitality', 'Vercel'],
  },
  {
    id: 'wedding-planner',
    index: '03',
    title: 'Wedding Planner Website',
    category: 'Events & Celebrations',
    url: 'https://wedding-planner-three-steel.vercel.app/',
    displayHost: 'wedding-planner-three-steel.vercel.app',
    summary:
      'An editorial event planning website crafted to present wedding packages, venue storytelling, gallery highlights, and client inquiry flows.',
    image: '/src/assets/images/preview_wedding_planner_1798551631055.jpg',
    imageAlt: 'Twilight luxury Indian wedding courtyard lit with warm golden lights and florals',
    highlights: [
      'Warm editorial pacing tailored for celebration storytelling',
      'Clear service tiers and planning timeline breakdown',
      'Smooth responsive navigation across phones and desktops',
    ],
    stack: ['Editorial Layout', 'Visual Showcase', 'Inquiry Flow', 'Vercel'],
  },
];

export const VIDEO_REELS: VideoReel[] = [
  {
    id: 'reel-01',
    index: '01',
    shortcode: 'DfP57_npU3i',
    title: 'Urban Rhythm Cut',
    style: 'Cinematic Edit · 9:16',
    durationSec: 22,
    url: 'https://www.instagram.com/reel/DfP57_npU3i/?gwpx=bDUwY2EzcGJmdnA2',
    embedUrl: 'https://www.instagram.com/reel/DfP57_npU3i/embed/',
    poster: '/src/assets/images/reel_cinematic_edit_1798551631286.jpg',
    posterAlt: 'Rain-dampened Chandigarh brutalist architecture at blue hour with amber streetlight reflections',
    tools: ['CapCut', 'Alight Motion'],
    description:
      'High-contrast pacing with blue-hour color grading, clean beat-synced cuts, and moody urban atmosphere tailored for vertical retention.',
    filterClass: 'contrast-110 saturate-105',
    scenes: [
      { startRatio: 0, endRatio: 0.34, caption: 'Opening Hook', note: 'Slow zoom establisher & ambient sound cue' },
      { startRatio: 0.34, endRatio: 0.7, caption: 'Beat Transition Sequence', note: 'Speed-ramped cuts aligned to rhythm drops' },
      { startRatio: 0.7, endRatio: 1, caption: 'Final Grade & Hold', note: 'Teal-amber highlight push with clean end frame' },
    ],
  },
  {
    id: 'reel-02',
    index: '02',
    shortcode: 'DgIOW25Nm3_',
    title: 'Obsidian Product Motion',
    style: 'Commercial Reel · 9:16',
    durationSec: 18,
    url: 'https://www.instagram.com/reel/DgIOW25Nm3_/?gwpx=YnI3ZjZudW1oaXUw',
    embedUrl: 'https://www.instagram.com/reel/DgIOW25Nm3_/embed/',
    poster: '/src/assets/images/reel_product_motion_1798551632926.jpg',
    posterAlt: 'Matte black luxury fragrance bottle on basalt stone with golden rim lighting',
    tools: ['Alight Motion', 'Photoshop', 'CapCut'],
    description:
      'Sharp product-showcase edit built around dramatic rim lighting, smooth keyframe eases, and layered visual depth for brand feeds.',
    filterClass: 'contrast-115 brightness-100',
    scenes: [
      { startRatio: 0, endRatio: 0.36, caption: 'Silhouette Reveal', note: 'Rim-lit reveal through atmospheric haze' },
      { startRatio: 0.36, endRatio: 0.72, caption: 'Keyframe Macro Pan', note: 'Ease-in-out motion tracking product edge' },
      { startRatio: 0.72, endRatio: 1, caption: 'Hero Lockup', note: 'High-contrast closing frame for brand recall' },
    ],
  },
  {
    id: 'reel-03',
    index: '03',
    shortcode: 'DhJjEUahGDx',
    title: 'Atmosphere & Flavor Story',
    style: 'Hospitality Reel · 9:16',
    durationSec: 26,
    url: 'https://www.instagram.com/reel/DhJjEUahGDx/?lqvp=MWc5aDAyZGd6NG1jOQ==',
    embedUrl: 'https://www.instagram.com/reel/DhJjEUahGDx/embed/',
    poster: '/src/assets/images/preview_taj_restaurant_1798551629434.jpg',
    posterAlt: 'Moody candlelit Indian restaurant dining table with aromatic dishes',
    tools: ['CapCut', 'PicsArt', 'Canva'],
    description:
      'Warm hospitality reel cut designed to evoke dining ambiance, candlelit highlights, and crisp food textures for social discovery.',
    filterClass: 'contrast-105 saturate-115',
    scenes: [
      { startRatio: 0, endRatio: 0.32, caption: 'Table Ambience', note: 'Warm candlelit glow and soft rack focus' },
      { startRatio: 0.32, endRatio: 0.68, caption: 'Dish Highlight Cuts', note: 'Tight rhythmic cuts across plated textures' },
      { startRatio: 0.68, endRatio: 1, caption: 'Closing Invitation', note: 'Balanced dark fade suitable for caption CTA' },
    ],
  },
  {
    id: 'reel-04',
    index: '04',
    shortcode: 'DepBnY3B8gr',
    title: 'Twilight Event Highlight',
    style: 'Event Highlight · 9:16',
    durationSec: 30,
    url: 'https://www.instagram.com/reel/DepBnY3B8gr/?bqrl=MThqazJ2d3JpZGV1Mw==',
    embedUrl: 'https://www.instagram.com/reel/DepBnY3B8gr/embed/',
    poster: '/src/assets/images/preview_wedding_planner_1798551631055.jpg',
    posterAlt: 'Golden twilight wedding courtyard with string lights and floral aisle',
    tools: ['CapCut', 'Alight Motion', 'ElevenLabs'],
    description:
      'Story-driven evening highlight edit pairing warm golden-hour tones, clean cross-dissolves, and crisp pacing for wedding and event clients.',
    filterClass: 'contrast-110 saturate-110',
    scenes: [
      { startRatio: 0, endRatio: 0.35, caption: 'Dusk Courtyard Intro', note: 'Wide architectural establisher at twilight' },
      { startRatio: 0.35, endRatio: 0.72, caption: 'Lantern & Floral Montage', note: 'Smooth speed ramps with warm tone match' },
      { startRatio: 0.72, endRatio: 1, caption: 'Signature Outro', note: 'Lingering wide shot over glowing aisle' },
    ],
  },
];

export const CODE_FILES: CodeFile[] = [
  {
    id: 'dental',
    filename: 'DentalBooking.tsx',
    projectLabel: 'Dental Clinic Website',
    language: 'tsx',
    description: 'Accessible slot-selection booking card used to streamline mobile appointment requests.',
    code: `import { useState } from 'react';

const SLOTS = ['10:00 AM', '11:30 AM', '02:00 PM', '04:30 PM'];
const SERVICES = ['Checkup', 'Cleaning', 'Whitening'];

export function DentalBooking() {
  const [service, setService] = useState('Checkup');
  const [slot, setSlot] = useState(SLOTS[0]);
  const [booked, setBooked] = useState(false);

  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
      <h3 className="text-lg font-semibold text-white">Book Consultation</h3>
      <p className="mt-1 text-sm text-zinc-400">Select treatment and time.</p>

      <div className="mt-4 flex gap-2">
        {SERVICES.map((item) => (
          <button
            key={item}
            onClick={() => { setService(item); setBooked(false); }}
            className={service === item ? 'bg-teal-300 text-black' : 'text-zinc-300'}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {SLOTS.map((time) => (
          <button key={time} onClick={() => setSlot(time)}>{time}</button>
        ))}
      </div>

      <button onClick={() => setBooked(true)} className="mt-5 w-full rounded-lg bg-teal-300 py-2.5">
        {booked ? \`Confirmed · \${service} at \${slot}\` : 'Confirm Appointment'}
      </button>
    </section>
  );
}`,
  },
  {
    id: 'taj',
    filename: 'TajMenuFilter.tsx',
    projectLabel: 'The Taj Restaurant',
    language: 'tsx',
    description: 'Fast client-side category filter keeping restaurant menu browsing instant on phones.',
    code: `import { useState } from 'react';

const MENU = [
  { name: 'Butter Chicken', category: 'Mains', price: '₹420' },
  { name: 'Dal Makhani', category: 'Mains', price: '₹340' },
  { name: 'Paneer Tikka', category: 'Starters', price: '₹310' },
  { name: 'Garlic Naan', category: 'Breads', price: '₹95' },
];

export function TajMenuFilter() {
  const [active, setActive] = useState('All');
  const categories = ['All', 'Starters', 'Mains', 'Breads'];

  const visible = active === 'All'
    ? MENU
    : MENU.filter((dish) => dish.category === active);

  return (
    <div className="space-y-4">
      <nav className="flex gap-2">
        {categories.map((cat) => (
          <button key={cat} onClick={() => setActive(cat)}>{cat}</button>
        ))}
      </nav>
      <ul className="divide-y divide-zinc-800">
        {visible.map((dish) => (
          <li key={dish.name} className="flex justify-between py-2.5">
            <span>{dish.name}</span>
            <span className="tabular-nums text-teal-300">{dish.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}`,
  },
  {
    id: 'wedding',
    filename: 'WeddingChecklist.tsx',
    projectLabel: 'Wedding Planner Website',
    language: 'tsx',
    description: 'Interactive milestone tracker showing couples clear progress through event preparation.',
    code: `import { useState } from 'react';

const INITIAL_TASKS = [
  { id: 1, title: 'Venue walkthrough & lighting', done: true },
  { id: 2, title: 'Floral mandap palette approval', done: false },
  { id: 3, title: 'Sound & dusk schedule lock', done: false },
];

export function WeddingChecklist() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const doneCount = tasks.filter((t) => t.done).length;

  const toggle = (id: number) => {
    setTasks((prev) =>
      prev.map((item) => item.id === id ? { ...item, done: !item.done } : item)
    );
  };

  return (
    <div className="rounded-xl border border-zinc-800 p-5">
      <div className="flex items-center justify-between">
        <h4>Planning Milestones</h4>
        <span className="tabular-nums text-teal-300">{doneCount}/{tasks.length}</span>
      </div>
      {tasks.map((task) => (
        <button key={task.id} onClick={() => toggle(task.id)}>
          {task.title}
        </button>
      ))}
    </div>
  );
}`,
  },
  {
    id: 'theme',
    filename: 'theme.css',
    projectLabel: '3D Portfolio Tokens',
    language: 'css',
    description: 'Core deep obsidian #0b080c canvas and luminous teal #5eead4 rim tokens.',
    code: `:root {
  /* Deep Obsidian Canvas */
  --surface-canvas: #0b080c;

  /* Structural Surfaces & Hairlines */
  --surface-card: #121016;
  --surface-elevated: #191620;
  --border-subtle: #26222e;
  --text-primary: #eae5ec;
  --text-muted: #a7a0ae;

  /* 3D Rim & Interactive Accent */
  --accent-teal: #5eead4;
  --accent-teal-dim: #14b8a6;
}

.bracket-card {
  border: 1px dashed rgba(234, 229, 236, 0.2);
}`,
  },
];

export const TECH_SPHERES: TechSphereItem[] = [
  { id: 'html', label: 'HTML5', shortLabel: 'HTML', category: 'web', accent: '#f97316', detail: 'Semantic layouts and accessible page structure' },
  { id: 'css', label: 'CSS3', shortLabel: 'CSS', category: 'web', accent: '#38bdf8', detail: 'Responsive grids, smooth animations, and dark UI themes' },
  { id: 'js', label: 'JavaScript', shortLabel: 'JS', category: 'web', accent: '#facc15', detail: 'Interactive web flows, DOM logic, and client state' },
  { id: 'react', label: 'React', shortLabel: 'REACT', category: 'web', accent: '#5eead4', detail: 'Component-driven responsive user interfaces' },
  { id: 'tailwind', label: 'Tailwind CSS', shortLabel: 'TW', category: 'web', accent: '#2dd4bf', detail: 'Rapid, consistent responsive design systems' },
  { id: 'git', label: 'Git & GitHub', shortLabel: 'GIT', category: 'web', accent: '#e4e4e7', detail: 'Version control and project repositories' },
  { id: 'vercel', label: 'Vercel', shortLabel: 'VCL', category: 'web', accent: '#f4f4f5', detail: 'Fast global hosting and live deployments' },
  { id: 'capcut', label: 'CapCut', shortLabel: 'CAP', category: 'video', accent: '#5eead4', detail: 'Beat-synced short-form reels and clean pacing' },
  { id: 'alight', label: 'Alight Motion', shortLabel: 'AM', category: 'video', accent: '#2dd4bf', detail: 'Smooth keyframe motion, eases, and transitions' },
  { id: 'photoshop', label: 'Photoshop', shortLabel: 'PS', category: 'video', accent: '#60a5fa', detail: 'Retouching, thumbnails, and visual framing' },
  { id: 'canva', label: 'Canva', shortLabel: 'CNV', category: 'video', accent: '#22d3ee', detail: 'Social media graphics, layouts, and brand kits' },
  { id: 'picsart', label: 'PicsArt', shortLabel: 'PA', category: 'video', accent: '#f472b6', detail: 'Creative compositing and mobile-ready edits' },
  { id: 'claude', label: 'Claude', shortLabel: 'CLD', category: 'ai', accent: '#fb923c', detail: 'Structured writing, code review, and problem solving' },
  { id: 'gemini', label: 'Google Gemini', shortLabel: 'GEM', category: 'ai', accent: '#818cf8', detail: 'Brainstorming, prototyping, and creative iteration' },
  { id: 'elevenlabs', label: 'ElevenLabs', shortLabel: '11L', category: 'ai', accent: '#eae5ec', detail: 'Voiceovers and clean audio narration for reels' },
];
