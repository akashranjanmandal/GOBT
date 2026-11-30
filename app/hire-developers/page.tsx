import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT, WORKS } from "@/lib/content";
import { SITE, faqLd, jsonLd, workPath } from "@/lib/seo";
import Nav from "@/components/ui/Nav";
import Footer from "@/components/sections/Footer";
import Contact from "@/components/sections/Contact";

const TITLE = "Hire Developers in India — Dedicated Teams for US, UK, Australia & EU";
const DESCRIPTION = "Hire dedicated web, mobile, AI and full-stack developers from GOBT in Kolkata, India. Fixed-price projects or dedicated teams for US, UK, Australian and EU businesses.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/hire-developers" },
  openGraph: { type: "website", url: "/hire-developers", siteName: SITE.name, title: TITLE, description: DESCRIPTION, images: ["/opengraph-image"] },
};

const MODELS = [
  { t: "Fixed-price project", d: "You share the scope, we agree a written price, milestones and timeline. Best for websites, apps and MVPs with a clear brief." },
  { t: "Dedicated developer or team", d: "One developer or a small team working only on your product, month to month, managed by you or by our lead." },
  { t: "Time & materials", d: "Flexible hours for evolving products, maintenance and new features, with a detailed timesheet every week." },
];

const ZONES = [
  { region: "United States (East)", overlap: "Your morning, our evening", note: "Daily stand-ups at the start of your day" },
  { region: "United Kingdom & Ireland", overlap: "Your morning to early afternoon", note: "Around 4–5 hours of shared working time" },
  { region: "Europe (CET)", overlap: "Your morning to early afternoon", note: "Around 4–5 hours of shared working time" },
  { region: "Australia (East)", overlap: "Your afternoon, our morning", note: "Most of your working day overlaps" },
];

const STACK = ["React", "Next.js", "Node.js", "Go", "Python", "Flutter", "React Native", "PostgreSQL", "MongoDB", "AWS", "Azure", "RAG & LLMs", "IoT & ROS", "Three.js / WebGL"];

const FAQS = [
  {
    q: "Why hire developers from India?",
    a: "India has one of the world's largest pools of skilled software engineers. Working with an Indian team like GOBT gives you senior engineering at a lower total cost than hiring locally, with a time difference that lets work continue while you sleep.",
  },
  {
    q: "How do we communicate and track progress?",
    a: "You get a single point of contact, calls scheduled in your business hours, a shared task board and a written weekly update. Slack, Google Meet, Zoom, Teams, email and WhatsApp all work for us.",
  },
  {
    q: "How do you protect my idea and code?",
    a: "We sign an NDA before you share details. The code lives in your repository, and the code and intellectual property belong to you once the work is paid for, as set out in our agreement.",
  },
  {
    q: "Can I choose or interview the developers?",
    a: "Yes. For a dedicated team you can review profiles and talk to the developers before they start.",
  },
  {
    q: "How quickly can you start?",
    a: "We reply to every brief within 24 hours with questions or a plan. The start date depends on the scope and team size, and we confirm it in the written proposal.",
  },
  {
    q: "Do you work with startups as well as established companies?",
    a: "Yes: from first MVPs and prototypes to enterprise work such as a 3D product experience built for a Tata Communications initiative.",
  },
];

export default function HireDevelopers() {
  const featured = WORKS.filter((w) => w.featured).slice(0, 3);
  const structured = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Dedicated software developers from India",
      serviceType: "Software development outsourcing",
      provider: { "@id": `${SITE.url}/#organization` },
      areaServed: ["United States", "United Kingdom", "Australia", "Canada", "Germany", "France", "Netherlands", "Ireland", "European Union", "India"].map((name) => ({ "@type": "Country", name })),
      url: `${SITE.url}/hire-developers`,
      description: DESCRIPTION,
    },
    faqLd(FAQS),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Hire developers", item: `${SITE.url}/hire-developers` },
      ],
    },
  ];

  return (
    <>
      <div className="bg-layer" aria-hidden="true" />
      <Nav />
      <main id="main" className="sp">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structured) }} />
        <header className="sp-hero wrap">
          <nav className="sp-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Hire developers</span>
          </nav>
          <h1 className="sp-title">Hire dedicated developers from India</h1>
          <p className="sp-lede">
            Web, mobile, AI and full-stack engineers from GOBT in Kolkata, for startups and companies in the United States, United Kingdom, Australia and Europe.
            Senior engineering, clear communication in your time zone, and your code and IP stay yours.
          </p>
          <div className="sp-ctas">
            <Link href="#contact" className="btn btn-gold btn-lg">
              <span className="btn-label">Get a free proposal</span>
              <span className="btn-arrow" aria-hidden="true">↓</span>
            </Link>
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-lg">
              <span className="btn-label">WhatsApp us</span>
              <span className="btn-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </header>

        <section className="sp-block wrap sp-overview">
          <p>
            GOBT is a DPIIT-recognised software company with 125+ products launched for clients across India and abroad. We build websites, web apps, mobile apps, AI systems and IoT products, and we run them
            after launch. Overseas clients work with us to move faster than local hiring allows, at a lower total cost, without giving up quality or control.
          </p>
        </section>

        <section className="sp-block wrap" aria-labelledby="hd-models">
          <h2 className="sp-h2" id="hd-models">
            Three ways to work with us
          </h2>
          <ul className="sp-grid">
            {MODELS.map((m) => (
              <li className="sp-card" key={m.t}>
                <h3>{m.t}</h3>
                <p>{m.d}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="sp-block wrap" aria-labelledby="hd-tz">
          <h2 className="sp-h2" id="hd-tz">
            Working across time zones
          </h2>
          <p className="sp-lede">We&apos;re in India Standard Time (UTC+5:30) and plan calls inside your business hours.</p>
          <ul className="sp-grid">
            {ZONES.map((z) => (
              <li className="sp-card" key={z.region}>
                <h3>{z.region}</h3>
                <p>
                  {z.overlap}. {z.note}.
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="sp-block wrap" aria-labelledby="hd-stack">
          <h2 className="sp-h2" id="hd-stack">
            Skills and technologies
          </h2>
          <ul className="sp-stack" aria-label="Technologies">
            {STACK.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        {featured.length > 0 && (
          <section className="sp-block wrap" aria-labelledby="hd-work">
            <h2 className="sp-h2" id="hd-work">
              Recent work
            </h2>
            <ul className="sp-links">
              {featured.map((w) => (
                <li key={w.id}>
                  <Link href={workPath(w.title)}>
                    {w.title}: {w.tag} →
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="sp-block wrap" aria-labelledby="hd-faq">
          <h2 className="sp-h2" id="hd-faq">
            Frequently asked questions
          </h2>
          <div className="faq">
            {FAQS.map((f) => (
              <details className="faq-item" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
