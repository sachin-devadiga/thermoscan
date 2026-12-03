import type { Metadata } from "next";
import LegalPageShell from "@/components/LegalPageShell";
import { businessConfig } from "@/data/business";

export const metadata: Metadata = {
  title: "Privacy notice",
  description:
    "How enquiry information is intended to be handled on this thermal imaging website.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function PrivacyPage() {
  return (
    <LegalPageShell
      eyebrow="Site information"
      title="Privacy notice"
      intro="This page explains how personal information submitted through the enquiry form is intended to be handled. It is a template that must be completed and reviewed by the business before launch."
    >
      <div className="rounded-lg border border-orange/35 bg-orange/[0.06] p-5">
        <p className="text-sm font-semibold text-navy">
          Template notice — action required
        </p>
        <p className="mt-2 text-sm leading-6 text-slate">
          The legal entity, contact details, retention period, jurisdiction and
          any additional processing tools must be confirmed by the site owner.
          This page is not legal advice.
        </p>
      </div>

      <div className="mt-10 space-y-10 text-sm leading-7 text-slate">
        <section aria-labelledby="who-we-are">
          <h2
            id="who-we-are"
            className="font-heading text-xl font-semibold text-navy"
          >
            Who is responsible for your information
          </h2>
          <p className="mt-3">
            The website operator and data controller is{" "}
            <strong className="font-semibold text-navy">
              {businessConfig.companyName}
            </strong>
            , [add registered business details]. Contact the business at{" "}
            {businessConfig.email ? (
              <a
                href={businessConfig.email.href}
                className="font-medium text-blue underline underline-offset-4"
              >
                {businessConfig.email.display}
              </a>
            ) : (
              <span className="font-medium text-navy">
                [add privacy contact email]
              </span>
            )}{" "}
            for questions about this notice or your information.
          </p>
        </section>

        <section aria-labelledby="what-we-collect">
          <h2
            id="what-we-collect"
            className="font-heading text-xl font-semibold text-navy"
          >
            What the enquiry form collects
          </h2>
          <p className="mt-3">
            The form may collect your name, email address, phone number,
            property type, area or location, the survey type you select, your
            message and the time you give consent. The hosting provider may also
            process technical information such as your IP address and browser
            details in server logs for security and reliability.
          </p>
          <p className="mt-3">
            Please do not submit sensitive information, access codes, payment
            details or information about another person that you do not have
            permission to share.
          </p>
        </section>

        <section aria-labelledby="why-we-use-it">
          <h2
            id="why-we-use-it"
            className="font-heading text-xl font-semibold text-navy"
          >
            Why it is used
          </h2>
          <p className="mt-3">
            Enquiry information is intended to be used to respond to your
            question, assess whether a survey is suitable, agree a scope and
            provide requested services. The site owner must confirm the lawful
            basis that applies in its jurisdiction, such as legitimate
            interests, consent or steps taken at your request before entering a
            contract.
          </p>
        </section>

        <section aria-labelledby="sharing">
          <h2
            id="sharing"
            className="font-heading text-xl font-semibold text-navy"
          >
            Sharing and delivery
          </h2>
          <p className="mt-3">
            The site operator may use hosting, security and form-delivery
            providers to operate the website and receive enquiries. Those
            providers and their locations must be documented by the site owner.
            Information should not be sold or shared for unrelated marketing.
          </p>
          <p className="mt-3">
            This demonstration build does not send an enquiry unless a delivery
            method has been configured by the operator. When no delivery method
            is configured, the form reports that delivery has failed rather than
            pretending an enquiry was received.
          </p>
        </section>

        <section aria-labelledby="retention">
          <h2
            id="retention"
            className="font-heading text-xl font-semibold text-navy"
          >
            How long it is kept
          </h2>
          <p className="mt-3">
            [Add the retention period and deletion process]. Retention should
            reflect the purpose of the enquiry, any contractual or legal record
            requirements, and the service providers used.
          </p>
        </section>

        <section aria-labelledby="rights">
          <h2
            id="rights"
            className="font-heading text-xl font-semibold text-navy"
          >
            Your rights
          </h2>
          <p className="mt-3">
            Depending on the jurisdiction that applies, you may have rights to
            request access to, correction of or deletion of your information, to
            object to or restrict certain processing, or to raise a concern with
            a supervisory authority. The applicable jurisdiction and complaint
            route must be added by the site owner before launch.
          </p>
        </section>

        <section aria-labelledby="cookies">
          <h2
            id="cookies"
            className="font-heading text-xl font-semibold text-navy"
          >
            Cookies and analytics
          </h2>
          <p className="mt-3">
            This build does not include marketing cookies or an analytics
            package. Hosting and security providers may process technical data
            necessary to deliver the site. The video library uses YouTube&apos;s
            privacy-enhanced embed; no YouTube player is loaded until a visitor
            presses play. Once loaded, YouTube may process technical data and set
            cookies under Google&apos;s own policies. If analytics or advertising
            tools are added, this notice and any required consent controls must
            be updated.
          </p>
        </section>
      </div>
    </LegalPageShell>
  );
}
