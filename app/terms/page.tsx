import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/ui/LegalPage";
import { SITE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms for using gobt.in and GOBT's services: quotations, internships, the Robotics & AI Academy, certificates and the referral programme.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  const mail = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>;
  return (
    <LegalPage title="Terms of Use" updated="30 November 2026">
      <p>
        These terms govern your use of {SITE.url.replace("https://", "")} and the services offered on it by {SITE.legalName} (&ldquo;GOBT&rdquo;,
        &ldquo;we&rdquo;, &ldquo;us&rdquo;), {SITE.city}, {SITE.region}, India. By using the website or any of these services you agree to these terms and to
        our <Link href="/privacy">Privacy Policy</Link>. If you do not agree, please do not use the website.
      </p>

      <h2>Using the website</h2>
      <p>You may browse the site and contact us for genuine purposes. You agree not to:</p>
      <ul>
        <li>disrupt, overload or attempt to break into the website, its admin areas or its data;</li>
        <li>submit false, misleading, unlawful or someone else&apos;s information without their permission;</li>
        <li>send spam, automated submissions or malicious files;</li>
        <li>copy the website&apos;s content or code for commercial use without our written permission.</li>
      </ul>

      <h2>Information you submit</h2>
      <p>
        You are responsible for the accuracy of what you send us through forms, applications and registrations, and you confirm you have the right to share it.
        If you give us someone else&apos;s details (for example when referring a person), you confirm they agreed to be contacted by GOBT.
      </p>

      <h2>Quotations, estimates and services</h2>
      <ul>
        <li>Estimates on the website, including the project estimator, are indicative only.</li>
        <li>
          A quotation is valid for the period stated on it (normally 30 days). It becomes binding only when both sides accept it in writing or sign a
          contract, which then sets out the scope, price, payment terms and timeline.
        </li>
        <li>Prices are in Indian Rupees. GST and third-party charges (hosting, domains, app stores, payment gateways and similar) apply as stated in the quotation.</li>
        <li>Work outside the agreed scope is quoted separately.</li>
      </ul>

      <h2>Internships</h2>
      <ul>
        <li>Internships are open to final-year and pre-final-year students, run for 6 months and are done from home.</li>
        <li>
          The first 2 months are an <strong>unpaid probation</strong>. At the end of it GOBT evaluates the intern&apos;s work. Converting an intern to a paid
          internship is at GOBT&apos;s sole discretion; the stipend and its terms are confirmed in writing at that time.
        </li>
        <li>An internship is a learning engagement, not an offer or contract of employment, and does not guarantee a job.</li>
        <li>
          Interns must keep GOBT&apos;s and its clients&apos; information confidential. Work created during the internship belongs to GOBT or its client, and
          may be shown in an intern&apos;s portfolio only with GOBT&apos;s permission.
        </li>
        <li>GOBT may end an internship early for misconduct, breach of confidentiality, or sustained non-participation.</li>
        <li>A certificate is issued on satisfactory completion. If your college requires permission or a letter, arranging it is your responsibility.</li>
      </ul>

      <h2>Robotics &amp; AI Academy</h2>
      <p>
        Academy registrations must be made by a parent or lawful guardian. Submitting the form is a request for admission, not a confirmed seat; fees, the class
        schedule, the centre and any refund terms are confirmed with the parent at admission. GOBT may reschedule or combine classes when needed and will inform
        parents in advance.
      </p>

      <h2>Certificates</h2>
      <p>
        Certificates issued by GOBT can be verified at <Link href="/certificates">gobt.in/certificates</Link> by their number or QR code. Altering, forging or
        misrepresenting a GOBT certificate is prohibited and may be reported to the authorities. GOBT may revoke a certificate that was obtained through false
        information; a revoked certificate shows as revoked when verified.
      </p>

      <h2>Referral programme</h2>
      <p>
        The referral programme has its own <Link href="/referral/terms">terms</Link>, which apply in addition to these. Rewards are subject to verification, and any
        tax on them is handled as required by law.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The website&apos;s design, text, graphics, logo and code belong to GOBT unless stated otherwise. Client names, logos and project screenshots belong to their
        respective owners and are shown only to describe work we have done. Logos of government schemes or registrations, where shown, indicate GOBT&apos;s
        registration or recognition under that scheme and do not mean the government endorses GOBT or its services.
      </p>

      <h2>Third-party links and services</h2>
      <p>Links to other websites and services (for example WhatsApp or client websites) are provided for convenience; we are not responsible for their content or policies.</p>

      <h2>Disclaimer and limitation of liability</h2>
      <p>
        The website is provided &ldquo;as is&rdquo;, without warranties of any kind. To the extent permitted by law, GOBT is not liable for indirect or
        consequential losses arising from the use of the website. Our liability for paid services is limited to what is set out in the relevant quotation or
        contract.
      </p>

      <h2>Indemnity</h2>
      <p>You agree to indemnify GOBT against claims arising from your misuse of the website or breach of these terms.</p>

      <h2>Changes</h2>
      <p>We may update these terms from time to time. The date at the top shows the latest version; continuing to use the website means you accept the changes.</p>

      <h2>Governing law and grievances</h2>
      <p>
        These terms are governed by the laws of India, and the courts in Kolkata, West Bengal have exclusive jurisdiction. For any complaint or grievance, contact
        our Grievance Officer, Suprime Mandal (Director), at {mail} or {SITE.phone}. We acknowledge complaints within 48 hours and aim to resolve them within 30
        days.
      </p>
    </LegalPage>
  );
}
