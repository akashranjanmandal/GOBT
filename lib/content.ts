/* ──────────────────────────────────────────
   SITE CONTENT
   Every section reads its copy and data from here, so wording can
   change without touching layout or animation code.
────────────────────────────────────────── */

/* Section links — used by the footer (the header carries only the CTA) */
export const NAV_ITEMS = [
  { label: "Services", id: "services" },
  { label: "Work", id: "work" },
  { label: "Process", id: "process" },
  { label: "Why GOBT", id: "why" },
  { label: "Estimate", id: "estimate" },
  { label: "Team", id: "team" },
  { label: "Careers", id: "careers" },
  { label: "Contact", id: "contact" },
] as const;

export const CONTACT = {
  email: "info@gobt.in",
  careers: "career@gobt.in",
  whatsapp: "https://wa.me/918972297093?text=Hi%20GOBT%2C%20I%27d%20like%20to%20discuss%20a%20project.",
  phone: "+91 89722 97093",
  tel: "tel:+918972297093",
  location: "Kolkata, India",
  coords: "22.5726° N · 88.3639° E",
};

export const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/gobt.in/" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61561011544267" },
  { label: "WhatsApp", href: "https://wa.me/918972297093" },
  { label: "LinkedIn", href: "https://linkedin.com" },
];

export const HERO = {
  eyebrow: "Group Of Blooming Technicians",
  badge: { title: "DPIIT Recognised Startup", sub: "Government of India" },
  lede: "A deep-tech AI startup recognised by DPIIT, exploring cutting-edge technology to integrate cyber-physical systems, aligned with the vision of Make in India and Atmanirbhar Bharat.",
  chips: ["AI", "ROS", "Software Development", "IoT", "AR / VR", "Digital Twin"],
};

export type Client = {
  name: string;
  url: string;
  type: string;
  since: string;
  desc: string;
  logo: string;
  /* "mono" logos read best as a white silhouette on black; "color"
     ones are detailed emblems that collapse into a blob as a
     silhouette, so they get desaturated instead */
  logoMode: "mono" | "color";
  /* whether the original colours hold up on black when hovered */
  hoverColor: boolean;
};

export const CLIENTS: Client[] = [
  {
    name: "Tata Communications",
    url: "gobtxtata.gobt.in",
    type: "Telecom / Enterprise",
    since: "2025",
    desc: "3D eyewear fitting and inspection experience built for a Tata Communications initiative",
    logo: "/tata.png",
    logoMode: "mono",
    hoverColor: true,
  },
  {
    name: "Navaru",
    url: "navaru.in",
    type: "Corporate",
    since: "2024",
    desc: "Business website and brand presence",
    logo: "/naavru.png",
    logoMode: "mono",
    hoverColor: false,
  },
  {
    name: "AGILE Engineering",
    url: "agileengcon.in",
    type: "Civil & Mechanical Consulting",
    since: "2024",
    desc: "Premier engineering consultant in Kolkata with complete digital transformation, corporate site & SEO",
    logo: "/agile-logo.png",
    logoMode: "mono",
    hoverColor: true,
  },
  {
    name: "Mohini Printers",
    url: "mohiniprintshop.org",
    type: "Design",
    since: "2024",
    desc: "create stunning graphics for any platform",
    logo: "/mohini.png",
    logoMode: "mono",
    hoverColor: false,
  },
  {
    name: "PizzaHap",
    url: "pizzahap.com",
    type: "Food & Beverage",
    since: "2024",
    desc: "Crafted Fire. Real Flavor. Brand identity, website & mobile app",
    logo: "/pizzahap-logo.png",
    logoMode: "color",
    hoverColor: true,
  },
  {
    name: "GFTD",
    url: "gftd.in",
    type: "E-Commerce / Gifting",
    since: "2023",
    desc: "The Art of Gifting end-to-end e-commerce platform with AI recommendations & Razorpay integration",
    logo: "/gftd-logo.png",
    logoMode: "mono",
    hoverColor: true,
  },
  {
    name: "RKMVVM",
    url: "rkmvvm.org",
    type: "Education & Institution",
    since: "2024",
    desc: "Prestigious Kolkata institution featuring full portal redesign, digital transformation & student management",
    logo: "/rkm-logo.png",
    logoMode: "color",
    hoverColor: true,
  },
  {
    name: "Accurate Astro",
    url: "accurateastro.in",
    type: "Astrology Platform",
    since: "2024",
    desc: "Premium astrology consultation platform with live session booking & Vedic calendar integration",
    logo: "/accurateastro-logo.png",
    logoMode: "mono",
    hoverColor: true,
  },
  {
    name: "Al-Taqwa",
    url: "altaqwa.in",
    type: "Luxury Lifestyle",
    since: "2024",
    desc: "Where Luxury Meets Elegance: brand identity, luxury e-commerce & premium UX design",
    logo: "/aitqwa-logo.png",
    logoMode: "mono",
    hoverColor: true,
  },
  {
    name: "Gharkamali",
    url: "gharkamali.com",
    type: "Home Services",
    since: "2022",
    desc: "On-demand home services marketplace with 500+ technicians, web platform and React Native app",
    logo: "/gkm-logo.png",
    logoMode: "mono",
    hoverColor: true,
  },
];

export type Work = {
  id: number;
  title: string;
  tag: string;
  desc: string;
  tech: string[];
  accent: string;
  category: "Web" | "App";
  live: string;
  image: string;
  featured?: boolean;
};

export const WORKS: Work[] = [
  {
    id: 19,
    title: "Tata Communications",
    tag: "3D Product Experience",
    desc: "Immersive 3D eyewear fitting and inspection tool with real-time 360° rotation, frame specs and multi-model switching.",
    tech: ["Next.js", "Three.js", "WebGL"],
    accent: "#22d3ee",
    category: "Web",
    live: "gobtxtata.gobt.in",
    image: "/img/tata-communications-3d-eyewear-experience.png",
    featured: true,
  },
  {
    id: 1,
    title: "PizzaHap",
    tag: "Web + Branding",
    desc: "Fire-themed brand identity, high-conversion website and mobile app for Uttarakhand's boldest food brand.",
    tech: ["Next.js", "Figma", "Tailwind"],
    accent: "#e84040",
    category: "Web",
    live: "pizzahap.com",
    image: "/img/pizzahap-website-and-branding.png",
    featured: true,
  },
  {
    id: 2,
    title: "AGILE Engineering",
    tag: "Corporate Web",
    desc: "Enterprise-grade corporate presence for Kolkata's premier engineering consultant with responsive, SEO-optimised architecture.",
    tech: ["Next.js", "SEO", "GSAP"],
    accent: "#4060ff",
    category: "Web",
    live: "agileengcon.in",
    image: "/img/agile-engineering-corporate-website.png",
    featured: true,
  },
  {
    id: 3,
    title: "GFTD",
    tag: "E-Commerce Platform",
    desc: "The Art of Gifting full e-commerce with AI recommendations, Razorpay, real-time inventory.",
    tech: ["Next.js", "Node.js", "PostgreSQL"],
    accent: "#7c3aed",
    category: "Web",
    live: "gftd.in",
    image: "/img/gftd-ecommerce-gifting-platform.png",
    featured: true,
  },
  {
    id: 10,
    title: "Mohini Printers",
    tag: "Dashboard System",
    desc: "Modern print management dashboard with design workflow & client handling system.",
    tech: ["Next.js", "Dashboard UI", "Node.js"],
    accent: "#ff6a2b",
    category: "Web",
    live: "mohiniprintshop.org",
    image: "/img/mohini-printers-print-dashboard.png",
  },
  {
    id: 5,
    title: "Accurate Astro",
    tag: "Booking Platform",
    desc: "Premium astrology consultation with live session booking, astrologer profiles & Vedic calendar.",
    tech: ["React", "Node.js", "Stripe"],
    accent: "#d97706",
    category: "Web",
    live: "accurateastro.in",
    image: "/img/accurate-astro-booking-platform.png",
  },
  {
    id: 6,
    title: "Al-Taqwa",
    tag: "Luxury E-Commerce",
    desc: "Where Luxury Meets Elegance: curated fashion store with immersive product photography & UX.",
    tech: ["Next.js", "Shopify", "Figma"],
    accent: "#c2810a",
    category: "Web",
    live: "altaqwa.in",
    image: "/img/al-taqwa-luxury-ecommerce.png",
    featured: true,
  },
  {
    id: 11,
    title: "Navaru",
    tag: "Corporate Web",
    desc: "Business website and brand presence.",
    tech: ["Next.js"],
    accent: "#b47e11",
    category: "Web",
    live: "navaru.in",
    image: "/img/navaru-corporate-website.png",
  },
  {
    id: 12,
    title: "Oasis Elevators",
    tag: "Corporate Web",
    desc: "Website for an elevator and lift installation & servicing company.",
    tech: ["Next.js"],
    accent: "#3b82f6",
    category: "Web",
    live: "oasiselevators.in",
    image: "/img/oasis-elevators-website.png",
  },
  {
    id: 13,
    title: "Mastermind Abacus Odisha",
    tag: "Education",
    desc: "Website for an abacus and mental-math training institute.",
    tech: ["Next.js"],
    accent: "#a855f7",
    category: "Web",
    live: "mastermindabacusodisha.com",
    image: "/img/mastermind-abacus-odisha-website.png",
  },
  {
    id: 14,
    title: "Idea Shapers",
    tag: "Corporate Web",
    desc: "Organisation website.",
    tech: ["Next.js"],
    accent: "#22c55e",
    category: "Web",
    live: "ideashapers.org",
    image: "/img/idea-shapers-website.png",
  },
  {
    id: 17,
    title: "SureGeM India",
    tag: "GeM Consulting Portal",
    desc: "Government e-Marketplace (GeM) consulting portal with a conversion-focused funnel that tripled inbound inquiries in month one.",
    tech: ["Next.js", "SEO"],
    accent: "#0891b2",
    category: "Web",
    live: "",
    image: "/img/suregem-gem-consulting-portal.png",
  },
  {
    id: 7,
    title: "PizzaHap App",
    tag: "Mobile Application",
    desc: "Full-stack food ordering app with live tracking, POS integration & driver dispatch.",
    tech: ["React Native", "Node.js", "Firebase"],
    accent: "#ef4444",
    category: "App",
    live: "",
    image: "/img/pizzahap-website-and-branding.png",
  },
  {
    id: 18,
    title: "Gharkamali",
    tag: "Marketplace Web Platform",
    desc: "On-demand home services marketplace connecting 500+ verified technicians with customers across the city.",
    tech: ["React", "Node.js", "MongoDB"],
    accent: "#0ea5e9",
    category: "Web",
    live: "gharkamali.com",
    image: "/img/gharkamali-home-services-marketplace.png",
    featured: true,
  },
  {
    id: 8,
    title: "Gharkamali App",
    tag: "Mobile Application",
    desc: "On-demand home services marketplace with 500+ skilled technicians and real-time booking.",
    tech: ["React Native", "Maps API", "Socket.io"],
    accent: "#0ea5e9",
    category: "App",
    live: "gharkamali.com",
    image: "/img/gharkamali-mobile-app.png",
  },
];

/* photo: a background-removed, head-to-chest cutout (transparent
   PNG/WebP) that the team section turns into a particle portrait.
   Leave it out and the card shows the GOBT mark in particles instead. */
export const TEAM: { name: string; title: string; quote: string; photo?: string }[] = [
  {
    name: "Suprime Mandal",
    title: "CEO & Founder",
    quote: "We don't build websites, we engineer outcomes. Every pixel, every line of code is a business decision.",
    photo: "/team/suprime.webp",
  },
  {
    name: "Subhodeep Ghosh",
    title: "CTO",
    quote: "Technology should be invisible. The best systems are the ones users never have to think about.",
    photo: "/team/subhodeep.webp",
  },
  {
    name: "Souvik Ghosh",
    title: "Lead Architect",
    quote: "Architecture is not about complexity, it's about making the complex elegantly simple and scalable.",
    photo: "/team/souvik.webp",
  },
  {
    name: "Akash Ranjan Mandal",
    title: "DevOps Lead",
    quote: "Deployment is just the beginning. True reliability is built through discipline, not luck.",
    photo: "/team/akash.webp",
  },
];

export const TESTIMONIALS = [
  {
    text: "GOBT built our entire engineering firm's digital presence from scratch. They understood civil engineering, something other agencies just Googled. The SEO results and inquiry rates exceeded every expectation.",
    name: "AGILE Engineering",
    role: "Premier Consulting Firm, Kolkata",
    init: "A",
  },
  {
    text: "The PizzaHap website captures exactly what our brand is — bold, fiery, and unapologetic. Customers compliment the site as much as the food. GOBT turned a brief into a statement.",
    name: "PizzaHap Team",
    role: "Food Brand, Uttarakhand",
    init: "P",
  },
  {
    text: "We needed a GeM consulting portal that actually converted. Clean navigation, strong CTAs, and targeted SEO. Our inquiry rate tripled in the first month. Genuinely impressive work.",
    name: "SureGeM India",
    role: "Government E-Marketplace Consultants",
    init: "S",
  },
  {
    text: "Working with GOBT was an absolute pleasure. They delivered a world-class platform that reflects the prestige our institution deserves. Every detail was thoughtfully crafted.",
    name: "RKMVVM",
    role: "Educational Institution, Kolkata",
    init: "R",
  },
  {
    text: "From concept to launch in record time. The luxury e-commerce experience they built for Al-Taqwa perfectly matches our brand ethos. Customer engagement has soared since launch.",
    name: "Al-Taqwa",
    role: "Luxury Lifestyle Brand",
    init: "T",
  },
  {
    text: "GOBT delivered our booking platform ahead of schedule with a UX our clients constantly compliment. Rare to find a dev partner this precise and this fast.",
    name: "Accurate Astro",
    role: "Astrology Consultation Platform",
    init: "A",
  },
];

export type Job = {
  id: string;
  title: string;
  experience: string;
  type: string;
  location: string;
  description: string;
  /* kept in the data but not shown anywhere on the site */
  hidden?: boolean;
};

/* how every internship works — shown under each role */
const INTERNSHIP_TERMS = `
      <h4>How the internship works</h4>
      <ul>
        <li><strong>Duration:</strong> 6 months, fully work from home.</li>
        <li><strong>First 2 months (probation):</strong> a free, unpaid internship while you learn our stack and work on real tasks.</li>
        <li><strong>Evaluation:</strong> at the end of month 2 we review your work. Interns who perform well are converted to a <strong>paid internship</strong> for the remaining 4 months.</li>
        <li><strong>Who can apply:</strong> final-year and pre-final-year students (B.Tech / B.E., BCA / MCA, B.Sc / M.Sc or similar).</li>
        <li><strong>Certificate:</strong> an internship certificate on completion, verifiable at gobt.in/certificates.</li>
      </ul>

      <h4>How to apply</h4>
      <p>Use the application form on this page: your details, college and year, project links and your resume as a PDF.</p>
`;

export const JOBS: Job[] = [
  {
    id: "flutter-intern",
    title: "Flutter App Developer Intern",
    experience: "Final / pre-final year",
    type: "Internship · 6 months",
    location: "Work from home",
    description: `
      <p>Build real Android and iOS apps for GOBT's clients with Flutter: e-commerce, delivery and business apps that people use every day. You'll work with our developers on screens, APIs and releases, and learn how a production app is built and shipped.</p>

      <h4>What you'll work with</h4>
      <ul>
        <li><strong>Flutter &amp; Dart:</strong> widgets, layouts, navigation and responsive UI.</li>
        <li><strong>State management:</strong> Provider, Riverpod or Bloc.</li>
        <li><strong>APIs &amp; data:</strong> REST APIs, JSON, Firebase (auth, Firestore, push notifications).</li>
        <li><strong>Tools:</strong> Git, Android Studio / VS Code, testing on real devices.</li>
      </ul>

      <h4>What you'll do</h4>
      <ul>
        <li>Turn UI designs into clean, reusable Flutter screens.</li>
        <li>Connect apps to backends, payment gateways and maps.</li>
        <li>Fix bugs, test on Android and iOS, and help prepare Play Store / App Store builds.</li>
      </ul>
${INTERNSHIP_TERMS}`,
  },
  {
    id: "fullstack-intern",
    title: "Full Stack Developer Intern",
    experience: "Final / pre-final year",
    type: "Internship · 6 months",
    location: "Work from home",
    description: `
      <p>Work on websites, admin panels and backends for GOBT and our clients, from the user interface to the database. You'll ship features that go live on real products.</p>

      <h4>What you'll work with</h4>
      <ul>
        <li><strong>Frontend:</strong> HTML, CSS, JavaScript / TypeScript, React and Next.js.</li>
        <li><strong>Backend:</strong> Node.js (Go is a plus), REST APIs, authentication.</li>
        <li><strong>Databases:</strong> SQL (PostgreSQL / MySQL / SQLite) and basics of MongoDB or Redis.</li>
        <li><strong>Tools:</strong> Git, deployment on platforms like Netlify, Vercel or AWS.</li>
      </ul>

      <h4>What you'll do</h4>
      <ul>
        <li>Build responsive pages, forms and dashboards.</li>
        <li>Write APIs, database queries and integrations (payments, email, WhatsApp).</li>
        <li>Test, debug and deploy features; take part in code reviews.</li>
      </ul>
${INTERNSHIP_TERMS}`,
  },
  {
    id: "ai-intern",
    title: "AI Developer Intern",
    experience: "Final / pre-final year",
    type: "Internship · 6 months",
    location: "Work from home",
    description: `
      <p>Join GOBT's in-house AI team building our own RAG-based LLM systems: open-source models we run, fine-tune and serve ourselves, connected to company documents and data, with no dependence on third-party AI APIs.</p>

      <h4>What you'll work with</h4>
      <ul>
        <li><strong>Python:</strong> clean scripting, data handling with pandas / NumPy.</li>
        <li><strong>Open-source LLMs:</strong> running models such as Llama, Mistral or Qwen locally with Hugging Face Transformers, Ollama, llama.cpp or vLLM; quantisation for our own hardware.</li>
        <li><strong>RAG pipelines:</strong> document parsing and chunking, embedding models, vector databases (FAISS, Chroma, Qdrant or pgvector), retrieval and re-ranking.</li>
        <li><strong>Fine-tuning:</strong> LoRA / QLoRA with PyTorch, preparing training datasets.</li>
        <li><strong>Evaluation:</strong> measuring answer accuracy, retrieval quality and hallucinations.</li>
        <li><strong>Serving:</strong> FastAPI, Docker and Git.</li>
      </ul>

      <h4>What you'll do</h4>
      <ul>
        <li>Build and improve GOBT's in-house RAG system end to end, from ingesting documents to answering questions.</li>
        <li>Run, compare and fine-tune open-source models on our own infrastructure.</li>
        <li>Test retrieval and answers, fix weak spots, and track quality over time.</li>
        <li>Package what works as internal services other developers can use.</li>
      </ul>
${INTERNSHIP_TERMS}`,
  },
  {
    id: "research-intern",
    title: "Research Intern",
    experience: "Final / pre-final year",
    type: "Internship · 6 months",
    location: "Work from home",
    description: `
      <p>Explore new technology for GOBT: AI, robotics, IoT and emerging tools. You'll study what's out there, test it hands-on, and turn your findings into clear recommendations and working prototypes.</p>

      <h4>What you'll need</h4>
      <ul>
        <li><strong>Strong fundamentals</strong> in computer science, electronics or a related field.</li>
        <li><strong>Python</strong> (or another language) for quick experiments.</li>
        <li><strong>Reading research:</strong> comfortable with papers, documentation and technical articles.</li>
        <li><strong>Clear writing:</strong> able to explain technical findings simply.</li>
      </ul>

      <h4>What you'll do</h4>
      <ul>
        <li>Research technologies, tools and competitors for upcoming projects.</li>
        <li>Build small proofs of concept and benchmark different approaches.</li>
        <li>Write short reports and present what works, what doesn't, and why.</li>
      </ul>
${INTERNSHIP_TERMS}`,
  },
];

export const OPEN_JOBS = JOBS.filter((job) => !job.hidden);

/* applications are by email only */
/* One-line descriptors and tags give each capability something to
   say when it takes the spotlight in the orbit; they are drawn from
   the stacks and outcomes already shown in the work section. */
export const SERVICES = [
  {
    label: "Websites & Web Dashboards",
    page: "/services/web-development",
    desc: "High-performance websites, portals and admin dashboards: fast, SEO-ready and built to convert.",
    tags: ["Next.js", "SEO", "Dashboards"],
  },
  {
    label: "Mobile Apps",
    page: "/services/mobile-app-development",
    desc: "Android and iOS apps with live tracking, real-time booking and payments built in.",
    tags: ["React Native", "Firebase", "Maps"],
  },
  {
    label: "UI/UX Design",
    page: "/services/ui-ux-design",
    desc: "Research-led interfaces and design systems, prototyped in Figma before a line of code is written.",
    tags: ["Figma", "Prototyping", "Design Systems"],
  },
  {
    label: "Digital Growth",
    page: "/services/digital-growth-seo",
    desc: "SEO, performance and conversion funnels that turn traffic into enquiries.",
    tags: ["SEO", "Analytics", "Funnels"],
  },
  {
    label: "Custom Software",
    page: "/services/custom-software-development",
    desc: "Bespoke platforms, APIs and microservices engineered around how your business actually works.",
    tags: ["Go", "Node.js", "PostgreSQL"],
  },
  {
    label: "Smart Devices & IoT",
    page: "/services/iot-smart-devices",
    desc: "Connected devices and cyber-physical systems that bridge the physical and the digital.",
    tags: ["IoT", "ROS", "Digital Twin"],
  },
  {
    label: "AI Solutions",
    page: "/services/deep-tech-ai-solutions",
    desc: "Applied AI: recommendations, automation and intelligent workflows that do real work.",
    tags: ["AI", "Automation", "Recommendations"],
  },
  {
    label: "Branding",
    page: "/services/ui-ux-design",
    desc: "Identity systems (logo, voice and visual language) that make a brand unmistakable.",
    tags: ["Identity", "Logo", "Guidelines"],
  },
  {
    label: "Data Collection",
    page: "/services/custom-software-development",
    desc: "Pipelines that capture, clean and structure the data your decisions run on.",
    tags: ["Pipelines", "APIs", "Reporting"],
  },
  {
    label: "Cyber Security",
    page: "/services/cyber-security",
    desc: "Security audits and QA passes on every build, before your users ever see it.",
    tags: ["Audits", "Pen-testing", "QA"],
  },
  {
    label: "Game Development",
    page: "/services/ar-vr-game-development",
    desc: "Real-time 3D, WebGL and AR/VR experiences that people want to play with.",
    tags: ["Three.js", "WebGL", "AR/VR"],
  },
];

/* Stacks named across the work and careers sections, orbiting the
   capability core as an inner ring */
export const TECH_RING = [
  "Next.js", "React Native", "Three.js", "Go", "Node.js", "PostgreSQL",
  "Figma", "Firebase", "WebGL", "MongoDB", "AWS", "GSAP",
];

export const GOBT_STATS = [
  { val: 19, sup: "+", label: "Active Clients" },
  { val: 125, sup: "+", label: "Products Launched" },
  { val: 4, sup: "yr", label: "Years Active" },
  { val: 7, sup: "+", label: "Industries Served" },
  { val: 3, sup: "x", label: "Faster Delivery" },
  { val: 100, sup: "%", label: "Transparency" },
];

export const PROCESS_STEPS = [
  {
    title: "Brief",
    desc: "A short call to understand your business, your users and what success looks like. We scope the real problem before touching a single pixel.",
  },
  {
    title: "Build",
    desc: "Design and development run in tight loops — you see working previews every few days, not a single reveal at the end of the project.",
  },
  {
    title: "Launch & Grow",
    desc: "We ship, monitor and iterate. Every product we hand over comes with the code, the ownership, and a plan for what comes next.",
  },
];

export const COMPARE_ROWS = [
  { feature: "You own the full source code", agency: false, gobt: true },
  { feature: "Direct access to the people building it", agency: false, gobt: true },
  { feature: "Fixed scope, fixed price — no surprise invoices", agency: false, gobt: true },
  { feature: "Working preview within days, not months", agency: false, gobt: true },
  { feature: "Post-launch support included", agency: false, gobt: true },
  { feature: "Built on modern, maintainable stacks", agency: false, gobt: true },
  { feature: "SEO & performance baked in from day one", agency: false, gobt: true },
  { feature: "No lock-in to a proprietary platform", agency: false, gobt: true },
];

export const ESTIMATE_TYPES = ["Website", "Mobile App", "Desktop App"] as const;
export const ESTIMATE_SCOPES = ["Essential", "Momentum", "Full-Scale"] as const;

export type EstimateType = (typeof ESTIMATE_TYPES)[number];
export type EstimateScope = (typeof ESTIMATE_SCOPES)[number];

export const ESTIMATE_TIMELINES: Record<EstimateType, Record<EstimateScope, string>> = {
  Website: { Essential: "2 weeks", Momentum: "3 weeks", "Full-Scale": "4 weeks" },
  "Mobile App": { Essential: "4–5 weeks", Momentum: "6 weeks", "Full-Scale": "7–8 weeks" },
  "Desktop App": { Essential: "4–5 weeks", Momentum: "6 weeks", "Full-Scale": "7–8 weeks" },
};

/* [firm weeks, upper-bound weeks] for the week-grid readout */
export const ESTIMATE_WEEKS: Record<EstimateType, Record<EstimateScope, [number, number]>> = {
  Website: { Essential: [2, 2], Momentum: [3, 3], "Full-Scale": [4, 4] },
  "Mobile App": { Essential: [4, 5], Momentum: [6, 6], "Full-Scale": [7, 8] },
  "Desktop App": { Essential: [4, 5], Momentum: [6, 6], "Full-Scale": [7, 8] },
};

export const ESTIMATE_TEAM: Record<EstimateScope, string> = {
  Essential: "1–2 engineers",
  Momentum: "2–3 engineers + 1 designer",
  "Full-Scale": "Full squad — design, backend, mobile & QA",
};

/* Role chips for the team readout; optional seats render dimmed */
export const ESTIMATE_ROLES: Record<EstimateScope, { role: string; optional?: boolean }[]> = {
  Essential: [{ role: "Engineer" }, { role: "Engineer", optional: true }],
  Momentum: [{ role: "Engineer" }, { role: "Engineer" }, { role: "Engineer", optional: true }, { role: "Designer" }],
  "Full-Scale": [{ role: "Design" }, { role: "Backend" }, { role: "Mobile" }, { role: "QA" }],
};

export const MARQUEE_WORDS = [
  "Digital Transformation", "Deep-Tech AI", "IoT", "AR / VR", "Digital Twin",
  "ROS", "Web Platforms", "Mobile Apps", "Cyber Security",
];
