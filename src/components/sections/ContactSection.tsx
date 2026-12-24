"use client";

import { useState, type FormEvent } from "react";
import { StudioIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SERVICES } from "@/data/services";
import { CONTACT_CONFIG } from "@/lib/constants";
import { getRevealProps } from "@/lib/reveal";
import { cn } from "@/lib/utils";
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from "@/lib/validation";

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  email: "",
  company: "",
  service: SERVICES[0].title,
  details: "",
};

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    service: string;
  } | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmittedSummary(null);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        errors?: ContactFormErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        setSubmitError(
          data.error || "Unable to submit your enquiry. Please try again."
        );
        setSubmittedSummary(null);
        return;
      }

      setSubmittedSummary({
        name: values.name.trim(),
        service: values.service,
      });
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch {
      setSubmitError(
        "Unable to connect right now. Please try again or email us directly."
      );
      setSubmittedSummary(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-lavender text-on-lavender py-20 md:py-28 overflow-x-clip"
    >
      <Container>
        <div className="rounded-2xl bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant p-6 sm:p-10 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: CTA Banner Copy */}
            <div
              {...getRevealProps("slide-left")}
              className="lg:col-span-5 space-y-6"
            >
              <Eyebrow index="07" tone="lavender">
                Start a Project
              </Eyebrow>

              <h2 className="type-display-md text-light-on-surface">
                Have an idea? Let&apos;s build something meaningful.
              </h2>

              <p className="type-body-lg text-light-on-surface-variant">
                Tell us what you&apos;re planning. We&apos;ll help you turn your
                idea into a practical digital solution.
              </p>

              <div className="pt-2">
                <Button href="#contact-form" variant="primary" size="lg">
                  <span>Start a Project</span>
                  <StudioIcon name="arrow-right" size={18} />
                </Button>
              </div>

              <div className="pt-6 mt-6 border-t border-light-outline-variant space-y-3">
                <div>
                  <span className="type-mono-sm uppercase tracking-wider text-light-on-surface-variant block">
                    Studio Contact
                  </span>
                  <a
                    href={`mailto:${CONTACT_CONFIG.email}`}
                    className="inline-block type-title-lg text-light-on-surface mt-1 hover:text-indigo transition-colors rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo"
                  >
                    {CONTACT_CONFIG.email}
                  </a>
                </div>
                <p className="type-body-md text-light-on-surface-variant">
                  {CONTACT_CONFIG.locationLabel}
                </p>
              </div>
            </div>

            {/* Right Column: Enquiry Form */}
            <div
              {...getRevealProps("slide-right", 1)}
              className="lg:col-span-7"
            >
              <form
                id="contact-form"
                noValidate
                onSubmit={handleSubmit}
                className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-5 sm:p-7 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block type-label-lg text-light-on-surface"
                    >
                      Name <span className="text-terracotta">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={(e) => {
                        setValues((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }));
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? "contact-name-error" : undefined
                      }
                      placeholder="Your full name"
                      className={cn(
                        "w-full rounded-xl bg-light-surface-container-lowest border px-4 py-3 type-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo",
                        errors.name
                          ? "border-terracotta"
                          : "border-light-outline-variant"
                      )}
                    />
                    {errors.name ? (
                      <p
                        id="contact-name-error"
                        className="type-label-sm text-terracotta"
                      >
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block type-label-lg text-light-on-surface"
                    >
                      Email <span className="text-terracotta">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) => {
                        setValues((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }));
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "contact-email-error" : undefined
                      }
                      placeholder="you@company.com"
                      className={cn(
                        "w-full rounded-xl bg-light-surface-container-lowest border px-4 py-3 type-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo",
                        errors.email
                          ? "border-terracotta"
                          : "border-light-outline-variant"
                      )}
                    />
                    {errors.email ? (
                      <p
                        id="contact-email-error"
                        className="type-label-sm text-terracotta"
                      >
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-company"
                      className="block type-label-lg text-light-on-surface"
                    >
                      Business / Company
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={values.company}
                      onChange={(e) =>
                        setValues((prev) => ({
                          ...prev,
                          company: e.target.value,
                        }))
                      }
                      placeholder="Optional"
                      className="w-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant px-4 py-3 type-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-service"
                      className="block type-label-lg text-light-on-surface"
                    >
                      Service required{" "}
                      <span className="text-terracotta">*</span>
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={values.service}
                      onChange={(e) =>
                        setValues((prev) => ({
                          ...prev,
                          service: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant px-4 py-3 type-body-md text-light-on-surface transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo"
                    >
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                      <option value="Multiple / Not sure yet">
                        Multiple / Not sure yet
                      </option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-details"
                    className="block type-label-lg text-light-on-surface"
                  >
                    Project details <span className="text-terracotta">*</span>
                  </label>
                  <textarea
                    id="contact-details"
                    name="details"
                    rows={4}
                    required
                    value={values.details}
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        details: e.target.value,
                      }));
                      if (errors.details) {
                        setErrors((prev) => ({ ...prev, details: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.details)}
                    aria-describedby={
                      errors.details ? "contact-details-error" : undefined
                    }
                    placeholder="Share what you are building, your goals, and any timeline context."
                    className={cn(
                      "w-full rounded-xl bg-light-surface-container-lowest border px-4 py-3 type-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo resize-y",
                      errors.details
                        ? "border-terracotta"
                        : "border-light-outline-variant"
                    )}
                  />
                  {errors.details ? (
                    <p
                      id="contact-details-error"
                      className="type-label-sm text-terracotta"
                    >
                      {errors.details}
                    </p>
                  ) : null}
                </div>

                {submitError ? (
                  <div
                    role="alert"
                    className="rounded-xl bg-terracotta/10 border border-terracotta/40 p-4"
                  >
                    <p className="type-body-md text-terracotta font-medium">
                      {submitError}
                    </p>
                  </div>
                ) : null}

                {submittedSummary ? (
                  <div
                    role="status"
                    className="rounded-xl bg-yellow/40 border border-on-yellow/20 p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 type-label-lg font-semibold text-on-yellow">
                        <StudioIcon name="check" size={16} />
                        <span>Enquiry sent successfully</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setSubmittedSummary(null)}
                        className="type-mono-sm underline text-on-yellow cursor-pointer"
                      >
                        Dismiss
                      </button>
                    </div>
                    <p className="type-body-md text-on-yellow/90">
                      Thank you, <strong>{submittedSummary.name}</strong>. Your
                      enquiry for <strong>{submittedSummary.service}</strong>{" "}
                      has been received. {CONTACT_CONFIG.responseNote}
                    </p>
                  </div>
                ) : null}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                  <span className="type-mono-sm text-light-on-surface-variant">
                    {CONTACT_CONFIG.responseNote}
                  </span>
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                  >
                    <span>
                      {isSubmitting ? "Sending Enquiry..." : "Send Enquiry"}
                    </span>
                    <StudioIcon name="send" size={16} />
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
