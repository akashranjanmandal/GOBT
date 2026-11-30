import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT } from "@/lib/content";
import { SITE, jsonLd } from "@/lib/seo";
import Nav from "@/components/ui/Nav";
import Footer from "@/components/sections/Footer";
import Contact from "@/components/sections/Contact";

const TITLE = "Contact GOBT — Get a Free Quote for Your Website, App or Software";
const DESCRIPTION = "Talk to GOBT, a software, web and app development company in Kolkata. Call, WhatsApp or send your brief for a free quote. We reply within 24 hours.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: { type: "website", url: "/contact", siteName: SITE.name, title: TITLE, description: DESCRIPTION, images: ["/opengraph-image"] },
};

export default function ContactPage() {
  const structured = [
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: TITLE,
      url: `${SITE.url}/contact`,
      about: { "@id": `${SITE.url}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE.url}/contact` },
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
            <span aria-current="page">Contact</span>
          </nav>
          <h1 className="sp-title">Tell us what you want to build</h1>
          <p className="sp-lede">
            Websites, mobile apps, custom software, AI and IoT for businesses in India, the US, the UK, Australia and Europe. Share your idea and we&apos;ll reply
            within 24 hours with a plan and a free estimate. Prefer to talk? Call or WhatsApp us now.
          </p>
          <div className="sp-ctas">
            <a href={CONTACT.tel} className="btn btn-gold btn-lg">
              <span className="btn-label">Call {CONTACT.phone}</span>
            </a>
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-lg">
              <span className="btn-label">WhatsApp us</span>
              <span className="btn-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </header>

        <Contact />

        <section className="sp-block wrap" aria-labelledby="ct-next">
          <h2 className="sp-h2" id="ct-next">
            What happens next
          </h2>
          <ol className="sp-steps">
            <li>
              <span className="sp-step-n">01</span>
              <h3>We reply within 24 hours</h3>
              <p>A real engineer reads your brief and replies by email, phone or WhatsApp, usually the same day.</p>
            </li>
            <li>
              <span className="sp-step-n">02</span>
              <h3>A free 30-minute call</h3>
              <p>We understand your goals, users and timeline, and suggest the simplest way to get there.</p>
            </li>
            <li>
              <span className="sp-step-n">03</span>
              <h3>A written proposal and fixed quote</h3>
              <p>Clear scope, milestones and price in writing, with no hidden costs. You decide; there&apos;s no obligation.</p>
            </li>
          </ol>
        </section>

        <section className="sp-block wrap" aria-labelledby="ct-where">
          <h2 className="sp-h2" id="ct-where">
            Where we are
          </h2>
          <ul className="sp-grid">
            <li className="sp-card">
              <h3>Office</h3>
              <p>
                {SITE.legalName}
                <br />
                {SITE.city}, {SITE.region}, India
              </p>
            </li>
            <li className="sp-card">
              <h3>Phone &amp; WhatsApp</h3>
              <p>
                <a href={CONTACT.tel}>{CONTACT.phone}</a>
              </p>
            </li>
            <li className="sp-card">
              <h3>Email</h3>
              <p>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </p>
            </li>
            <li className="sp-card">
              <h3>Clients worldwide</h3>
              <p>
                Kolkata, West Bengal and all of India, plus the US, UK, Australia and Europe. <Link href="/hire-developers">Hiring developers from abroad?</Link>
              </p>
            </li>
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
