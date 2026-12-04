"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { StepIndicator } from "@/components/forms/StepIndicator";
import { StepTransition } from "@/components/forms/StepTransition";
import { StepProject } from "@/components/forms/steps/StepProject";
import { StepFormulation } from "@/components/forms/steps/StepFormulation";
import { StepManufacturing } from "@/components/forms/steps/StepManufacturing";
import { StepServices } from "@/components/forms/steps/StepServices";
import { StepContact } from "@/components/forms/steps/StepContact";
import { StepReview } from "@/components/forms/steps/StepReview";
import { EnquirySuccess } from "@/components/forms/EnquirySuccess";
import { EnquiryError } from "@/components/forms/EnquiryError";
import { Button } from "@/components/ui/Button";
import { privacyPolicy } from "@/content/privacyPolicy";
import { validateEnquiry } from "@/lib/enquiry/validate";
import { emptyEnquiryPayload } from "@/lib/enquiry/types";
import { currentAttribution, noteFormStart } from "@/lib/attribution/browser";
import { noteEnquirySubmitted } from "@/lib/analytics/ga";
import type { EnquiryFieldErrors, EnquiryFieldKey, EnquiryPayload } from "@/lib/enquiry/types";

const stepLabels = [
  "Beverage / Project",
  "Formulation",
  "Manufacturing",
  "Services",
  "Contact",
  "Review",
];

const stepFieldKeys: EnquiryFieldKey[][] = [
  ["project.category", "project.stage", "project.description"],
  ["formulation.status"],
  ["manufacturing.canSize", "manufacturing.expectedVolume", "manufacturing.launchTimeline"],
  [],
  ["contact.name", "contact.company", "contact.email", "contact.phone", "contact.additionalInfo"],
  [],
];

/** Steps shown for each enquiry type (indexes into stepLabels). INFINITY skips the manufacturing steps. */
const MANUFACTURING_FLOW = [0, 1, 2, 3, 4, 5];
const INFINITY_FLOW = [0, 4, 5];

type Status = "idle" | "submitting" | "success" | "error";

export function EnquiryForm() {
  // Generated once per form session (including across a failed-then-retried
  // submit) so a retry sends the SAME id — the server's idempotent insert
  // (ON CONFLICT (id) DO NOTHING) then guarantees a retry never creates a
  // second row or sends a second notification email. A fresh page load
  // starts a genuinely new enquiry with a fresh id.
  const [enquiryId] = useState(() => crypto.randomUUID());
  const [payload, setPayload] = useState<EnquiryPayload>(emptyEnquiryPayload);
  const [currentStep, setCurrentStep] = useState(0);
  const [errors, setErrors] = useState<EnquiryFieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");

  const summaryRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const hasMountedRef = useRef(false);

  const isInfinity = payload.enquiryType === "infinity";
  const flow = isInfinity ? INFINITY_FLOW : MANUFACTURING_FLOW;
  const labelOf = (step: number) =>
    step === 0 && isInfinity ? "Your enquiry" : (stepLabels[step] ?? "");

  // /start-your-project?enquiry=infinity (the INFINITY page link) pre-selects INFINITY. This is not
  // a form start: nothing has been typed yet.
  useEffect(() => {
    try {
      if (new URLSearchParams(window.location.search).get("enquiry") === "infinity") {
        setPayload((p) => ({ ...p, enquiryType: "infinity" }));
      }
    } catch {
      // A malformed URL simply keeps the default type.
    }
  }, []);

  const currentStepErrorKeys = (stepFieldKeys[currentStep] ?? []).filter((k) => errors[k]);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    if (currentStepErrorKeys.length > 0) {
      summaryRef.current?.focus();
    } else {
      headingRef.current?.focus();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStep, errors]);

  // form_start: recorded once, on the first change to any field — only a
  // timestamp, the page path and a random session id; never a field value.
  // noteFormStart() is itself idempotent per tab session; the ref just
  // avoids touching storage on every keystroke.
  const formStartedRef = useRef(false);
  function markFormStarted() {
    if (formStartedRef.current) return;
    formStartedRef.current = true;
    try {
      noteFormStart();
    } catch {
      // Never let attribution interfere with filling in the form.
    }
  }

  function updateEnquiryType(enquiryType: EnquiryPayload["enquiryType"]) {
    markFormStarted();
    setPayload((p) => ({ ...p, enquiryType }));
    // Errors from the other type's questions no longer apply.
    setErrors({});
  }
  function updateProject(patch: Partial<EnquiryPayload["project"]>) {
    markFormStarted();
    setPayload((p) => ({ ...p, project: { ...p.project, ...patch } }));
  }
  function updateFormulation(patch: Partial<EnquiryPayload["formulation"]>) {
    markFormStarted();
    setPayload((p) => ({ ...p, formulation: { ...p.formulation, ...patch } }));
  }
  function updateManufacturing(patch: Partial<EnquiryPayload["manufacturing"]>) {
    markFormStarted();
    setPayload((p) => ({ ...p, manufacturing: { ...p.manufacturing, ...patch } }));
  }
  function updateServices(values: string[]) {
    markFormStarted();
    setPayload((p) => ({ ...p, services: values }));
  }
  function updateContact(patch: Partial<EnquiryPayload["contact"]>) {
    markFormStarted();
    setPayload((p) => ({ ...p, contact: { ...p.contact, ...patch } }));
  }

  function handleContinue() {
    const allErrors = validateEnquiry(payload);
    const keysForStep = stepFieldKeys[currentStep] ?? [];
    const relevantErrors: EnquiryFieldErrors = {};
    keysForStep.forEach((key) => {
      if (allErrors[key]) relevantErrors[key] = allErrors[key];
    });

    if (Object.keys(relevantErrors).length > 0) {
      setErrors((prev) => ({ ...prev, ...relevantErrors }));
      return;
    }

    setErrors((prev) => {
      const next = { ...prev };
      keysForStep.forEach((key) => delete next[key]);
      return next;
    });
    setCurrentStep((s) => flow[flow.indexOf(s) + 1] ?? stepLabels.length - 1);
  }

  function handleBack() {
    setCurrentStep((s) => flow[flow.indexOf(s) - 1] ?? 0);
  }

  function handleEditStep(stepIndex: number) {
    setCurrentStep(stepIndex);
  }

  async function handleSubmit() {
    const allErrors = validateEnquiry(payload);
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      const firstStepWithError = stepFieldKeys.findIndex((keys) =>
        keys.some((k) => allErrors[k]),
      );
      setCurrentStep(firstStepWithError === -1 ? 0 : firstStepWithError);
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Attribution travels only with the enquiry, to our own API (no third party).
        body: JSON.stringify({ ...payload, id: enquiryId, attribution: currentAttribution() }),
      });
      const data = await res.json().catch(() => null);

      if (res.ok && data?.ok) {
        setReferenceId(data.id);
        noteEnquirySubmitted(); // analytics event only (no payload); see lib/analytics/ga.ts
        setStatus("success");
        return;
      }

      if (data?.errors) {
        setErrors(data.errors as EnquiryFieldErrors);
        const firstStepWithError = stepFieldKeys.findIndex((keys) =>
          keys.some((k) => data.errors[k]),
        );
        if (firstStepWithError !== -1) setCurrentStep(firstStepWithError);
        setErrorMessage(
          data.errors.form || "Some details need attention — please review and try again.",
        );
      } else {
        setErrorMessage("Something went wrong on our end. Please try again.");
      }
      setStatus("error");
    } catch {
      setErrorMessage("We couldn't reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  function handleRetry() {
    setStatus("idle");
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (currentStep === stepLabels.length - 1) {
      void handleSubmit();
    } else {
      handleContinue();
    }
  }

  if (status === "success") {
    return <EnquirySuccess referenceId={referenceId} />;
  }

  if (status === "error") {
    return <EnquiryError message={errorMessage} onRetry={handleRetry} />;
  }

  const isReview = currentStep === stepLabels.length - 1;
  const isSubmitting = status === "submitting";

  const renderStep = (step: number) => (
    <>
      {step === 0 && (
        <StepProject
          enquiryType={payload.enquiryType}
          onEnquiryTypeChange={updateEnquiryType}
          value={payload.project}
          onChange={updateProject}
          errors={errors}
        />
      )}
      {step === 1 && (
        <StepFormulation value={payload.formulation} onChange={updateFormulation} errors={errors} />
      )}
      {step === 2 && (
        <StepManufacturing
          value={payload.manufacturing}
          onChange={updateManufacturing}
          errors={errors}
        />
      )}
      {step === 3 && <StepServices value={payload.services} onChange={updateServices} />}
      {step === 4 && <StepContact value={payload.contact} onChange={updateContact} errors={errors} />}
      {step === stepLabels.length - 1 && (
        <StepReview payload={payload} onEditStep={handleEditStep} />
      )}
    </>
  );

  return (
    <form onSubmit={handleFormSubmit} noValidate aria-label="Beverage project enquiry">
      <StepIndicator
        steps={flow.map(labelOf)}
        currentIndex={Math.max(flow.indexOf(currentStep), 0)}
      />

      <div className="mt-10">
        {currentStepErrorKeys.length > 0 ? (
          <div
            ref={summaryRef}
            tabIndex={-1}
            role="alert"
            className="mb-8 rounded border border-error bg-error/5 p-4 focus:outline-none"
          >
            <p className="font-medium text-error">Please fix the following before continuing:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-error">
              {currentStepErrorKeys.map((key) => (
                <li key={key}>{errors[key]}</li>
              ))}
            </ul>
          </div>
        ) : null}

        <h2
          ref={headingRef}
          tabIndex={-1}
          className="font-display text-2xl font-medium text-ink-950 focus:outline-none sm:text-3xl"
        >
          {labelOf(currentStep)}
        </h2>

        <div className="mt-8">
          {/* Step change animation: app/globals.css .step-exit / .step-enter. */}
          <StepTransition step={currentStep} render={renderStep} />
        </div>

        {isReview ? (
          <p className="mt-8 text-sm leading-relaxed text-steel-600">
            We use these details to reply to your enquiry. See our{" "}
            {/* New tab: leaving this page would lose the answers. */}
            <a
              href={privacyPolicy.path}
              target="_blank"
              rel="noopener"
              className="font-medium text-accent-600 underline underline-offset-4 hover:text-accent-500"
            >
              privacy policy<span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </p>
        ) : null}

        <div
          aria-live="polite"
          className="mt-10 flex flex-col-reverse gap-3 border-t border-steel-300/60 pt-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            {currentStep > 0 ? (
              <Button type="button" variant="ghost" onClick={handleBack} disabled={isSubmitting}>
                Back
              </Button>
            ) : null}
          </div>

          {isReview ? (
            <Button type="submit" size="lg" disabled={isSubmitting}>
              {isSubmitting ? "Submitting…" : "Submit Project"}
            </Button>
          ) : (
            <Button type="submit" size="lg">
              Continue
            </Button>
          )}
        </div>
      </div>
    </form>
  );
}
