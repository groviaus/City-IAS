"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Loader2,
  MapPin,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

/**
 * Frontend-only Google Sheets integration:
 * Set NEXT_PUBLIC_SCHOLARSHIP_SHEET_URL in `.env` (or paste your Google Apps Script
 * Web App URL below). On submit, a POST FormData payload is sent with keys:
 * email, name, mobile, testMode, testCentre, submittedAt, programme.
 */
const GOOGLE_SHEET_WEB_APP_URL =
  process.env.NEXT_PUBLIC_SCHOLARSHIP_SHEET_URL || "";

const TEST_CENTRES = [
  {
    value: "Delhi",
    label: "Delhi",
    detail: "Lukmaan IAS Centre, Delhi",
  },
  {
    value: "Aligarh",
    label: "Aligarh",
    detail: "City IAS Academy, E-11 Ekta Nagar",
  },
  {
    value: "Lucknow",
    label: "Lucknow",
    detail: "Lucknow Test Centre",
  },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MOBILE_PATTERN = /^[6-9]\d{9}$/;

function validateFields(values) {
  const errors = {};

  const email = values.email.trim();
  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Enter an email address in the format you@example.com.";
  }

  const name = values.name.trim();
  if (!name) {
    errors.name = "Please enter your full name.";
  } else if (name.length < 2) {
    errors.name = "Name must be at least 2 characters long.";
  }

  const mobile = values.mobile.replace(/\D/g, "");
  if (!mobile) {
    errors.mobile = "Please enter your 10-digit mobile number.";
  } else if (!MOBILE_PATTERN.test(mobile)) {
    errors.mobile = "Enter a valid 10-digit Indian mobile number (starts with 6–9).";
  }

  if (!values.testMode) {
    errors.testMode = "Please select a test mode.";
  }

  if (!values.testCentre) {
    errors.testCentre = "Please choose a test centre (Delhi, Aligarh, or Lucknow).";
  }

  return errors;
}

export default function ScholarshipForm({
  selectedCentre = "",
  onCentreChange,
  formHeadingId = "scholarship-form-heading",
  emailInputRef: externalEmailRef,
}) {
  const uid = useId();
  const internalEmailRef = useRef(null);
  const emailRef = externalEmailRef || internalEmailRef;
  const nameRef = useRef(null);
  const mobileRef = useRef(null);
  const modeRef = useRef(null);
  const centreRef = useRef(null);
  const confirmationRef = useRef(null);

  const [values, setValues] = useState({
    email: "",
    name: "",
    mobile: "",
    testMode: "Offline",
    testCentre: selectedCentre || "",
  });

  const [dirty, setDirty] = useState({});
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [liveAnnouncement, setLiveAnnouncement] = useState("");
  const [submittedRecord, setSubmittedRecord] = useState(null);

  // Sync external centre selection (e.g., from Test Centres section buttons)
  useEffect(() => {
    if (selectedCentre && selectedCentre !== values.testCentre) {
      setValues((prev) => ({ ...prev, testCentre: selectedCentre }));
      setTouched((prev) => ({ ...prev, testCentre: true }));
    }
  }, [selectedCentre, values.testCentre]);

  // Restore saved registration confirmation on reload if available
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const saved = sessionStorage.getItem("scholarshipTestSubmission");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.email && parsed.testCentre) {
          setSubmittedRecord(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const allErrors = validateFields(values);

  const visibleError = (field) => {
    if (submitAttempted || touched[field]) {
      return allErrors[field] || "";
    }
    return "";
  };

  const announce = (message) => {
    setLiveAnnouncement("");
    window.setTimeout(() => {
      setLiveAnnouncement(message);
    }, 120);
  };

  const handleFieldChange = (field, nextVal) => {
    const cleanVal =
      field === "mobile" ? nextVal.replace(/\D/g, "").slice(0, 10) : nextVal;

    const updated = { ...values, [field]: cleanVal };
    setValues(updated);
    setDirty((prev) => ({ ...prev, [field]: true }));
    setSubmitError("");

    if (field === "testCentre" && onCentreChange) {
      onCentreChange(cleanVal);
    }

    // Clear live announcement once user resolves an invalid field
    const updatedErrors = validateFields(updated);
    if (!updatedErrors[field] && touched[field]) {
      setLiveAnnouncement("");
    }
  };

  const handleFieldBlur = (field) => {
    if (!dirty[field] && !submitAttempted) return;
    setTouched((prev) => ({ ...prev, [field]: true }));

    const fieldError = allErrors[field];
    if (fieldError) {
      announce(fieldError);
    }
  };

  const focusFirstInvalid = (errors) => {
    const order = [
      { key: "email", ref: emailRef },
      { key: "name", ref: nameRef },
      { key: "mobile", ref: mobileRef },
      { key: "testMode", ref: modeRef },
      { key: "testCentre", ref: centreRef },
    ];
    for (const item of order) {
      if (errors[item.key] && item.ref.current) {
        item.ref.current.focus();
        return;
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitAttempted(true);
    setSubmitError("");

    const errors = validateFields(values);
    if (Object.keys(errors).length > 0) {
      const firstMsg = Object.values(errors)[0];
      announce(`Please fix the highlighted fields: ${firstMsg}`);
      focusFirstInvalid(errors);
      return;
    }

    setIsSubmitting(true);

    const payload = {
      email: values.email.trim(),
      name: values.name.trim(),
      mobile: values.mobile.replace(/\D/g, ""),
      testMode: values.testMode,
      testCentre: values.testCentre,
      programme: "Lukmaan IAS x City IAS Academy — RCA Programme 2028-29",
      testDate: "10 January 2027 (Sunday)",
      submittedAt: new Date().toISOString(),
    };

    try {
      if (GOOGLE_SHEET_WEB_APP_URL) {
        const formBody = new FormData();
        Object.entries(payload).forEach(([key, val]) => {
          formBody.append(key, val);
        });

        await fetch(GOOGLE_SHEET_WEB_APP_URL, {
          method: "POST",
          mode: "no-cors",
          body: formBody,
        });
      }

      if (typeof window !== "undefined") {
        sessionStorage.setItem(
          "scholarshipTestSubmission",
          JSON.stringify(payload)
        );
      }

      setSubmittedRecord(payload);
      announce(
        `Registration confirmed for ${payload.name} at the ${payload.testCentre} centre.`
      );
      window.setTimeout(() => {
        confirmationRef.current?.focus();
      }, 60);
    } catch {
      setSubmitError(
        "Unable to submit right now. Please check your connection and try again."
      );
      announce("Submission failed. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("scholarshipTestSubmission");
    }
    setSubmittedRecord(null);
    setValues({
      email: "",
      name: "",
      mobile: "",
      testMode: "Offline",
      testCentre: selectedCentre || "",
    });
    setDirty({});
    setTouched({});
    setSubmitAttempted(false);
    setSubmitError("");
    setLiveAnnouncement("");
    window.setTimeout(() => {
      emailRef.current?.focus();
    }, 50);
  };

  if (submittedRecord) {
    return (
      <div
        ref={confirmationRef}
        tabIndex={-1}
        aria-labelledby={`${uid}-confirm-title`}
        className="sch-card-surface rounded-2xl border-2 border-[#137333]/30 bg-white p-6 sm:p-7 shadow-xl outline-none"
      >
        <div role="status" className="space-y-5">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e6f4ea] text-[#137333]">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#137333]">
                Seat Reserved
              </p>
              <h2
                id={`${uid}-confirm-title`}
                className="mt-0.5 text-xl font-extrabold text-[#0f1f38]"
              >
                Scholarship Test Pass Recorded
              </h2>
            </div>
          </div>

          <p className="text-sm text-[#42526b]">
            Thank you, <strong className="text-[#0f1f38]">{submittedRecord.name}</strong>.
            Your registration details for the{" "}
            <strong className="text-[#0f1f38]">
              Lukmaan IAS × City IAS Academy
            </strong>{" "}
            Scholarship Test have been saved.
          </p>

          <dl className="divide-y divide-[#ece5d7] rounded-xl border border-[#dfd5c2] bg-[#fbf8f1] px-4 py-2 text-sm">
            <div className="flex items-center justify-between gap-3 py-2.5">
              <dt className="text-[#42526b]">Test Date</dt>
              <dd className="flex items-center gap-1.5 font-bold text-[#0f1f38]">
                <Calendar className="h-4 w-4 text-[#8f4700]" aria-hidden="true" />
                10 January 2027 (Sunday)
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-2.5">
              <dt className="text-[#42526b]">Test Mode</dt>
              <dd className="font-semibold text-[#0f1f38]">
                {submittedRecord.testMode}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-2.5">
              <dt className="text-[#42526b]">Test Centre</dt>
              <dd className="flex items-center gap-1.5 font-bold text-[#0f1f38]">
                <MapPin className="h-4 w-4 text-[#8f4700]" aria-hidden="true" />
                {submittedRecord.testCentre}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-2.5">
              <dt className="text-[#42526b]">Email</dt>
              <dd className="font-medium text-[#0f1f38] break-all">
                {submittedRecord.email}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-2.5">
              <dt className="text-[#42526b]">Mobile No.</dt>
              <dd className="font-mono font-semibold text-[#0f1f38]">
                {submittedRecord.mobile}
              </dd>
            </div>
          </dl>

          <div className="rounded-xl bg-[#eef3fa] px-4 py-3 text-xs text-[#162b4d]">
            Admissions open <strong>13 Jan 2027</strong> · GS Foundation batch
            begins <strong>18 Jan 2027</strong> at{" "}
            <strong>E-11 Ekta Nagar, Aligarh</strong>.
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border-2 border-[#0f1f38] bg-white px-4 py-3 text-sm font-bold text-[#0f1f38] transition-colors hover:bg-[#f3ecdd]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Register Another Candidate
          </button>
        </div>
      </div>
    );
  }

  const emailError = visibleError("email");
  const nameError = visibleError("name");
  const mobileError = visibleError("mobile");
  const modeError = visibleError("testMode");
  const centreError = visibleError("testCentre");

  return (
    <div className="sch-card-surface overflow-hidden rounded-2xl border border-[#dfd5c2] bg-white shadow-2xl">
      {/* Accent Header Strip */}
      <div className="bg-[#0f1f38] px-6 py-4 text-white">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e58d24] px-3 py-0.5 text-xs font-extrabold uppercase tracking-wide text-[#0f1f38]">
            Free Test Entry
          </span>
          <span className="text-xs font-medium text-[#f5d3a3]">
            Top 30 Win 100% Free Seat
          </span>
        </div>
        <h2
          id={formHeadingId}
          className="mt-2.5 text-xl font-extrabold tracking-tight sm:text-2xl"
        >
          Register for Scholarship Test
        </h2>
        <p className="mt-1 text-xs text-slate-200 sm:text-sm">
          Test Date: <strong className="text-white">Sunday, 10 January 2027</strong>
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        aria-labelledby={formHeadingId}
        className="space-y-5 p-6 sm:p-7"
      >
        {/* Centralized polite live region for screen-reader error & status updates */}
        <div
          aria-live="polite"
          aria-atomic="true"
          className="sch-visually-hidden"
        >
          {liveAnnouncement}
        </div>

        {submitError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-[#c5221f]/40 bg-[#fdecec] p-3.5 text-sm text-[#8c1614]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{submitError}</span>
          </div>
        )}

        {/* Field 1: Email */}
        <div className="space-y-1.5">
          <label
            htmlFor={`${uid}-email`}
            className="block text-sm font-bold text-[#0f1f38]"
          >
            Email <span className="text-[#c5221f]" aria-hidden="true">*</span>
          </label>
          <p id={`${uid}-email-hint`} className="text-xs text-[#42526b]">
            Format: you@example.com
          </p>
          <input
            ref={emailRef}
            id={`${uid}-email`}
            name="email"
            type="email"
            required
            pattern="[^@\s]+@[^@\s]+\.[^@\s]{2,}"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            placeholder="Your email address"
            value={values.email}
            onChange={(e) => handleFieldChange("email", e.target.value)}
            onBlur={() => handleFieldBlur("email")}
            aria-invalid={emailError ? "true" : "false"}
            aria-describedby={
              emailError
                ? `${uid}-email-hint ${uid}-email-error`
                : `${uid}-email-hint`
            }
            className={`sch-input ${
              emailError
                ? "user-invalid-fallback"
                : touched.email && !allErrors.email
                  ? "user-valid-fallback"
                  : ""
            }`}
          />
          {emailError && (
            <p
              id={`${uid}-email-error`}
              className="flex items-start gap-1.5 text-xs font-semibold text-[#c5221f]"
            >
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{emailError}</span>
            </p>
          )}
        </div>

        {/* Field 2: Name */}
        <div className="space-y-1.5">
          <label
            htmlFor={`${uid}-name`}
            className="block text-sm font-bold text-[#0f1f38]"
          >
            Name <span className="text-[#c5221f]" aria-hidden="true">*</span>
          </label>
          <p id={`${uid}-name-hint`} className="text-xs text-[#42526b]">
            Enter your full name as per official records
          </p>
          <input
            ref={nameRef}
            id={`${uid}-name`}
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
            enterKeyHint="next"
            placeholder="Your full name"
            value={values.name}
            onChange={(e) => handleFieldChange("name", e.target.value)}
            onBlur={() => handleFieldBlur("name")}
            aria-invalid={nameError ? "true" : "false"}
            aria-describedby={
              nameError
                ? `${uid}-name-hint ${uid}-name-error`
                : `${uid}-name-hint`
            }
            className={`sch-input ${
              nameError
                ? "user-invalid-fallback"
                : touched.name && !allErrors.name
                  ? "user-valid-fallback"
                  : ""
            }`}
          />
          {nameError && (
            <p
              id={`${uid}-name-error`}
              className="flex items-start gap-1.5 text-xs font-semibold text-[#c5221f]"
            >
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{nameError}</span>
            </p>
          )}
        </div>

        {/* Field 3: Mobile No. */}
        <div className="space-y-1.5">
          <label
            htmlFor={`${uid}-mobile`}
            className="block text-sm font-bold text-[#0f1f38]"
          >
            Mobile No. <span className="text-[#c5221f]" aria-hidden="true">*</span>
          </label>
          <p id={`${uid}-mobile-hint`} className="text-xs text-[#42526b]">
            10-digit mobile number (e.g., 9876543210)
          </p>
          <input
            ref={mobileRef}
            id={`${uid}-mobile`}
            name="mobile"
            type="tel"
            inputMode="numeric"
            required
            pattern="[6-9][0-9]{9}"
            minLength={10}
            maxLength={10}
            autoComplete="tel-national"
            enterKeyHint="next"
            placeholder="10-digit mobile number"
            value={values.mobile}
            onChange={(e) => handleFieldChange("mobile", e.target.value)}
            onBlur={() => handleFieldBlur("mobile")}
            aria-invalid={mobileError ? "true" : "false"}
            aria-describedby={
              mobileError
                ? `${uid}-mobile-hint ${uid}-mobile-error`
                : `${uid}-mobile-hint`
            }
            className={`sch-input ${
              mobileError
                ? "user-invalid-fallback"
                : touched.mobile && !allErrors.mobile
                  ? "user-valid-fallback"
                  : ""
            }`}
          />
          {mobileError && (
            <p
              id={`${uid}-mobile-error`}
              className="flex items-start gap-1.5 text-xs font-semibold text-[#c5221f]"
            >
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{mobileError}</span>
            </p>
          )}
        </div>

        {/* Field 4: Test Mode */}
        <fieldset className="space-y-2">
          <legend className="text-sm font-bold text-[#0f1f38]">
            Test Mode <span className="text-[#c5221f]" aria-hidden="true">*</span>
          </legend>
          <label className="sch-radio-card">
            <input
              ref={modeRef}
              type="radio"
              name="testMode"
              value="Offline"
              required
              checked={values.testMode === "Offline"}
              onChange={(e) => handleFieldChange("testMode", e.target.value)}
              className="sch-radio-input"
            />
            <span className="sch-radio-label-text flex flex-1 items-center justify-between gap-2 text-sm font-semibold text-[#0f1f38]">
              <span>Offline</span>
              <span className="rounded-md bg-[#f3ecdd] px-2 py-0.5 text-xs font-medium text-[#42526b]">
                In-person OMR at centre
              </span>
            </span>
          </label>
          {modeError && (
            <p className="flex items-start gap-1.5 text-xs font-semibold text-[#c5221f]">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{modeError}</span>
            </p>
          )}
        </fieldset>

        {/* Field 5: Test Centre */}
        <fieldset
          className="space-y-2"
          aria-describedby={centreError ? `${uid}-centre-error` : undefined}
        >
          <legend className="text-sm font-bold text-[#0f1f38]">
            Test Centre <span className="text-[#c5221f]" aria-hidden="true">*</span>
          </legend>
          <div className="grid grid-cols-1 gap-2.5">
            {TEST_CENTRES.map((centre, index) => (
              <label key={centre.value} className="sch-radio-card">
                <input
                  ref={index === 0 ? centreRef : undefined}
                  type="radio"
                  name="testCentre"
                  value={centre.value}
                  required
                  checked={values.testCentre === centre.value}
                  onChange={(e) =>
                    handleFieldChange("testCentre", e.target.value)
                  }
                  className="sch-radio-input"
                />
                <span className="sch-radio-label-text flex flex-1 items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#0f1f38]">
                    {centre.label}
                  </span>
                  <span className="text-xs text-[#42526b]">{centre.detail}</span>
                </span>
              </label>
            ))}
          </div>
          {centreError && (
            <p
              id={`${uid}-centre-error`}
              className="flex items-start gap-1.5 text-xs font-semibold text-[#c5221f]"
            >
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{centreError}</span>
            </p>
          )}
        </fieldset>

        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting ? "true" : undefined}
          className="sch-cta-lift inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#e58d24] px-6 py-3.5 text-base font-extrabold text-[#0f1f38] shadow-md hover:bg-[#d17a14] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              <span>Reserving Your Test Seat...</span>
            </>
          ) : (
            <span>Reserve My Free Scholarship Seat →</span>
          )}
        </button>

        <div className="flex items-center justify-center gap-2 text-center text-xs text-[#42526b]">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#137333]" aria-hidden="true" />
          <span>No test fee · Instant seat confirmation for 10 Jan 2027</span>
        </div>
      </form>
    </div>
  );
}
