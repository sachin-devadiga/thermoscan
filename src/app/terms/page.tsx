import type { Metadata } from "next";
import LegalPageShell from "@/components/LegalPageShell";
import { businessConfig } from "@/data/business";

export const metadata: Metadata = {
  title: "Inspection terms",
  description:
    "Important limitations and intended terms for thermal imaging inspection enquiries.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function TermsPage() {
  return (
    <LegalPageShell
      eyebrow="Site information"
      title="Inspection terms"
      intro="These notes set out the intended basis of a thermal survey and the limits of what a website enquiry can confirm. They are a template and require completion by the business before launch."
    >
      <div className="rounded-lg border border-orange/35 bg-orange/[0.06] p-5">
        <p className="text-sm font-semibold text-navy">
          Template terms — action required
        </p>
        <p className="mt-2 text-sm leading-6 text-slate">
          Pricing, cancellation, liability, insurance, complaints, governing law
          and the legal entity must be completed and reviewed by a qualified
          adviser. These notes are not legal advice.
        </p>
      </div>

      <div className="mt-10 space-y-10 text-sm leading-7 text-slate">
        <section aria-labelledby="enquiry">
          <h2
            id="enquiry"
            className="font-heading text-xl font-semibold text-navy"
          >
            A website enquiry is not a booking
          </h2>
          <p className="mt-3">
            Sending the enquiry form does not create a contract or confirm an
            appointment. A survey is only confirmed once the business has agreed
            the scope, access, fees and timing with you in writing. Do not rely
            on a submitted form as confirmation that a visit will take place.
          </p>
        </section>

        <section aria-labelledby="scope">
          <h2
            id="scope"
            className="font-heading text-xl font-semibold text-navy"
          >
            What the thermal survey covers
          </h2>
          <p className="mt-3">
            The survey is intended to observe accessible surfaces using thermal
            imaging and visual inspection within an agreed scope. It is a
            screening exercise. It does not include opening up finishes,
            dismantling services, pressure testing, moisture testing, repair,
            certification of structural safety or any other service unless that
            is separately agreed in writing.
          </p>
        </section>

        <section aria-labelledby="limitations">
          <h2
            id="limitations"
            className="font-heading text-xl font-semibold text-navy"
          >
            Thermal imaging limitations
          </h2>
          <p className="mt-3">
            Thermal images show surface temperature patterns. They do not see
            through building elements and do not by themselves confirm the
            presence of moisture, the source of a leak or the condition of
            hidden structure. Results depend on weather, heating, ventilation,
            surface materials, access and other conditions on the day. A survey
            cannot find every defect, and a lack of an apparent anomaly is not a
            guarantee that a problem does not exist.
          </p>
        </section>

        <section aria-labelledby="your-responsibilities">
          <h2
            id="your-responsibilities"
            className="font-heading text-xl font-semibold text-navy"
          >
            Information and access
          </h2>
          <p className="mt-3">
            You are asked to provide accurate information, make relevant areas
            accessible and follow reasonable preparation guidance. If access is
            unsafe or the conditions are unsuitable, the surveyor may limit or
            stop the visit. Any effect on scope or fee must be agreed by the
            operator under its own terms.
          </p>
        </section>

        <section aria-labelledby="findings">
          <h2
            id="findings"
            className="font-heading text-xl font-semibold text-navy"
          >
            Findings and third parties
          </h2>
          <p className="mt-3">
            Findings are observations made at the time of the survey and are
            provided for the client&apos;s use in deciding next steps. They are not a
            warranty or insurance report. Obtaining appropriate plumbing,
            building, structural, roofing or legal verification remains the
            client&apos;s responsibility before carrying out repairs or entering a
            property transaction.
          </p>
        </section>

        <section aria-labelledby="operator-details">
          <h2
            id="operator-details"
            className="font-heading text-xl font-semibold text-navy"
          >
            Operator details to complete
          </h2>
          <p className="mt-3">
            The service is offered by{" "}
            <strong className="font-semibold text-navy">
              {businessConfig.companyName}
            </strong>
            . [Add registered entity, business address, insurance details,
            complaints route, cancellation policy, fee terms, liability terms and
            governing law.] Any direct contact link shown on the website should
            be confirmed as accurate before enquiries are invited.
          </p>
        </section>
      </div>
    </LegalPageShell>
  );
}
