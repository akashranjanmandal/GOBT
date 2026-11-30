import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GOBT_STATS, TEAM } from "@/lib/content";
import { SERVICE_PAGES, SITE, jsonLd, servicePath } from "@/lib/seo";
import Nav from "@/components/ui/Nav";
import Footer from "@/components/sections/Footer";
import Contact from "@/components/sections/Contact";

const TITLE = "About GOBT — DPIIT-Recognised Software Company in Kolkata";
const DESCRIPTION = "GOBT (Group Of Blooming Technicians) is a DPIIT-recognised deep-tech and software company in Kolkata building websites, apps, AI and IoT for clients worldwide.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: { type: "website", url: "/about", siteName: SITE.name, title: TITLE, description: DESCRIPTION, images: ["/opengraph-image"] },
};

export default function About() {
  const structured = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: TITLE,
      url: `${SITE.url}/about`,
      mainEntity: { "@id": `${SITE.url}/#organization` },
    },
    ...TEAM.map((p) => ({
      "@context": "https://schema.org",
      "@type": "Person",
      name: p.name,
      jobTitle: p.title,
      image: p.photo ? `${SITE.url}${p.photo}` : undefined,
      worksFor: { "@id": `${SITE.url}/#organization` },
    })),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "About", item: `${SITE.url}/about` },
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
            <span aria-current="page">About</span>
          </nav>
          <h1 className="sp-title">We build software that runs real businesses</h1>
          <p className="sp-lede">
            GOBT (Group Of Blooming Technicians) is a DPIIT-recognised deep-tech company from Kolkata, West Bengal. We design and build websites, mobile apps, custom
            software, AI and IoT systems for businesses across India and abroad, and we stay with them after launch.
          </p>
          <div className="sp-ctas">
            <Link href="#contact" className="btn btn-gold btn-lg">
              <span className="btn-label">Talk to us</span>
              <span className="btn-arrow" aria-hidden="true">↓</span>
            </Link>
            <Link href="/#work" className="btn btn-ghost btn-lg">
              <span className="btn-label">See our work</span>
              <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </header>

        <section className="sp-block wrap sp-overview">
          <p>
            We started GOBT to give growing businesses the kind of engineering big companies take for granted: software that is fast, secure, easy to use and
            built around how the business actually works. Today we work with startups, manufacturers, retailers, schools and service companies, from a single
            landing page to full platforms with apps, dashboards, payments and AI.
          </p>
          <p>
            Every project gets a small senior team, a clear written scope and price, weekly updates you can see, and one year of support after launch. We&apos;re
            recognised by DPIIT (Department for Promotion of Industry and Internal Trade, Government of India) under the Startup India programme.
          </p>
        </section>

        <section className="sp-block wrap" aria-labelledby="ab-num">
          <h2 className="sp-h2" id="ab-num">
            GOBT in numbers
          </h2>
          <ul className="sp-grid">
            {GOBT_STATS.map((s) => (
              <li className="sp-card" key={s.label}>
                <h3>
                  {s.val}
                  {s.sup}
                </h3>
                <p>{s.label}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="sp-block wrap" aria-labelledby="ab-team">
          <h2 className="sp-h2" id="ab-team">
            The team
          </h2>
          <ul className="sp-work ab-team">
            {TEAM.map((p) => (
              <li key={p.name}>
                {p.photo && (
                  <div className="sp-work-img">
                    <Image src={p.photo} alt={`${p.name}, ${p.title} at GOBT`} fill sizes="(min-width: 900px) 25vw, 50vw" />
                  </div>
                )}
                <span className="sp-work-tag">{p.title}</span>
                <h3>{p.name}</h3>
                <p>&ldquo;{p.quote}&rdquo;</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="sp-block wrap" aria-labelledby="ab-do">
          <h2 className="sp-h2" id="ab-do">
            What we do
          </h2>
          <ul className="sp-links">
            {SERVICE_PAGES.map((s) => (
              <li key={s.slug}>
                <Link href={servicePath(s.slug)}>{s.name} →</Link>
              </li>
            ))}
            <li>
              <Link href="/hire-developers">Hire dedicated developers →</Link>
            </li>
            <li>
              <Link href="/academy">Robotics &amp; AI Academy for kids →</Link>
            </li>
          </ul>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
