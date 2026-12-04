import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageHero } from "@/components/marketing/PageHero";
import { PageShell } from "@/components/layout/PageShell";
import { BulletList, TextLink } from "@/components/marketing/ContentBlocks";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { company } from "@/content/company";
import { privacyPolicy } from "@/content/privacyPolicy";
import { pageMetadata } from "@/lib/seo";

// Every statement here describes what the website and CanCraft's enquiry system actually do. Change this page in
// the same release as any change to: the enquiry form's fields, analytics or cookies, attribution storage
// (lib/attribution), service providers, or how the CanCraft mailbox is read.

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "What personal information CanCraft Beverages LLP collects through its website and enquiries, why, who can see it, and how to ask for access or deletion.",
  path: privacyPolicy.path,
});

const providers: [string, string][] = [
  ["Vercel", "Website hosting"],
  ["Neon", "Database in which enquiries are stored"],
  ["Resend", "Delivers enquiry notifications to our mailbox"],
  ["Google", "Our Gmail mailbox and Google Analytics"],
  ["Microsoft", "Storage of encrypted backup copies"],
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="font-display text-2xl font-medium text-ink-950 sm:text-3xl">{title}</h2>
      {children}
    </section>
  );
}

function Sub({ children }: { children: ReactNode }) {
  return <h3 className="pt-2 font-display text-lg font-medium text-ink-950">{children}</h3>;
}

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-accent-600 underline-offset-4 hover:text-accent-500 hover:underline"
    >
      {children}
    </a>
  );
}

export default function PrivacyPolicyPage() {
  const email = (
    <TextLink href={`mailto:${company.contact.email}`}>
      <span className="break-words">{company.contact.email}</span>
    </TextLink>
  );

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: privacyPolicy.path },
        ]}
      />
      <PageHero
        eyebrow="Privacy"
        title="Privacy policy"
        supporting="What personal information we collect, why we collect it and what choices you have."
      />

      <div className="bg-paper-50 py-16 lg:py-20">
        <PageShell>
          <div className="max-w-3xl space-y-12 text-base leading-relaxed text-steel-600 sm:text-lg">
            <div className="space-y-4">
              {privacyPolicy.lastUpdated ? <p>Last updated: {privacyPolicy.lastUpdated}</p> : null}
              <p>
                This policy covers www.cancraftbeverages.com and the emails, calls and messages you exchange
                with {company.legalName} (&ldquo;CanCraft&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) about an
                enquiry.
              </p>
            </div>

            <Section title="Who we are">
              <p>
                {company.legalName}, {company.factory.display}. We decide how the information described here is
                used.
              </p>
              <BulletList
                items={[
                  <>Email: {email}</>,
                  <>
                    Phone and WhatsApp:{" "}
                    <TextLink href={company.contact.phoneHref}>{company.contact.phoneDisplay}</TextLink>
                  </>,
                ]}
              />
            </Section>

            <Section title="What we collect">
              <Sub>When you send an enquiry</Sub>
              <BulletList
                items={[
                  "Your name, company, email address and phone number.",
                  "What you tell us about your project, such as the type of beverage, stage, can size, expected volume, launch timeline, services needed and anything you write in the free-text boxes.",
                  "The date and time, and how you found us: the first page you opened, the website you came from and any campaign tags in the link.",
                ]}
              />
              <Sub>When you email, call or message us</Sub>
              <p>
                Your contact details and what you send us. WhatsApp messages are also handled by WhatsApp under
                its own privacy policy.
              </p>
              <Sub>When you visit the website</Sub>
              <BulletList
                items={[
                  "Basic usage information through Google Analytics: pages viewed, the website you came from, your approximate location, device and browser type, and whether the enquiry form was started or sent. What you type into the form is not sent to Google Analytics.",
                  "Technical information, such as your IP address, which our hosting provider needs to deliver and protect the website. We also use your IP address briefly to limit repeated form submissions.",
                ]}
              />
              <p>
                Please don&apos;t send us sensitive information, such as identity documents, bank details or
                passwords, through the enquiry form.
              </p>
            </Section>

            <Section title="Why we use it">
              <BulletList
                items={[
                  "To reply to your enquiry and discuss your project.",
                  "To prepare quotations, samples, agreements and orders if we work together.",
                  "To keep a record of our conversations, so that you don't have to repeat yourself.",
                  "To understand which pages and sources bring enquiries, and improve the website.",
                  "To keep the website secure and prevent misuse.",
                  "To meet our legal, tax and regulatory duties.",
                ]}
              />
              <p>
                We use the details you send with an enquiry because you chose to give them to us for that
                purpose. We do not sell your personal information, and we do not use it for advertising by other
                companies.
              </p>
            </Section>

            <Section title="Cookies and browser storage">
              <BulletList
                items={[
                  <>
                    <strong className="font-medium text-ink-950">Google Analytics</strong> sets cookies that tell
                    visits apart. We have switched off Google&apos;s advertising features and ad personalisation.
                  </>,
                  <>
                    <strong className="font-medium text-ink-950">Our own browser storage</strong> remembers how
                    you first and last reached the website. We stop using this after 90 days. It stays in your
                    browser and reaches us only if you send an enquiry.
                  </>,
                ]}
              />
              <p>
                You can block or delete cookies and website data in your browser settings. You can also use{" "}
                <External href="https://tools.google.com/dlpage/gaoptout">Google&apos;s opt-out add-on</External>.
                The website and the enquiry form still work.
              </p>
            </Section>

            <Section title="Who can see it">
              <p>
                Only people at CanCraft who need the information for their work can see it. We also use service
                providers that process information for us:
              </p>
              <table className="w-full border-collapse text-left text-base">
                <thead>
                  <tr className="border-b border-steel-300/80">
                    <th scope="col" className="py-3 pr-4 font-display font-medium text-ink-950">
                      Provider
                    </th>
                    <th scope="col" className="py-3 font-display font-medium text-ink-950">
                      What for
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {providers.map(([name, purpose]) => (
                    <tr key={name} className="border-b border-steel-300/50 align-top">
                      <th scope="row" className="py-3 pr-4 font-medium text-ink-950">
                        {name}
                      </th>
                      <td className="py-3">{purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>
                We may also share information when the law requires it, or to protect our legal rights. Some of
                these providers store or process information outside India.
              </p>
            </Section>

            <Section title="How our enquiry system uses Gmail">
              <p>
                We use our own internal tool, CanCraft Growth OS, to keep track of enquiries. It connects to our
                own CanCraft mailbox only, never to yours.
              </p>
              <BulletList
                items={[
                  "It has read-only access. It cannot send, change or delete email.",
                  "It looks at the sender, subject and similar details of new messages to find those that belong to an enquiry. It opens and stores the text only of those messages.",
                  "For all other messages it keeps only a technical reference, the time and the result of that check, not the sender, subject or text.",
                  "The stored information is kept on a computer controlled by CanCraft and is used only to answer and follow up enquiries. It is not used for advertising, is not sold and is not used to train artificial intelligence models.",
                ]}
              />
              <p>
                CanCraft Growth OS&apos;s use and transfer to any other app of information received from Google
                APIs will adhere to the{" "}
                <External href="https://developers.google.com/terms/api-services-user-data-policy">
                  Google API Services User Data Policy
                </External>
                , including the Limited Use requirements.
              </p>
            </Section>

            <Section title="How long we keep it">
              <p>
                We keep enquiry details and related messages for as long as we need them to handle your enquiry
                and any business that follows, normally no longer than {privacyPolicy.retention} after our last
                contact. We keep information longer when the law requires it, for example for tax and accounting
                records, or when we need it to settle a dispute. Backup copies are replaced over time.
              </p>
            </Section>

            <Section title="How we protect it">
              <p>
                The website uses encrypted connections. Access to enquiry details is limited to authorised
                people, and backup copies stored online are encrypted. No system is completely secure. If a
                breach affects your personal information, we will inform you and the authorities as the law
                requires.
              </p>
            </Section>

            <Section title="Your choices and rights">
              <p>You can ask us to:</p>
              <BulletList
                items={[
                  "tell you what personal information we hold about you;",
                  "correct or update it;",
                  "delete it, unless the law requires us to keep it;",
                  "stop using it, by withdrawing your consent. This does not affect what we did before.",
                ]}
              />
              <p>
                Email {email} with the subject &ldquo;Privacy request&rdquo;. We may need to check that the
                request really comes from you. We will reply within {privacyPolicy.replyWithin}.
              </p>
            </Section>

            <Section title="Complaints">
              <p>
                If you are unhappy with how we handled your information, write to {privacyPolicy.contactPerson}{" "}
                at {email}. If we cannot resolve it, you may be able to complain to the Data Protection Board of
                India, as the law provides.
              </p>
            </Section>

            <Section title="Children">
              <p>
                Our services are for businesses. The website is not meant for anyone under 18, and we do not
                knowingly collect their information.
              </p>
            </Section>

            <Section title="Links to other websites">
              <p>
                Our website may link to other websites and services, such as WhatsApp. Their own privacy policies
                apply there.
              </p>
            </Section>

            <Section title="Changes to this policy">
              <p>
                We may update this policy. The current version is always on this page, with the date of the last
                update at the top.
              </p>
            </Section>
          </div>
        </PageShell>
      </div>
    </>
  );
}
