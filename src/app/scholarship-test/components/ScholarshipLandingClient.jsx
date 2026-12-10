"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  GraduationCap,
  Landmark,
  Layers,
  Mail,
  MapPin,
  MonitorPlay,
  PenTool,
  Phone,
  Scale,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import ScholarshipForm from "./ScholarshipForm";

const ROADMAP_STEPS = [
  {
    step: "01",
    title: "Scholarship Test",
    date: "10 January 2027 (Sunday)",
    description:
      "Appear offline at Aligarh, Delhi, or Lucknow. Top 30 rank-holders qualify for completely free seats.",
    surface: "bg-[#0f1f38] text-white border-[#0f1f38]",
    stepColor: "text-[#f7b863]",
  },
  {
    step: "02",
    title: "Admissions Commence",
    date: "13 January 2027",
    description:
      "Merit list announcement, scholarship seat verification, and RCA onboarding for selected candidates.",
    surface: "bg-[#e58d24] text-[#0f1f38] border-[#d17a14]",
    stepColor: "text-[#0f1f38]",
  },
  {
    step: "03",
    title: "Batch Begins",
    date: "18 January 2027",
    description:
      "GS Foundation (Prelims + Mains) classes commence at City IAS Academy, E-11 Ekta Nagar, Aligarh.",
    surface: "bg-[#5b1829] text-white border-[#5b1829]",
    stepColor: "text-[#f7b863]",
  },
];

const RCA_FEATURES = [
  {
    title: "Residential campus",
    description: "Hostel stay with a disciplined daily study routine",
    icon: Building2,
  },
  {
    title: "Blended learning",
    description: "Classroom sessions plus live online classes",
    icon: MonitorPlay,
  },
  {
    title: "Lukmaan IAS faculty",
    description: "Learn from mentors behind 1,850+ selections",
    icon: Users,
  },
  {
    title: "Study material",
    description: "Comprehensive printed notes and online portal",
    icon: BookOpen,
  },
  {
    title: "Regular tests",
    description: "Prelims and Mains test series with evaluation",
    icon: ClipboardCheck,
  },
  {
    title: "30 free seats",
    description: "Top 30 rank-holders in the test study completely free",
    icon: Award,
  },
];

const GS_CURRICULUM = [
  {
    title: "History & Geography",
    subtitle: "GS Paper I from the basics",
    icon: Landmark,
  },
  {
    title: "Polity, Governance & IR",
    subtitle: "GS Paper II with current issues",
    icon: Scale,
  },
  {
    title: "Economy & Environment",
    subtitle: "GS Paper III, incl. Sci & Tech",
    icon: TrendingUp,
  },
  {
    title: "Ethics & Integrity",
    subtitle: "GS Paper IV with case studies",
    icon: Sparkles,
  },
  {
    title: "Answer Writing & Essay",
    subtitle: "Guided practice from month one",
    icon: PenTool,
  },
  {
    title: "CSAT",
    subtitle: "Aptitude for Prelims Paper II",
    icon: Clock,
  },
];

const CENTRES = [
  {
    city: "Aligarh",
    venue: "City IAS Academy, E-11 Ekta Nagar, Aligarh",
    tag: "Main RCA Campus",
    note: "Recommended for aspirants targeting the Aligarh Residential Coaching Academy.",
  },
  {
    city: "Delhi",
    venue: "Lukmaan IAS Test Centre, New Delhi",
    tag: "Delhi NCR Centre",
    note: "Appear in Delhi and join the Aligarh RCA batch upon selection.",
  },
  {
    city: "Lucknow",
    venue: "Lucknow Offline Examination Centre",
    tag: "UP Regional Centre",
    note: "Convenient offline test venue for candidates across central & eastern UP.",
  },
];

const FAQS = [
  {
    q: "What is the Scholarship Test reward for top rank-holders?",
    a: "The top 30 rank-holders in the 10 January 2027 Scholarship Test receive 30 completely FREE seats for the GS Foundation Programme under the Lukmaan IAS × City IAS Academy RCA Programme 2028–29.",
  },
  {
    q: "What is the mode and schedule of the Scholarship Test?",
    a: "The Scholarship Test will be conducted strictly in Offline mode on Sunday, 10 January 2027. Admissions commence on 13 January 2027, and the GS Foundation batch begins on 18 January 2027.",
  },
  {
    q: "Where are the offline test centres located?",
    a: "You can choose any one of the three official offline test centres while registering: Aligarh (E-11 Ekta Nagar), Delhi, or Lucknow.",
  },
  {
    q: "How does the Lukmaan IAS and City IAS Academy collaboration work?",
    a: "Lukmaan IAS (with 1,850+ successful candidates since 2011) has partnered with City IAS Academy, Aligarh to deliver Delhi-standard UPSC Prelims + Mains GS Foundation and Residential Coaching (RCA) right in Aligarh.",
  },
  {
    q: "What does the GS Foundation course cover?",
    a: "The programme covers GS Paper I (History & Geography), GS Paper II (Polity, Governance & IR), GS Paper III (Economy, Environment & Sci-Tech), GS Paper IV (Ethics & Integrity with case studies), Answer Writing & Essay from month one, and CSAT.",
  },
];

export default function ScholarshipLandingClient() {
  const [selectedCentre, setSelectedCentre] = useState("");
  const [isFormVisible, setIsFormVisible] = useState(true);
  const formContainerRef = useRef(null);
  const emailInputRef = useRef(null);

  // Track visibility of registration form so sticky mobile CTA hides when form is on screen
  useEffect(() => {
    const el = formContainerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFormVisible(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollToForm = (centreChoice) => {
    if (centreChoice) {
      setSelectedCentre(centreChoice);
    }
    const target = document.getElementById("scholarship-form");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.setTimeout(() => {
      if (emailInputRef.current && !emailInputRef.current.value) {
        emailInputRef.current.focus({ preventScroll: true });
      }
    }, 350);
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#fbf8f1] text-[#0f1f38]">
      {/* Accessible Skip Link */}
      <a
        href="#scholarship-form"
        className="sch-visually-hidden sch-skip-link"
      >
        Skip to scholarship test registration form
      </a>

      {/* Co-Branded Top Navigation */}
      <header className="sch-dark-surface sticky top-0 z-40 border-b border-white/15 bg-[#0f1f38]/95 text-white backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex items-center gap-2 rounded-lg bg-white px-2.5 py-1 shadow-sm">
              <Image
                src="/CityIASLOGO.png"
                alt="City IAS Academy"
                width={96}
                height={32}
                className="h-7 w-auto object-contain"
                priority
              />
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-extrabold uppercase tracking-wider text-[#f7b863] sm:text-sm">
                Lukmaan IAS × City IAS Academy
              </p>
              <p className="truncate text-[11px] text-slate-200 sm:text-xs">
                RCA Programme 2028–29 · Aligarh
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white md:inline-flex">
              <CalendarDays className="h-3.5 w-3.5 text-[#f7b863]" aria-hidden="true" />
              <span>Test: 10 Jan 2027</span>
            </div>
            <button
              type="button"
              onClick={() => scrollToForm()}
              className="sch-cta-lift inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#e58d24] px-4 py-2 text-xs font-extrabold text-[#0f1f38] shadow-sm hover:bg-[#d17a14] sm:text-sm"
            >
              <span>Book Free Seat</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO + CONVERSION FORM SPLIT */}
        <section className="sch-dark-surface relative bg-[#0f1f38] text-white">
          <div
            aria-hidden="true"
            className="sch-hero-pattern pointer-events-none absolute inset-0 opacity-70"
          />
          <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left 7 Columns: Editorial Offer & Credibility */}
              <div className="space-y-7 lg:col-span-7">
                {/* Co-Branded Eyebrow */}
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#e58d24]/40 bg-[#162b4d] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#f7b863]">
                  <span>Lukmaan IAS</span>
                  <span aria-hidden="true" className="text-white/60">×</span>
                  <span>City IAS Academy</span>
                  <span aria-hidden="true" className="text-white/60">•</span>
                  <span className="text-white">RCA Programme 2028–29</span>
                </div>

                <div className="space-y-4">
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#f7b863]">
                    Admission Through
                  </p>
                  <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
                    UPSC Scholarship Test{" "}
                    <span className="text-[#f7b863]">
                      — 30 Seats Completely Free
                    </span>
                  </h1>
                  <p className="max-w-[60ch] text-base leading-relaxed text-slate-200 sm:text-lg">
                    <strong className="text-white">
                      Now Delhi-standard coaching at Aligarh.
                    </strong>{" "}
                    Appear for the offline Scholarship Test on{" "}
                    <strong className="text-white">
                      Sunday, 10 January 2027
                    </strong>{" "}
                    at Aligarh, Delhi, or Lucknow. The top 30 rank-holders study
                    completely free in our GS Foundation Residential Coaching
                    Programme.
                  </p>
                </div>

                {/* Poster-Inspired 3-Card Fact Grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {/* Calendar Block */}
                  <div className="overflow-hidden rounded-2xl border border-[#dfd5c2] bg-white text-[#0f1f38] shadow-lg">
                    <div className="bg-[#e58d24] px-3 py-1.5 text-center text-xs font-extrabold uppercase tracking-widest text-[#0f1f38]">
                      January 2027
                    </div>
                    <div className="px-4 py-4 text-center">
                      <p className="font-mono text-5xl font-black leading-none text-[#0f1f38]">
                        10
                      </p>
                      <p className="mt-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#8f4700]">
                        Sunday
                      </p>
                    </div>
                  </div>

                  {/* 30 Free Seats Block */}
                  <div className="flex flex-col justify-center rounded-2xl border border-[#e58d24]/50 bg-[#162b4d] p-4 shadow-lg">
                    <p className="text-3xl font-black leading-tight text-[#f7b863]">
                      30 SEATS
                    </p>
                    <p className="mt-0.5 text-base font-extrabold text-white">
                      completely FREE
                    </p>
                    <p className="mt-1 text-xs text-slate-200">
                      For the top 30 rank-holders in the scholarship test
                    </p>
                  </div>

                  {/* Lukmaan IAS 1850 Badge */}
                  <div className="flex flex-col items-center justify-center rounded-2xl border-4 border-white/80 bg-[#e58d24] p-4 text-center text-[#0f1f38] shadow-lg">
                    <span className="rounded-full bg-[#0f1f38] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                      Lukmaan IAS
                    </span>
                    <p className="mt-1.5 font-mono text-3xl font-black leading-none">
                      1850
                    </p>
                    <p className="mt-1 text-xs font-bold leading-snug">
                      successful candidates since 2011
                    </p>
                  </div>
                </div>

                {/* Key Metadata Strip */}
                <div className="grid grid-cols-1 gap-3 rounded-2xl border border-white/15 bg-white/5 p-4 sm:grid-cols-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#f7b863]">
                      Admissions Open
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-white">
                      13 January 2027
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#f7b863]">
                      Batch Begins
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-white">
                      18 January 2027
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#f7b863]">
                      Course &amp; Venue
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-white">
                      GS Foundation · Aligarh
                    </p>
                  </div>
                </div>

                {/* Test Centres Pill Bar */}
                <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
                  <span className="font-bold uppercase tracking-wider text-[#f7b863]">
                    Offline Test Centres:
                  </span>
                  {["Aligarh", "Delhi", "Lucknow"].map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => scrollToForm(city)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 font-semibold text-white transition-colors hover:border-[#f7b863] hover:bg-white/20"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#f7b863]" aria-hidden="true" />
                      <span>{city}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Right 5 Columns: Registration Form Funnel */}
              <div
                id="scholarship-form"
                ref={formContainerRef}
                className="lg:col-span-5"
              >
                <ScholarshipForm
                  selectedCentre={selectedCentre}
                  onCentreChange={setSelectedCentre}
                  emailInputRef={emailInputRef}
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: 3-STEP ADMISSION ROADMAP (Poster 2) */}
        <section className="border-b border-[#dfd5c2] bg-[#fbf8f1] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#8f4700]">
                Three-Step Pathway
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0f1f38] sm:text-4xl">
                From Scholarship Test to Your GS Foundation Batch
              </h2>
              <p className="mt-3 text-sm text-[#42526b] sm:text-base">
                Qualify in the January 2027 Scholarship Test to unlock one of 30
                completely free seats at City IAS Academy, Aligarh.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 items-end gap-5 md:grid-cols-3">
              {ROADMAP_STEPS.map((item, idx) => (
                <article
                  key={item.step}
                  className={`rounded-2xl border p-6 shadow-md ${item.surface} ${
                    idx === 1 ? "md:pb-10" : idx === 2 ? "md:pb-14" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-extrabold uppercase tracking-widest ${item.stepColor}`}
                    >
                      Step {item.step}
                    </span>
                    {idx === 2 && (
                      <GraduationCap
                        className="h-5 w-5 text-[#f7b863]"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3 className="mt-3 text-xl font-extrabold">{item.title}</h3>
                  <p
                    className={`mt-1 font-mono text-sm font-bold ${item.stepColor}`}
                  >
                    {item.date}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed opacity-90">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-8 rounded-2xl bg-[#e58d24] px-6 py-4 text-center shadow-sm">
              <p className="text-sm font-extrabold text-[#0f1f38] sm:text-base">
                GS Foundation at CIAS, Aligarh · 30 Seats Completely Free Based
                on the Scholarship Test
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3: RESIDENTIAL COACHING — RCA AT ALIGARH (Poster 3) */}
        <section className="bg-[#f3ecdd] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#8f4700]">
                  Residential Coaching
                </p>
                <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0f1f38] sm:text-4xl">
                  RCA at Aligarh
                </h2>
                <p className="mt-2 max-w-[60ch] text-sm text-[#42526b] sm:text-base">
                  Delhi-standard UPSC preparation, close to home — combining
                  structured hostel living with Lukmaan IAS mentorship.
                </p>
              </div>
              <button
                type="button"
                onClick={() => scrollToForm()}
                className="sch-cta-lift inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-xl bg-[#0f1f38] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#162b4d]"
              >
                <span>Apply for Free Test</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RCA_FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="flex items-start gap-4 rounded-2xl border border-[#dfd5c2] border-l-4 border-l-[#0f1f38] bg-white p-5 shadow-sm"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fbf8f1] text-[#8f4700] ring-1 ring-[#dfd5c2]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-[#0f1f38]">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#42526b]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 4: PRELIMS + MAINS — GS FOUNDATION CURRICULUM (Poster 4) */}
        <section className="sch-dark-surface bg-[#0f1f38] py-14 text-white sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#f7b863]">
                Prelims + Mains
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                GS Foundation Curriculum
              </h2>
              <p className="mt-2 text-sm text-slate-200 sm:text-base">
                Complete General Studies from the basics up — built for the
                2028–29 Civil Services cycle.
              </p>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {GS_CURRICULUM.map((module) => {
                const Icon = module.icon;
                return (
                  <div
                    key={module.title}
                    className="flex items-start gap-4 rounded-2xl border border-white/15 bg-[#162b4d] p-5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e58d24] text-[#0f1f38]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-white">
                        {module.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-200">
                        {module.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-white/15 bg-white/5 px-5 py-3.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#f7b863]">
                  Venue
                </p>
                <p className="mt-0.5 text-sm font-bold text-white">
                  CIAS, E-11 Ekta Nagar, Aligarh
                </p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/5 px-5 py-3.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#f7b863]">
                  Batch Begins
                </p>
                <p className="mt-0.5 text-sm font-bold text-white">
                  18 January 2027
                </p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/5 px-5 py-3.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#f7b863]">
                  Admission Via
                </p>
                <p className="mt-0.5 text-sm font-bold text-white">
                  Scholarship Test (10 Jan 2027)
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: TEST CENTRES SELECTOR FUNNEL */}
        <section className="border-b border-[#dfd5c2] bg-[#fbf8f1] py-14 sm:py-16">
          <div className="sch-card-grid mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#8f4700]">
                Offline Examination Centres
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0f1f38] sm:text-4xl">
                Choose Your Nearest Test Centre
              </h2>
              <p className="mt-2 text-sm text-[#42526b] sm:text-base">
                Pick a city below to pre-select it in the registration form and
                lock your seat for Sunday, 10 January 2027.
              </p>
            </div>

            <div className="sch-centre-grid mt-9 grid grid-cols-1 gap-5">
              {CENTRES.map((centre) => {
                const isSelected = selectedCentre === centre.city;
                return (
                  <div
                    key={centre.city}
                    className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors ${
                      isSelected
                        ? "border-2 border-[#0f1f38] bg-[#eef3fa] shadow-md"
                        : "border-[#dfd5c2] bg-white shadow-sm"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f3ecdd] px-3 py-1 text-xs font-bold text-[#8f4700]">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {centre.tag}
                        </span>
                        {isSelected && (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#137333]">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            Selected
                          </span>
                        )}
                      </div>
                      <h3 className="mt-4 text-xl font-extrabold text-[#0f1f38]">
                        {centre.city} Centre
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-[#162b4d]">
                        {centre.venue}
                      </p>
                      <p className="mt-2 text-sm text-[#42526b]">
                        {centre.note}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => scrollToForm(centre.city)}
                      className="sch-cta-lift mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border-2 border-[#0f1f38] bg-white px-4 py-2.5 text-sm font-extrabold text-[#0f1f38] hover:bg-[#0f1f38] hover:text-white"
                    >
                      <span>Select {centre.city} &amp; Register</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 6: FAQ ACCORDION */}
        <section className="bg-[#f3ecdd] py-14 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#8f4700]">
                Clear Your Doubts
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0f1f38] sm:text-3xl">
                Scholarship Test FAQs
              </h2>
            </div>

            <div className="mt-8 rounded-2xl border border-[#dfd5c2] bg-white px-5 py-2 shadow-sm sm:px-7">
              <Accordion type="single" collapsible>
                {FAQS.map((faq, idx) => (
                  <AccordionItem
                    key={faq.q}
                    value={`faq-${idx}`}
                    className="border-[#ece5d7]"
                  >
                    <AccordionTrigger className="py-4 text-left text-base font-bold text-[#0f1f38] hover:no-underline">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm leading-relaxed text-[#42526b]">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* SECTION 7: FINAL CONVERSION CALLOUT */}
        <section className="bg-[#fbf8f1] py-12 sm:py-14">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#0f1f38] p-7 text-white shadow-xl sm:flex-row sm:items-center sm:p-10">
              <div className="space-y-2">
                <p className="text-xs font-extrabold uppercase tracking-widest text-[#f7b863]">
                  Now Delhi-Standard Coaching at Aligarh
                </p>
                <h2 className="text-2xl font-extrabold sm:text-3xl">
                  Ready to Compete for 1 of 30 Free Seats?
                </h2>
                <p className="max-w-[54ch] text-sm text-slate-200">
                  Lock your offline seat for Sunday, 10 January 2027 in under 30
                  seconds.
                </p>
              </div>
              <button
                type="button"
                onClick={() => scrollToForm()}
                className="sch-cta-lift inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#e58d24] px-6 py-3.5 text-sm font-extrabold text-[#0f1f38] shadow-md hover:bg-[#d17a14] sm:text-base"
              >
                <span>Register Now</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* CO-BRANDED FOOTER */}
      <footer className="sch-dark-surface border-t border-white/10 bg-[#091426] py-10 text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="space-y-2">
            <p className="text-sm font-extrabold uppercase tracking-wider text-white">
              LUKMAAN IAS × CITY IAS Academy
            </p>
            <p className="flex items-center gap-2 text-sm text-slate-300">
              <MapPin className="h-4 w-4 shrink-0 text-[#f7b863]" aria-hidden="true" />
              <span>E-11 Ekta Nagar, Aligarh (RCA Programme 2028–29)</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <a
              href="tel:+918630703335"
              className="inline-flex min-h-[44px] items-center gap-2 text-slate-200 hover:text-[#f7b863]"
            >
              <Phone className="h-4 w-4 text-[#f7b863]" aria-hidden="true" />
              <span>+91 86307 03335</span>
            </a>
            <a
              href="mailto:cityiasacademy.aligarh@gmail.com"
              className="inline-flex min-h-[44px] items-center gap-2 text-slate-200 hover:text-[#f7b863]"
            >
              <Mail className="h-4 w-4 text-[#f7b863]" aria-hidden="true" />
              <span>cityiasacademy.aligarh@gmail.com</span>
            </a>
          </div>

          <nav aria-label="Footer links" className="flex flex-wrap gap-5 text-xs">
            <Link href="/" className="hover:text-white">
              City IAS Home
            </Link>
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-conditions" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
          </nav>
        </div>
      </footer>

      {/* STICKY MOBILE BOTTOM BAR (Hidden when form is already in viewport) */}
      {!isFormVisible && (
        <div className="sch-mobile-bar sch-dark-surface fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#0f1f38]/95 px-4 pt-3 text-white shadow-2xl backdrop-blur-md md:hidden">
          <div className="mx-auto flex max-w-md items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-xs font-extrabold text-[#f7b863]">
                10 Jan 2027 · Offline Test
              </p>
              <p className="truncate text-xs text-slate-200">
                30 Completely Free Seats
              </p>
            </div>
            <button
              type="button"
              onClick={() => scrollToForm()}
              className="inline-flex min-h-[46px] shrink-0 items-center gap-1.5 rounded-xl bg-[#e58d24] px-4 py-2.5 text-sm font-extrabold text-[#0f1f38] shadow-md hover:bg-[#d17a14]"
            >
              <span>Fill Test Form</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
