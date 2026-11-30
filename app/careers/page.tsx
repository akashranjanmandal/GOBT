import type { Metadata } from "next";
import Link from "next/link";
import { OPEN_JOBS } from "@/lib/content";
import { SITE, jsonLd } from "@/lib/seo";
import Nav from "@/components/ui/Nav";
import Footer from "@/components/sections/Footer";
import ApplyForm from "@/components/careers/ApplyForm";
import { IconArrow } from "@/components/ui/icons";

const TITLE = "Careers — Software & AI Internships (Work from Home)";
const DESCRIPTION = `6-month work-from-home internships at GOBT, a DPIIT-recognised deep-tech company in Kolkata, for final and pre-final year students: ${OPEN_JOBS.map((j) => j.title).join(", ")}. Paid after a 2-month probation. Apply online.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/careers" },
  openGraph: { type: "website", locale: "en_IN", url: "/careers", siteName: SITE.name, title: TITLE, description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function CareersPage() {
  const structured = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Careers", item: `${SITE.url}/careers` },
    ],
  };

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
            <span aria-current="page">Careers</span>
          </nav>
          <h1 className="sp-title">Internships at GOBT</h1>
          <p className="sp-lede">
            6-month, work-from-home internships for final and pre-final year students. The first 2 months are a free probation; interns who perform well are then converted to a paid internship.
          </p>
          <div className="sp-ctas">
            <a href="#roles" className="btn btn-gold btn-lg">
              <span className="btn-label">See internships</span>
              <span className="btn-arrow" aria-hidden="true">↓</span>
            </a>
          </div>
        </header>

        <section className="sp-block wrap" id="roles" aria-labelledby="cp-roles">
          <h2 className="sp-h2" id="cp-roles">
            Open internships
          </h2>
          <ul className="jobs">
            {OPEN_JOBS.map((job) => (
              <li key={job.id}>
                <details className="cp-role" id={job.id}>
                  <summary className="job">
                    <span className="job-title">{job.title}</span>
                    <span className="job-meta">
                      <span>{job.experience}</span>
                      <span>{job.type}</span>
                      <span>{job.location}</span>
                    </span>
                    <span className="job-arrow" aria-hidden="true">
                      <IconArrow />
                    </span>
                  </summary>
                  {/* static, trusted copy authored in lib/content */}
                  <div className="drawer-body" dangerouslySetInnerHTML={{ __html: job.description }} />
                  <div className="cp-role-apply">
                    <a className="btn btn-gold btn-lg" href={`/careers?role=${job.id}#apply`}>
                      <span className="btn-label">Apply now</span>
                      <span className="btn-arrow" aria-hidden="true">↓</span>
                    </a>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </section>

        <section className="sp-block wrap" id="apply" aria-labelledby="cp-how">
          <h2 className="sp-h2" id="cp-how">
            Apply
          </h2>
          <ApplyForm roles={OPEN_JOBS.map((j) => ({ id: j.id, title: j.title }))} />
        </section>
      </main>
      <Footer />
    </>
  );
}
