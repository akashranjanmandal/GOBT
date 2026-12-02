import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/ui/LegalPage";
import { CONTACT } from "@/lib/content";
import { SITE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How GOBT (Group Of Blooming Technicians) collects, uses, shares and protects personal data on gobt.in, and your rights under India's DPDP Act, 2023.",
  alternates: { canonical: "/privacy" },
};

/* Written for India's Digital Personal Data Protection Act, 2023 and the
   IT (Reasonable Security Practices…) Rules, 2011. Keep the cookie table in
   step with the code: lib/consent.ts, lib/referral/*, components/analytics. */
export default function Privacy() {
  const mail = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>;
  return (
    <LegalPage title="Privacy Policy" updated="3 December 2026">
      <p>
        This policy explains how {SITE.legalName} (&ldquo;GOBT&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), based in {SITE.city}, {SITE.region}, India,
        collects, uses, shares and protects personal data through {SITE.url.replace("https://", "")} and the services offered on it. Under India&apos;s Digital
        Personal Data Protection Act, 2023 (&ldquo;DPDP Act&rdquo;), GOBT is the <strong>data fiduciary</strong> for this data. By using the website or
        submitting a form you agree to this policy.
      </p>

      <h2>What we collect, and why</h2>
      <h3>Contact form, project estimator, email and WhatsApp</h3>
      <p>
        Your name, email address, phone or WhatsApp number (if given), company name (optional), the details of your project or estimate, your message and the
        page you sent it from. These are saved in our secure staff system (they are not sent by email). We use them to reply to you, discuss your project, and prepare
        proposals or quotations you ask for.
      </p>

      <h3>Internship and job applications</h3>
      <p>
        Your name, email, mobile number, college, course and year of study, any project or portfolio links, your message and your resume. These are stored in our
        secure staff system and used only to assess your application and contact you about it. We keep applications for as long as needed for recruitment, and
        normally no longer than 12 months, unless you join us. You can ask us to delete yours at any time.
      </p>

      <h3>Robotics &amp; AI Academy registrations (children&apos;s data)</h3>
      <p>
        The student&apos;s name, class and school, the parent&apos;s or guardian&apos;s mobile and WhatsApp numbers, address, chosen course and centre. A
        registration is accepted only from a parent or lawful guardian, who gives consent on the student&apos;s behalf. We use these details only to process the
        admission, run classes and contact the parent. We do <strong>not</strong> track children&apos;s behaviour or show them targeted advertising.
      </p>

      <h3>Referral programme</h3>
      <p>
        Referrers give us their email, name, phone number and UPI ID (for payouts). We record the leads they send and the visits and shares made through their
        referral links. When you refer someone, you confirm that they agreed to be contacted by GOBT. The details of referred people are used only to contact them
        about the service they need. See the <Link href="/referral/terms">referral programme terms</Link>.
      </p>

      <h3>Certificates</h3>
      <p>
        For internship, training and work-completion certificates we record the person&apos;s name, role or course, dates and certificate number. Certificates are
        listed on <Link href="/certificates">gobt.in/certificates</Link> so that anyone, such as an employer, can verify them. If you would rather your certificate is
        not listed publicly, email us and we will remove it from the list while keeping it verifiable by its number.
      </p>

      <h3>Clients and quotations</h3>
      <p>
        For quotations, contracts and projects we keep the client&apos;s name, organisation, address, phone and email, and the project and billing details, as
        needed to provide our services and meet tax and accounting obligations.
      </p>

      <h3>Website analytics (only if you accept)</h3>
      <p>
        If you choose &ldquo;Accept all&rdquo; in the cookie banner, our own analytics record the pages you visit, how you arrived (for example from Google or a
        shared link), device, browser and operating system, screen size, language, approximate location (country, state and city), time on page, how far you
        scroll, page loading speed, and clicks on our WhatsApp, phone and email links. A random identifier stored in your browser lets us count returning
        visitors. <strong>We do not store your IP address</strong>, and this data is not used to identify you or for advertising. If you choose &ldquo;Essential
        only&rdquo;, none of this is collected.
      </p>

      <h3>Spam and abuse protection</h3>
      <p>
        To stop automated spam, each browser can send one form (enquiry, application or registration) per day. For this we set an essential cookie with a
        random identifier and keep a one-way, scrambled code made from your network (IP) address. The address itself is not stored, the code cannot be turned
        back into it, and both are deleted after 2 days. Our legal basis is our legitimate interest in keeping the service secure.
      </p>

      <h3>Staff panel</h3>
      <p>For security, when our staff log in to our admin panel we record their logins and actions, including IP address and device.</p>

      <h3>Google Search Console</h3>
      <p>Google tells us, in totals only, which searches showed our website and how often it was clicked. This contains no personal data about you.</p>

      <h2 id="cookies">Cookies and browser storage</h2>
      <p>
        Essential items are needed for the site to work and are always on. Analytics items are used only after you choose &ldquo;Accept all&rdquo;. You can change
        your choice at any time with <strong>Cookie settings</strong> at the bottom of every page, or clear them in your browser.
      </p>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Purpose</th>
            <th>Kept for</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>gobt_consent</td>
            <td>Essential (browser storage)</td>
            <td>Remembers your cookie choice</td>
            <td>Until you clear it</td>
          </tr>
          <tr>
            <td>gobt-booted</td>
            <td>Essential (browser storage)</td>
            <td>Skips the intro animation after the first page</td>
            <td>Until you close the tab</td>
          </tr>
          <tr>
            <td>gobt_ref, gobt_ch</td>
            <td>Essential for the referral programme (cookie)</td>
            <td>Set only when you open someone&apos;s referral link, so the right person is credited</td>
            <td>90 days</td>
          </tr>
          <tr>
            <td>gobt_vid</td>
            <td>Essential for the referral programme (cookie)</td>
            <td>Counts each visitor to a referral link once</td>
            <td>1 year</td>
          </tr>
          <tr>
            <td>gobt_rf</td>
            <td>Essential (cookie)</td>
            <td>Keeps referrers logged in to their dashboard</td>
            <td>30 days</td>
          </tr>
          <tr>
            <td>gobt_sid</td>
            <td>Essential (cookie)</td>
            <td>Random identifier that limits form submissions to one a day, to stop spam</td>
            <td>1 year</td>
          </tr>
          <tr>
            <td>gobt_admin</td>
            <td>Essential (cookie)</td>
            <td>Keeps GOBT staff logged in to the admin panel</td>
            <td>12 hours</td>
          </tr>
          <tr>
            <td>gobt_a_v, gobt_a_s</td>
            <td>Analytics (browser storage)</td>
            <td>Random visitor and visit identifiers for our own analytics</td>
            <td>Until you clear them or choose &ldquo;Essential only&rdquo;</td>
          </tr>
          <tr>
            <td>_ga, _ga_*</td>
            <td>Analytics (cookie, Google)</td>
            <td>Google Analytics, only if we enable it and you accept analytics</td>
            <td>Up to 2 years</td>
          </tr>
        </tbody>
      </table>

      <h2>Who we share data with</h2>
      <p>We do not sell personal data. We share it only with service providers who help us run the website and our work, under their own security obligations:</p>
      <ul>
        <li>
          <strong>Netlify</strong> (website hosting; it processes requests, which include your IP address, to deliver pages).
        </li>
        <li>
          <strong>Turso</strong> (our database, hosted in Mumbai, India).
        </li>
        <li>
          <strong>Google</strong> (login codes and staff reports through Gmail / Google Workspace, Search Console, and Google Analytics if enabled).
        </li>
      </ul>
      <p>
        Some of these providers may process data outside India. We may also disclose data where required by law, a court or a government authority, or to
        protect our rights or the safety of others.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep personal data only as long as needed for the purpose it was collected for, or as required by law (for example, tax and accounting records), and
        then delete it. You can ask us to delete your data sooner, as described below.
      </p>

      <h2>Security</h2>
      <p>
        We protect data with encrypted connections (HTTPS), access limited to authorised staff with individual logins and hashed passwords, activity logs, and
        reputable hosting providers. No system is completely secure; if a breach affects your data, we will inform you and the authorities as the law requires.
      </p>

      <h2>Your rights</h2>
      <p>Under the DPDP Act you can:</p>
      <ul>
        <li>ask what personal data we hold about you and how we use it;</li>
        <li>ask us to correct, complete, update or delete it;</li>
        <li>withdraw your consent at any time (this doesn&apos;t affect what was done before);</li>
        <li>nominate someone to exercise these rights if you die or become unable to;</li>
        <li>raise a grievance with us, and then with the Data Protection Board of India if it isn&apos;t resolved.</li>
      </ul>
      <p>To use any of these rights, email {mail}. We respond within 30 days.</p>

      <h2>Visitors and clients outside India</h2>
      <h3>European Union, EEA and United Kingdom (GDPR / UK GDPR)</h3>
      <p>
        We process your data on these legal bases: <strong>contract</strong> (to answer your enquiry and deliver work you ask for), <strong>consent</strong>
        (analytics cookies, applications, Academy registrations; you can withdraw it at any time) and <strong>legitimate interests</strong> (security, fraud
        prevention, improving our services). Your data is handled by us in India and by the providers listed above; where it leaves the EEA or UK we rely on
        safeguards such as the European Commission&apos;s Standard Contractual Clauses used by those providers. In addition to the rights above you can ask
        for a copy of your data in a portable format, object to processing based on legitimate interests, and complain to your local data protection authority.
      </p>
      <h3>California, USA (CCPA / CPRA)</h3>
      <p>
        We do not sell your personal information or share it for cross-context behavioural advertising, and we do not use sensitive personal information to
        infer characteristics about you. You can ask to know what we collect and why, and to correct or delete it, by emailing {mail}. We will not treat you
        differently for using these rights.
      </p>
      <p>Wherever you are, we respond to requests within 30 days.</p>

      <h2>Children</h2>
      <p>
        Apart from Academy registrations made by a parent or guardian, the website is not meant for children under 18, and we do not knowingly collect their data.
        If you believe a child has sent us personal data without a parent&apos;s consent, email {mail} and we will delete it.
      </p>

      <h2>Grievance Officer</h2>
      <p>
        Grievance Officer: <strong>Suprime Mandal</strong>, Director, GOBT, {SITE.city}, {SITE.region}, India. Email: {mail} · Phone: {SITE.phone}. We
        acknowledge grievances within 48 hours and resolve them within 30 days.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy as our services or the law change. The date at the top shows the latest version; significant changes will be highlighted on
        the website.
      </p>

      <h2>Contact</h2>
      <p>
        Privacy questions: {mail}. Careers questions: <a href={`mailto:${CONTACT.careers}`}>{CONTACT.careers}</a>.
      </p>
    </LegalPage>
  );
}
