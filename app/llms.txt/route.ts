import { WORKS } from "@/lib/content";
import { HOME_FAQS, SERVICE_PAGES, SITE, servicePath, workPath } from "@/lib/seo";

export const dynamic = "force-static";

/* llms.txt — a plain summary of the site for AI assistants and answer engines */
export function GET() {
  const body = [
    `# ${SITE.legalName}`,
    "",
    `> ${SITE.description}`,
    "",
    `Based in ${SITE.city}, ${SITE.region}, India. Works with clients across India and in the United States, United Kingdom, Australia, Canada and Europe. Contact: ${SITE.email}, ${SITE.phone} (phone and WhatsApp). Replies within 24 hours.`,
    "",
    "Recognised by DPIIT (Government of India) under Startup India. 125+ products launched, 19+ active clients.",
    "",
    "## Services",
    "",
    ...SERVICE_PAGES.map((s) => `- [${s.name}](${SITE.url}${servicePath(s.slug)}): ${s.metaDescription}`),
    "",
    "## Case studies",
    "",
    ...WORKS.map((w) => `- [${w.title} — ${w.tag}](${SITE.url}${workPath(w.title)}): ${w.desc}`),
    "",
    "## FAQ",
    "",
    ...HOME_FAQS.map((f) => `- ${f.q} ${f.a}`),
    "",
    "## More",
    "",
    `- [Contact GOBT and get a free quote](${SITE.url}/contact)`,
    `- [About GOBT and the team](${SITE.url}/about)`,
    `- [Hire dedicated developers from India (US, UK, Australia, EU clients)](${SITE.url}/hire-developers)`,
    `- [Software development in Kolkata](${SITE.url}/kolkata)`,
    `- [GOBT Robotics & AI Academy: robotics, Arduino, Python/AI and IoT courses for children from LKG to Class 12 in Falta](${SITE.url}/academy)`,
    `- [Careers: work-from-home Flutter, full stack, AI (in-house RAG/LLM) and research internships for students](${SITE.url}/careers)`,
    `- [Verify a GOBT certificate](${SITE.url}/certificates)`,
    `- [Referral program: earn for referring clients](${SITE.url}/referral)`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
