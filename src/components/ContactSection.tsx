"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Youtube,
} from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { Scroll3D } from "@/components/Scroll3D";
import SectionHeading from "@/components/SectionHeading";
import { businessConfig } from "@/data/business";
import { serviceIds, serviceOptions, type ServiceId } from "@/data/services";
import {
  inspectionEnquirySchema,
  propertyTypeValues,
  type InspectionEnquiryInput,
} from "@/lib/validations";
import { cn } from "@/lib/utils";

interface EnquiryResponse {
  success?: boolean;
  referenceId?: string;
  message?: string;
  error?: string;
  code?: string;
  fieldErrors?: Record<string, string[] | undefined>;
}

const emptyFormValues: InspectionEnquiryInput = {
  fullName: "",
  email: "",
  phoneNumber: "",
  propertyType: "House",
  serviceId: "water-leakage",
  propertyLocation: "",
  message: "",
  consent: false,
  website: "",
};

const inputBaseClass =
  "w-full rounded-lg border bg-[#070B14] px-3.5 py-3 text-sm text-white placeholder:text-white/55 transition-colors focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange/20";

function FieldError({
  id,
  message,
}: {
  id: string;
  message?: string;
}) {
  if (!message) return null;

  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-white">
      <AlertTriangle
        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange"
        aria-hidden="true"
      />
      {message}
    </p>
  );
}

export default function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [submissionSuccess, setSubmissionSuccess] = useState<string | null>(
    null
  );
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const hasContactFallback = Boolean(
    businessConfig.phone || businessConfig.whatsapp || businessConfig.email
  );

  const {
    register,
    handleSubmit,
    reset,
    setError,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<InspectionEnquiryInput>({
    resolver: zodResolver(inspectionEnquirySchema),
    defaultValues: emptyFormValues,
    mode: "onTouched",
  });

  useEffect(() => {
    const handleSelectService = (event: Event) => {
      const detail = (event as CustomEvent<unknown>).detail;
      if (
        typeof detail === "string" &&
        (serviceIds as readonly string[]).includes(detail)
      ) {
        setValue("serviceId", detail as ServiceId, { shouldDirty: true });
      }
    };

    window.addEventListener("thermoscan:select-service", handleSelectService);
    return () =>
      window.removeEventListener("thermoscan:select-service", handleSelectService);
  }, [setValue]);

  useEffect(() => {
    if (!submissionSuccess && !submissionError) return;
    statusRef.current?.focus();
  }, [submissionSuccess, submissionError]);

  const onSubmit = async (values: InspectionEnquiryInput) => {
    setSubmissionSuccess(null);
    setSubmissionError(null);

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20_000);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
        signal: controller.signal,
      });

      const result = (await response.json().catch(() => ({}))) as EnquiryResponse;

      if (!response.ok) {
        if (result.fieldErrors) {
          for (const [field, messages] of Object.entries(result.fieldErrors)) {
            if (
              field in emptyFormValues &&
              field !== "website" &&
              messages?.[0]
            ) {
              setError(field as keyof InspectionEnquiryInput, {
                type: "server",
                message: messages[0],
              });
            }
          }
        }

        if (result.code === "DELIVERY_NOT_CONFIGURED") {
          setSubmissionError(
            "The online enquiry form is not connected to a delivery service yet. Please use one of the direct contact details shown if available, or try again later."
          );
        } else {
          setSubmissionError(
            result.error ||
              "Your enquiry could not be sent. Please check your details and try again."
          );
        }
        return;
      }

      if (!result.referenceId) {
        setSubmissionError(
          "The server response did not include a delivery confirmation. Please try again or use another contact method."
        );
        return;
      }

      setSubmissionSuccess(
        `${
          values.fullName.split(" ")[0] || "Thank you"
        }, your enquiry was delivered successfully. Reference: ${
          result.referenceId
        }. Keep this reference for any follow-up.`
      );
      reset(emptyFormValues);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        setSubmissionError(
          "The request took too long to complete. Please try again or use a direct contact method if one is available."
        );
      } else {
        setSubmissionError(
          "The enquiry could not reach the server. Please check your connection and try again."
        );
      }
    } finally {
      window.clearTimeout(timeout);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 bg-[#060911]/85 py-24 text-white backdrop-blur-md sm:py-28 lg:py-32"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="08 — Enquiries"
            titleId="contact-heading"
            title="Tell us what you are seeing."
            tone="dark"
            description="A short description is enough to begin. Include the property type, the area affected and when the concern appears. Fields marked with an asterisk are required."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <Reveal>
            <Scroll3D rotateXRange={[5, 0, -2]} yRange={[16, 0, -10]}>
              <aside className="overflow-hidden rounded-2xl border border-white/12 bg-[#0B1220]/90 text-white shadow-card backdrop-blur-xl">
              <div className="thermal-spectrum-bar h-1 w-full" aria-hidden="true" />
              <div className="p-6 sm:p-8">
                <h3 className="text-xl font-semibold text-white">
                  Direct contact
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/75">
                  Reach the business directly by phone, WhatsApp or email using
                  the details below.
                </p>

                <div className="mt-7 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/65">
                        Phone
                      </p>
                      <div className="mt-1 break-words text-sm">
                        {businessConfig.phone ? (
                          <a
                            href={businessConfig.phone.href}
                            className="font-medium text-white underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-white"
                          >
                            {businessConfig.phone.display}
                          </a>
                        ) : (
                          <span className="text-white/65">
                            {businessConfig.contactPlaceholders.phone}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MessageCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/65">
                        WhatsApp
                      </p>
                      <div className="mt-1 break-words text-sm">
                        {businessConfig.whatsapp ? (
                          <a
                            href={businessConfig.whatsapp.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-white underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-white"
                          >
                            Message on WhatsApp
                            <span className="sr-only"> (opens in a new tab)</span>
                          </a>
                        ) : (
                          <span className="text-white/65">
                            {businessConfig.contactPlaceholders.whatsapp}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/65">
                        Email
                      </p>
                      <div className="mt-1 break-words text-sm">
                        {businessConfig.email ? (
                          <a
                            href={businessConfig.email.href}
                            className="font-medium text-white underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-white"
                          >
                            {businessConfig.email.display}
                          </a>
                        ) : (
                          <span className="text-white/65">
                            {businessConfig.contactPlaceholders.email}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {businessConfig.serviceArea || businessConfig.address ? (
                    <div className="flex items-start gap-3.5">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/65">
                          Service area / address
                        </p>
                        <div className="mt-1 whitespace-pre-line break-words text-sm leading-6">
                          {[businessConfig.serviceArea, businessConfig.address]
                            .filter(Boolean)
                            .join("\n")}
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {businessConfig.workingHours ? (
                    <div className="flex items-start gap-3.5">
                      <Clock
                        className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/65">
                          Working hours
                        </p>
                        <div className="mt-1 text-sm leading-6">
                          {businessConfig.workingHours}
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>

                <div className="mt-8 border-t border-white/10 pt-5">
                  {businessConfig.socialLinks.length > 0 ? (
                    <div className="mb-5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/65">
                        Follow ThermoScan
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                        {businessConfig.socialLinks.map((social) => {
                          const Icon =
                            social.label === "Instagram" ? Instagram : Youtube;

                          return (
                            <li key={social.href}>
                              <a
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-sm font-medium text-white underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-white"
                              >
                                <Icon
                                  className="h-4 w-4 text-orange"
                                  aria-hidden="true"
                                />
                                {social.label}
                                <span className="sr-only">
                                  {" "}
                                  {social.handle} (opens in a new tab)
                                </span>
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ) : null}
                  <p className="text-xs leading-5 text-white/65">
                    Thermal imaging is a screening tool. It does not replace a
                    building survey, moisture test, structural assessment or
                    emergency service.
                  </p>
                </div>
              </div>
              </aside>
            </Scroll3D>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="rounded-2xl border border-white/12 bg-[#0C1322]/90 p-6 shadow-card backdrop-blur-xl sm:p-8">
              <div className="flex flex-col gap-1 border-b border-white/12 pb-5">
                <h3 className="text-xl font-semibold text-white">
                  Request an inspection
                </h3>
                <p className="text-sm leading-6 text-white/75">
                  Your details are used to respond to this enquiry. Submitting
                  the form does not create a confirmed appointment.
                </p>
              </div>

              <div
                ref={statusRef}
                tabIndex={-1}
                className="outline-none"
                aria-live="polite"
              >
                <AnimatePresence mode="wait">
                  {submissionSuccess ? (
                    <motion.div
                      key="enquiry-success"
                      role="status"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="mt-5 flex gap-3 rounded-lg border border-sky-400/40 bg-sky-400/10 p-4 text-sm text-white"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-sky-400"
                        aria-hidden="true"
                      />
                      <p className="leading-6">{submissionSuccess}</p>
                    </motion.div>
                  ) : null}

                  {submissionError ? (
                    <motion.div
                      key="enquiry-error"
                      role="alert"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="mt-5 flex gap-3 rounded-lg border border-orange/45 bg-orange/10 p-4 text-sm text-white"
                    >
                      <AlertTriangle
                        className="mt-0.5 h-5 w-5 shrink-0 text-orange"
                        aria-hidden="true"
                      />
                      <div className="leading-6">
                        <p>{submissionError}</p>
                        {hasContactFallback ? (
                          <p className="mt-1 text-xs text-white/80">
                            You can also use the direct contact details in the
                            adjacent panel.
                          </p>
                        ) : null}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="mt-6 space-y-5"
                noValidate
              >
                <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    {...register("website")}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-2 block text-sm font-semibold text-white"
                    >
                      Full name{" "}
                      <span className="text-orange" aria-hidden="true">
                        *
                      </span>
                      <span className="sr-only">(required)</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="e.g. Alex Morgan"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? "fullName-error" : undefined
                      }
                      className={cn(
                        inputBaseClass,
                        errors.fullName ? "border-orange" : "border-white/20"
                      )}
                      {...register("fullName")}
                    />
                    <FieldError
                      id="fullName-error"
                      message={errors.fullName?.message}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phoneNumber"
                      className="mb-2 block text-sm font-semibold text-white"
                    >
                      Phone number{" "}
                      <span className="text-orange" aria-hidden="true">
                        *
                      </span>
                      <span className="sr-only">(required)</span>
                    </label>
                    <input
                      id="phoneNumber"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="Include country code"
                      aria-invalid={Boolean(errors.phoneNumber)}
                      aria-describedby={
                        errors.phoneNumber ? "phoneNumber-error" : undefined
                      }
                      className={cn(
                        inputBaseClass,
                        errors.phoneNumber ? "border-orange" : "border-white/20"
                      )}
                      {...register("phoneNumber")}
                    />
                    <FieldError
                      id="phoneNumber-error"
                      message={errors.phoneNumber?.message}
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-semibold text-white"
                    >
                      Email address{" "}
                      <span className="text-orange" aria-hidden="true">
                        *
                      </span>
                      <span className="sr-only">(required)</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="e.g. alex@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className={cn(
                        inputBaseClass,
                        errors.email ? "border-orange" : "border-white/20"
                      )}
                      {...register("email")}
                    />
                    <FieldError id="email-error" message={errors.email?.message} />
                  </div>

                  <div>
                    <label
                      htmlFor="propertyType"
                      className="mb-2 block text-sm font-semibold text-white"
                    >
                      Property type{" "}
                      <span className="text-orange" aria-hidden="true">
                        *
                      </span>
                      <span className="sr-only">(required)</span>
                    </label>
                    <select
                      id="propertyType"
                      aria-invalid={Boolean(errors.propertyType)}
                      aria-describedby={
                        errors.propertyType ? "propertyType-error" : undefined
                      }
                      className={cn(
                        inputBaseClass,
                        "appearance-none pr-9",
                        errors.propertyType ? "border-orange" : "border-white/20"
                      )}
                      {...register("propertyType")}
                    >
                      {propertyTypeValues.map((propertyType) => (
                        <option key={propertyType} value={propertyType}>
                          {propertyType}
                        </option>
                      ))}
                    </select>
                    <FieldError
                      id="propertyType-error"
                      message={errors.propertyType?.message}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="serviceId"
                    className="mb-2 block text-sm font-semibold text-white"
                  >
                    Survey of interest{" "}
                    <span className="text-orange" aria-hidden="true">
                      *
                    </span>
                    <span className="sr-only">(required)</span>
                  </label>
                  <select
                    id="serviceId"
                    aria-invalid={Boolean(errors.serviceId)}
                    aria-describedby={
                      errors.serviceId ? "serviceId-error" : undefined
                    }
                    className={cn(
                      inputBaseClass,
                      "appearance-none pr-9",
                      errors.serviceId ? "border-orange" : "border-white/20"
                    )}
                    {...register("serviceId")}
                  >
                    {serviceOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <FieldError
                    id="serviceId-error"
                    message={errors.serviceId?.message}
                  />
                </div>

                <div>
                  <label
                    htmlFor="propertyLocation"
                    className="mb-2 block text-sm font-semibold text-white"
                  >
                    Town, postcode or area{" "}
                    <span className="text-orange" aria-hidden="true">
                      *
                    </span>
                    <span className="sr-only">(required)</span>
                  </label>
                  <input
                    id="propertyLocation"
                    type="text"
                    autoComplete="address-level2"
                    placeholder="e.g. City centre or SW1"
                    aria-invalid={Boolean(errors.propertyLocation)}
                    aria-describedby={
                      errors.propertyLocation
                        ? "propertyLocation-error"
                        : undefined
                    }
                    className={cn(
                      inputBaseClass,
                      errors.propertyLocation ? "border-orange" : "border-white/20"
                    )}
                    {...register("propertyLocation")}
                  />
                  <FieldError
                    id="propertyLocation-error"
                    message={errors.propertyLocation?.message}
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-semibold text-white"
                  >
                    What are you seeing?{" "}
                    <span className="text-orange" aria-hidden="true">
                      *
                    </span>
                    <span className="sr-only">(required)</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    maxLength={1500}
                    placeholder="Where is it, when does it appear, and what have you noticed so far?"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message
                        ? "message-error message-help"
                        : "message-help"
                    }
                    className={cn(
                      inputBaseClass,
                      "resize-y",
                      errors.message ? "border-orange" : "border-white/20"
                    )}
                    {...register("message")}
                  />
                  <p id="message-help" className="mt-1.5 text-xs text-white/75">
                    Please do not include sensitive personal information.
                  </p>
                  <FieldError
                    id="message-error"
                    message={errors.message?.message}
                  />
                </div>

                <div>
                  <div className="flex items-start gap-3">
                    <input
                      id="consent"
                      type="checkbox"
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={
                        errors.consent ? "consent-error" : undefined
                      }
                      className={cn(
                        "mt-0.5 h-4 w-4 shrink-0 rounded border-white/30 accent-orange focus-visible:outline-offset-2",
                        errors.consent && "outline outline-1 outline-orange"
                      )}
                      {...register("consent")}
                    />
                    <label htmlFor="consent" className="text-xs leading-5 text-white/80">
                      I agree that my details may be used to respond to this
                      enquiry, as described in the{" "}
                      <Link
                        href="/privacy"
                        className="font-medium text-sky-300 underline underline-offset-2 hover:text-white"
                      >
                        privacy notice
                      </Link>
                      .{" "}
                      <span className="text-orange" aria-hidden="true">
                        *
                      </span>
                      <span className="sr-only">(required)</span>
                    </label>
                  </div>
                  <FieldError
                    id="consent-error"
                    message={errors.consent?.message}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#060911] transition-[background-color,box-shadow,transform] duration-300 hover:bg-orange hover:text-midnight motion-safe:hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-orange disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      Sending enquiry…
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send enquiry
                    </>
                  )}
                </button>

                <p className="text-center text-[11px] leading-5 text-white/75">
                  Delivery is confirmed only when a reference number is shown.
                  No appointment is confirmed until the business responds.
                </p>
              </form>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
