import { company } from "../data/content";

const sections = [
  {
    title: "1. Introduction",
    body: [
      `${company.name}, operated by ${company.legalName}, is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard information when you visit our website, contact us, or use our products and services.`,
      "By using this website or providing information to us, you agree to the practices described in this policy.",
    ],
  },
  {
    title: "2. Information We Collect",
    body: [
      "We may collect personal information that you voluntarily provide, including your name, email address, telephone number, company name, job title, and information included in messages or project inquiries.",
      "We may also automatically collect limited technical information when you use our website, such as IP address, browser and device type, operating system, pages visited, referring URLs, and usage data.",
    ],
  },
  {
    title: "3. How We Use Your Information",
    body: [
      "We use information to respond to inquiries, provide requested services, operate and improve our website, communicate with you, process projects and support requests, maintain security, prevent fraud, and comply with legal obligations.",
      "We may use anonymized or aggregated information for analytics and business reporting. We do not sell your personal information.",
    ],
  },
  {
    title: "4. Cookies and Similar Technologies",
    body: [
      "Our website may use essential cookies and similar technologies to support core functionality and understand how visitors use our services. You can control cookies through your browser settings.",
      "Disabling certain cookies may affect website functionality. We may update the types of cookies used as our website or technology evolves.",
    ],
  },
  {
    title: "5. Sharing and Disclosure",
    body: [
      "We may share information with trusted service providers who help us operate our website, deliver services, process communications, or comply with legal obligations. These providers are authorized to use information only as necessary to perform services for us.",
      "We may disclose information if required by law, legal process, court order, or government request, or where necessary to protect our rights, users, systems, or the public.",
    ],
  },
  {
    title: "6. International Processing and Retention",
    body: [
      "Information may be processed or stored in countries other than the country from which it was collected. We take reasonable measures to protect information wherever it is processed.",
      "We retain personal information only for as long as reasonably necessary to fulfill the purposes described in this policy, provide services, resolve disputes, maintain records, and meet legal or regulatory requirements.",
    ],
  },
  {
    title: "7. Data Security",
    body: [
      "We use reasonable administrative, technical, and organizational safeguards to protect personal information against unauthorized access, loss, misuse, alteration, or disclosure.",
      "No method of transmission or storage is completely secure. We cannot guarantee absolute security, and you use our website and services at your own risk.",
    ],
  },
  {
    title: "8. Your Rights and Choices",
    body: [
      "Subject to applicable law, you may request access to, correction of, or deletion of your personal information, or object to or restrict certain processing.",
      "You may also withdraw consent where processing is based on consent. A request may be subject to identity verification and exceptions required or permitted by law.",
    ],
  },
  {
    title: "9. Third-Party Links and Services",
    body: [
      "Our website may contain links to third-party websites or services. We are not responsible for the privacy practices or content of those third parties.",
      "We encourage you to review the privacy policies of any third-party websites or services you use.",
    ],
  },
  {
    title: "10. Children's Privacy",
    body: [
      "Our website and services are not directed to children under 13, and we do not knowingly collect personal information from children under 13.",
      "If you believe that a child has provided personal information to us, please contact us so that we can take appropriate action.",
    ],
  },
  {
    title: "11. Changes to This Policy",
    body: [
      "We may update this Privacy Policy from time to time. The updated version will be posted on this page with a revised effective date.",
      "Your continued use of the website after an update constitutes acceptance of the revised policy to the extent permitted by law.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container max-w-[860px]">
        <p className="eyebrow">Legal</p>
        <h1 className="mt-3.5 text-[30px] leading-tight sm:text-[36px] lg:text-[42px]">
          Privacy Policy
        </h1>
        <p className="mt-5 max-w-[62ch] text-[16.5px] text-fog">
          This policy describes how {company.legalName} handles personal
          information collected through the Omnivera website and services.
        </p>
        <p className="mt-3 text-[13px] text-fog-dim">
          Effective date: November 21, 2026
        </p>

        <div className="mt-12 flex flex-col gap-5">
          {sections.map((section) => (
            <article
              key={section.title}
              className="rounded-m border border-line bg-white/[0.015] p-6 sm:p-8"
            >
              <h2 className="text-[18px] sm:text-[20px]">{section.title}</h2>
              <div className="mt-4 flex flex-col gap-3">
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="text-[14.5px] leading-7 text-fog">
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>

        <article className="mt-5 rounded-m border border-line-strong bg-brand-500/[0.05] p-6 sm:p-8">
          <h2 className="text-[18px] sm:text-[20px]">12. Contact Us</h2>
          <p className="mt-4 text-[14.5px] leading-7 text-fog">
            For privacy questions or requests, contact {company.legalName} at{" "}
            <a
              className="text-brand-300 underline decoration-brand-300/30 underline-offset-4"
              href={`mailto:${company.email}`}
            >
              {company.email}
            </a>
            .
          </p>
          <p className="mt-2 text-[14.5px] leading-7 text-fog">
            Mailing address: {company.address}
          </p>
        </article>
      </div>
    </section>
  );
}
