"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  CalendarPlus,
  CheckCircle2,
  Loader2,
  MapPin,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

/**
 * Registrations are submitted to `/api/scholarship-register`, which keeps
 * `SCHOLARSHIP_SHEET_URL` private on the server.
 */

const TEST_CENTRES = [
  {
    value: "Aligarh",
    label: "Aligarh",
    detail: "City IAS Academy, E-11 Ekta Nagar",
    badge: "Main Campus",
  },
  {
    value: "Delhi",
    label: "Delhi",
    detail: "Lukmaan IAS Test Centre, Delhi",
    badge: "Delhi NCR",
  },
  {
    value: "Lucknow",
    label: "Lucknow",
    detail: "Lucknow Offline Exam Centre",
    badge: "UP Centre",
  },
];

const MEDIUM_OPTIONS = ["English", "Hindi"];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MOBILE_PATTERN = /^[6-9]\d{9}$/;

function validateStep1(values) {
  const errors = {};
  if (!values.testCentre) {
    errors.testCentre = "Please select your preferred test centre.";
  }
  if (!values.medium) {
    errors.medium = "Please select your preferred medium of instruction.";
  }
  return errors;
}

function validateStep2(values) {
  const errors = {};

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
    errors.mobile =
      "Enter a valid 10-digit Indian mobile number (starts with 6–9).";
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Enter an email address in the format you@example.com.";
  }

  return errors;
}

function downloadTestCalendarEvent(record) {
  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//City IAS Academy x Lukmaan IAS//Scholarship Test//EN",
    "BEGIN:VEVENT",
    `UID:${record.referenceId}@cityiasacademy.com`,
    "DTSTART;VALUE=DATE:20270110",
    "DTEND;VALUE=DATE:20270111",
    "SUMMARY:Lukmaan IAS x City IAS Scholarship Test (RCA 2028-29)",
    `LOCATION:${record.testCentre} Offline Test Centre`,
    `DESCRIPTION:Reference ID: ${record.referenceId}\\nCandidate: ${record.name}\\nMode: ${record.testMode}\\nAdmissions Open: 20 Jan 2027 | Batch Begins: 23 Jan 2027 at E-11 Ekta Nagar, Aligarh.`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "scholarship-test-10-jan-2027.ics";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export default function ScholarshipForm({
  selectedCentre = "",
  centreTriggerCount = 0,
  onCentreChange,
  formHeadingId = "scholarship-form-heading",
  primaryInputRef: externalPrimaryRef,
}) {
  const uid = useId();
  const internalNameRef = useRef(null);
  const nameRef = externalPrimaryRef || internalNameRef;
  const mobileRef = useRef(null);
  const emailRef = useRef(null);
  const centreRef = useRef(null);
  const mediumRef = useRef(null);
  const step2HeadingRef = useRef(null);
  const confirmationRef = useRef(null);

  const [step, setStep] = useState(1);
  const [values, setValues] = useState({
    email: "",
    name: "",
    mobile: "",
    testMode: "Offline",
    testCentre: selectedCentre || "",
    medium: "",
  });

  const [dirty, setDirty] = useState({});
  const [touched, setTouched] = useState({});
  const [step1Attempted, setStep1Attempted] = useState(false);
  const [step2Attempted, setStep2Attempted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [liveAnnouncement, setLiveAnnouncement] = useState("");
  const [submittedRecord, setSubmittedRecord] = useState(null);

  // Sync external centre clicks; only jump to Step 2 if medium is already chosen
  useEffect(() => {
    if (!selectedCentre) return;
    setValues((prev) => ({ ...prev, testCentre: selectedCentre }));
    setTouched((prev) => ({ ...prev, testCentre: true }));

    if (centreTriggerCount > 0 && !submittedRecord) {
      if (values.medium) {
        setStep(2);
        window.setTimeout(() => {
          if (nameRef.current && !nameRef.current.value) {
            nameRef.current.focus({ preventScroll: true });
          } else {
            step2HeadingRef.current?.focus({ preventScroll: true });
          }
        }, 360);
      } else {
        setStep(1);
        window.setTimeout(() => {
          mediumRef.current?.focus({ preventScroll: true });
        }, 360);
      }
    }
  }, [selectedCentre, centreTriggerCount, submittedRecord, values.medium, nameRef]);

  // Restore saved registration confirmation on reload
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

  const step1Errors = validateStep1(values);
  const step2Errors = validateStep2(values);
  const allErrors = { ...step1Errors, ...step2Errors };

  const visibleError = (field) => {
    const isStep1Field = field === "testCentre" || field === "medium";
    const attempted = isStep1Field ? step1Attempted : step2Attempted;
    if (attempted || touched[field]) {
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

    const updatedErrors = {
      ...validateStep1(updated),
      ...validateStep2(updated),
    };
    if (!updatedErrors[field] && touched[field]) {
      setLiveAnnouncement("");
    }
  };

  const handleFieldBlur = (field) => {
    if (!dirty[field] && !step2Attempted) return;
    setTouched((prev) => ({ ...prev, [field]: true }));

    const fieldError = allErrors[field];
    if (fieldError) {
      announce(fieldError);
    }
  };

  const handleContinueToStep2 = () => {
    setStep1Attempted(true);
    const errors = validateStep1(values);
    if (Object.keys(errors).length > 0) {
      const firstMsg = Object.values(errors)[0];
      announce(firstMsg);
      if (errors.testCentre) {
        centreRef.current?.focus();
      } else if (errors.medium) {
        mediumRef.current?.focus();
      }
      return;
    }

    setStep(2);
    announce(
      `Step 2 of 2: Enter your name, mobile number, and email for ${values.testCentre} centre.`
    );
    window.setTimeout(() => {
      if (nameRef.current && !nameRef.current.value) {
        nameRef.current.focus();
      } else {
        step2HeadingRef.current?.focus();
      }
    }, 40);
  };

  const handleBackToStep1 = () => {
    setStep(1);
    setSubmitError("");
    announce("Returned to Step 1 of 2: Choose Test Centre.");
    window.setTimeout(() => {
      centreRef.current?.focus();
    }, 40);
  };

  const focusFirstInvalidStep2 = (errors) => {
    const order = [
      { key: "name", ref: nameRef },
      { key: "mobile", ref: mobileRef },
      { key: "email", ref: emailRef },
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
    if (step === 1) {
      handleContinueToStep2();
      return;
    }

    setStep2Attempted(true);
    setSubmitError("");

    const s1Errors = validateStep1(values);
    if (Object.keys(s1Errors).length > 0) {
      setStep(1);
      setStep1Attempted(true);
      announce(Object.values(s1Errors)[0]);
      return;
    }

    const s2Errors = validateStep2(values);
    if (Object.keys(s2Errors).length > 0) {
      const firstMsg = Object.values(s2Errors)[0];
      announce(`Please fix the highlighted fields: ${firstMsg}`);
      focusFirstInvalidStep2(s2Errors);
      return;
    }

    setIsSubmitting(true);

    const codePrefix = values.testCentre.slice(0, 3).toUpperCase();
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const payload = {
      referenceId: `RCA27-${codePrefix}-${randomSuffix}`,
      email: values.email.trim(),
      name: values.name.trim(),
      mobile: values.mobile.replace(/\D/g, ""),
      testMode: values.testMode,
      testCentre: values.testCentre,
      medium: values.medium,
      programme: "Lukmaan IAS x City IAS Academy — RCA Programme 2028-29",
      testDate: "17 January 2027 (Sunday)",
      submittedAt: new Date().toISOString(),
    };

    try {
      const res = await fetch("/api/scholarship-register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Submission failed");
      }

      if (typeof window !== "undefined") {
        sessionStorage.setItem(
          "scholarshipTestSubmission",
          JSON.stringify(payload)
        );
      }

      setSubmittedRecord(payload);
      announce(
        `Registration confirmed for ${payload.name} at the ${payload.testCentre} centre. Reference ID ${payload.referenceId}.`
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
    setStep(1);
    setValues({
      email: "",
      name: "",
      mobile: "",
      testMode: "Offline",
      testCentre: selectedCentre || "",
      medium: "",
    });
    setDirty({});
    setTouched({});
    setStep1Attempted(false);
    setStep2Attempted(false);
    setSubmitError("");
    setLiveAnnouncement("");
    window.setTimeout(() => {
      centreRef.current?.focus();
    }, 50);
  };

  if (submittedRecord) {
    return (
      <div
        ref={confirmationRef}
        tabIndex={-1}
        aria-labelledby={`${uid}-confirm-title`}
        className="sch-card-surface rounded-2xl border border-[#137333]/35 bg-white p-5 sm:p-7 shadow-[0_24px_60px_-15px_rgba(7,17,34,0.45)] outline-none"
      >
        <div role="status" className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e6f4ea] text-[#137333]">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#137333]">
                Seat Confirmed · ₹0 Test Fee
              </p>
              <h2
                id={`${uid}-confirm-title`}
                className="mt-0.5 text-xl font-extrabold text-[#0c1b33]"
              >
                Scholarship Test Pass Recorded
              </h2>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-xl bg-[#0c1b33] px-4 py-3 text-white">
            <span className="text-xs font-medium text-slate-300">
              Provisional Ref. ID
            </span>
            <span className="font-mono text-sm font-extrabold tracking-wide text-[#f7b863]">
              {submittedRecord.referenceId || "RCA27-PASS"}
            </span>
          </div>

          <dl className="divide-y divide-[#ebe4d5] rounded-xl border border-[#e3dac7] bg-[#faf7f0] px-4 py-1 text-sm">
            <div className="flex items-center justify-between gap-3 py-2.5">
              <dt className="text-[#46556c]">Candidate</dt>
              <dd className="font-bold text-[#0c1b33]">
                {submittedRecord.name}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-2.5">
              <dt className="text-[#46556c]">Test Date</dt>
              <dd className="flex items-center gap-1.5 font-bold text-[#0c1b33]">
                <Calendar
                  className="h-4 w-4 text-[#8f4700]"
                  aria-hidden="true"
                />
                17 Jan 2027 (Sun)
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-2.5">
              <dt className="text-[#46556c]">Mode &amp; Centre</dt>
              <dd className="flex items-center gap-1.5 font-bold text-[#0c1b33]">
                <MapPin className="h-4 w-4 text-[#8f4700]" aria-hidden="true" />
                {submittedRecord.testMode} · {submittedRecord.testCentre}
              </dd>
            </div>
            {submittedRecord.medium && (
              <div className="flex items-center justify-between gap-3 py-2.5">
                <dt className="text-[#46556c]">Medium</dt>
                <dd className="font-bold text-[#0c1b33]">
                  {submittedRecord.medium}
                </dd>
              </div>
            )}
            <div className="flex items-center justify-between gap-3 py-2.5">
              <dt className="text-[#46556c]">Mobile No.</dt>
              <dd className="font-mono font-semibold text-[#0c1b33]">
                {submittedRecord.mobile}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-2.5">
              <dt className="text-[#46556c]">Email</dt>
              <dd className="font-medium text-[#0c1b33] break-all">
                {submittedRecord.email}
              </dd>
            </div>
          </dl>

          <div className="rounded-xl bg-[#eef3fa] px-4 py-3 text-xs leading-relaxed text-[#14294a]">
            <strong>Next Steps:</strong> Save your Reference ID. Admissions
            open <strong>20 Jan 2027</strong> &amp; GS Foundation batch begins{" "}
            <strong>23 Jan 2027</strong> at{" "}
            <strong>E-11 Ekta Nagar, Aligarh</strong>.
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => downloadTestCalendarEvent(submittedRecord)}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#e58d24] px-4 py-3 text-sm font-extrabold text-[#0c1b33] shadow-sm transition-colors hover:bg-[#d17a14]"
            >
              <CalendarPlus className="h-4 w-4" aria-hidden="true" />
              <span>Save Test Date</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border-2 border-[#0c1b33] bg-white px-4 py-3 text-sm font-bold text-[#0c1b33] transition-colors hover:bg-[#f2ebdc]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Register Another</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const emailError = visibleError("email");
  const nameError = visibleError("name");
  const mobileError = visibleError("mobile");
  const centreError = visibleError("testCentre");
  const mediumError = visibleError("medium");

  return (
    <div className="sch-card-surface overflow-hidden rounded-2xl border border-white/15 bg-white shadow-[0_24px_60px_-15px_rgba(7,17,34,0.55)]">
      {/* Clean Warm Card Header with 2px Progress Bar */}
      <div className="border-b border-[#ebe4d5] bg-[#faf7f0] px-5 pt-5 pb-4 sm:px-6">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e58d24]/20 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#8f4700]">
            Free Entry · Offline Test
          </span>
          <span className="font-mono text-xs font-bold text-[#46556c]">
            Step {step} / 2
          </span>
        </div>

        <h2
          id={formHeadingId}
          className="mt-2.5 text-xl font-extrabold tracking-tight text-[#0c1b33] sm:text-2xl"
        >
          Book Your Scholarship Seat
        </h2>
        <p className="mt-0.5 text-xs text-[#46556c] sm:text-sm">
          Sunday, <strong className="text-[#0c1b33]">17 January 2027</strong> ·
          Top 30 study 100% free
        </p>

        {/* Accessible 2-Step Progress Indicator */}
        <nav aria-label="Registration progress" className="mt-3.5">
          <ol className="grid grid-cols-2 gap-2 text-xs">
            <li
              aria-current={step === 1 ? "step" : undefined}
              className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 font-bold transition-colors ${
                step === 1
                  ? "bg-[#0c1b33] text-white"
                  : "bg-[#e6f4ea] text-[#137333]"
              }`}
            >
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-current/15 text-[10px]">
                {step > 1 ? "✓" : "1"}
              </span>
              <span className="truncate">Choose City</span>
            </li>
            <li
              aria-current={step === 2 ? "step" : undefined}
              className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 font-bold transition-colors ${
                step === 2
                  ? "bg-[#0c1b33] text-white"
                  : "bg-[#ebe4d5]/70 text-[#46556c]"
              }`}
            >
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-current/15 text-[10px]">
                2
              </span>
              <span className="truncate">Your Details</span>
            </li>
          </ol>
        </nav>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        aria-labelledby={formHeadingId}
        className="space-y-4 p-5 sm:p-6"
      >
        <input type="hidden" name="testMode" value={values.testMode} />

        {/* Centralized polite live region */}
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
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              aria-hidden="true"
            />
            <span>{submitError}</span>
          </div>
        )}

        {/* STEP 1: Zero-typing City selection */}
        {step === 1 && (
          <div className="space-y-4">
            <fieldset
              className="space-y-2.5"
              aria-describedby={centreError ? `${uid}-centre-error` : undefined}
            >
              <legend className="text-sm font-bold text-[#0c1b33]">
                Select Offline Test Centre{" "}
                <span className="text-[#c5221f]" aria-hidden="true">
                  *
                </span>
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
                      <span>
                        <span className="block text-sm font-extrabold text-[#0c1b33]">
                          {centre.label}
                        </span>
                        <span className="block text-xs text-[#46556c]">
                          {centre.detail}
                        </span>
                      </span>
                      <span className="shrink-0 rounded-md bg-[#faf7f0] px-2 py-0.5 text-[11px] font-bold text-[#8f4700] ring-1 ring-[#e3dac7]">
                        {centre.badge}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
              {centreError && (
                <p
                  id={`${uid}-centre-error`}
                  className="flex items-start gap-1.5 text-xs font-semibold text-[#c5221f]"
                >
                  <AlertCircle
                    className="mt-0.5 h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{centreError}</span>
                </p>
              )}
            </fieldset>

            <fieldset
              className="space-y-2"
              aria-describedby={mediumError ? `${uid}-medium-error` : undefined}
            >
              <legend className="text-sm font-bold text-[#0c1b33]">
                Medium of Instruction{" "}
                <span className="text-[#c5221f]" aria-hidden="true">
                  *
                </span>
              </legend>
              <div className="grid grid-cols-2 gap-2.5">
                {MEDIUM_OPTIONS.map((option, index) => (
                  <label key={option} className="sch-radio-card">
                    <input
                      ref={index === 0 ? mediumRef : undefined}
                      type="radio"
                      name="medium"
                      value={option}
                      required
                      checked={values.medium === option}
                      onChange={(e) =>
                        handleFieldChange("medium", e.target.value)
                      }
                      className="sch-radio-input"
                    />
                    <span className="sch-radio-label-text text-sm font-extrabold text-[#0c1b33]">
                      {option}
                    </span>
                  </label>
                ))}
              </div>
              {mediumError && (
                <p
                  id={`${uid}-medium-error`}
                  className="flex items-start gap-1.5 text-xs font-semibold text-[#c5221f]"
                >
                  <AlertCircle
                    className="mt-0.5 h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{mediumError}</span>
                </p>
              )}
            </fieldset>

            <div className="flex items-center justify-between rounded-xl bg-[#faf7f0] px-3.5 py-2.5 text-xs text-[#46556c] ring-1 ring-[#ebe4d5]">
              <span className="font-semibold text-[#0c1b33]">
                Test Mode: <strong>Offline (OMR)</strong>
              </span>
              <span className="font-bold text-[#137333]">₹0 Registration</span>
            </div>

            <button
              type="button"
              onClick={handleContinueToStep2}
              className="sch-cta-lift inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#e58d24] px-6 py-3.5 text-base font-extrabold text-[#0c1b33] shadow-md hover:bg-[#d17a14]"
            >
              <span>Continue — Enter Details</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* STEP 2: Candidate Details */}
        {step === 2 && (
          <div className="space-y-4">
            {/* Step 1 Summary Pill */}
            <div
              ref={step2HeadingRef}
              tabIndex={-1}
              className="flex items-center justify-between gap-2 rounded-xl border border-[#e3dac7] bg-[#faf7f0] px-3.5 py-2.5 outline-none"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#8f4700]">
                  Selected Test Slot
                </p>
                <p className="truncate text-sm font-extrabold text-[#0c1b33]">
                  {values.testCentre} · {values.medium} · Offline
                </p>
              </div>
              <button
                type="button"
                onClick={handleBackToStep1}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-1 rounded-lg border border-[#d6ccb8] bg-white px-3 py-1.5 text-xs font-bold text-[#0c1b33] hover:bg-[#f2ebdc]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Change</span>
              </button>
            </div>

            {/* Field: Name */}
            <div className="space-y-1">
              <label
                htmlFor={`${uid}-name`}
                className="block text-sm font-bold text-[#0c1b33]"
              >
                Full Name{" "}
                <span className="text-[#c5221f]" aria-hidden="true">
                  *
                </span>
              </label>
              <p id={`${uid}-name-hint`} className="text-xs text-[#46556c]">
                As per your official ID
              </p>
              <input
                ref={nameRef}
                id={`${uid}-name`}
                name="name"
                type="text"
                required
                pattern=".*\S.*"
                minLength={2}
                maxLength={100}
                autoComplete="name"
                enterKeyHint="next"
                placeholder="Enter your full name"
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
                  <AlertCircle
                    className="mt-0.5 h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{nameError}</span>
                </p>
              )}
            </div>

            {/* Field: Mobile No. */}
            <div className="space-y-1">
              <label
                htmlFor={`${uid}-mobile`}
                className="block text-sm font-bold text-[#0c1b33]"
              >
                Mobile No.{" "}
                <span className="text-[#c5221f]" aria-hidden="true">
                  *
                </span>
              </label>
              <p id={`${uid}-mobile-hint`} className="text-xs text-[#46556c]">
                10-digit WhatsApp/SMS number (e.g., 9876543210)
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
                  <AlertCircle
                    className="mt-0.5 h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{mobileError}</span>
                </p>
              )}
            </div>

            {/* Field: Email */}
            <div className="space-y-1">
              <label
                htmlFor={`${uid}-email`}
                className="block text-sm font-bold text-[#0c1b33]"
              >
                Email Address{" "}
                <span className="text-[#c5221f]" aria-hidden="true">
                  *
                </span>
              </label>
              <p id={`${uid}-email-hint`} className="text-xs text-[#46556c]">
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
                enterKeyHint="done"
                placeholder="you@example.com"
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
                  <AlertCircle
                    className="mt-0.5 h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{emailError}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              aria-busy={isSubmitting ? "true" : undefined}
              className="sch-cta-lift inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#e58d24] px-6 py-3.5 text-base font-extrabold text-[#0c1b33] shadow-md hover:bg-[#d17a14] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                  <span>Reserving Your Seat...</span>
                </>
              ) : (
                <span>Confirm Free Test Registration →</span>
              )}
            </button>
          </div>
        )}

        <div className="flex items-center justify-center gap-2 text-center text-xs text-[#46556c]">
          <ShieldCheck
            className="h-4 w-4 shrink-0 text-[#137333]"
            aria-hidden="true"
          />
          <span>Instant seat pass · Takes under 30 seconds</span>
        </div>
      </form>
    </div>
  );
}
