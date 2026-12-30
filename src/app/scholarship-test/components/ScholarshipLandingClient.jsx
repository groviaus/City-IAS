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
  Mail,
  MapPin,
  MonitorPlay,
  Phone,
  Users,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import ScholarshipForm from "./ScholarshipForm";
import UpscStrategySection from "./UpscStrategySection";
import SeminarSection from "./SeminarSection";

const ROADMAP_STEPS = [
  {
    step: "01",
    date: "17 January 2027 · Sunday",
    title: "Appear for Scholarship Test",
    description:
      "Take the offline OMR test at Aligarh, Delhi, or Lucknow. Top 30 rank-holders qualify for 100% free seats.",
  },
  {
    step: "02",
    date: "20 January 2027",
    title: "Admissions Commence",
    description:
      "Merit list release, free scholarship seat verification, and RCA hostel allotment.",
  },
  {
    step: "03",
    date: "23 January 2027",
    title: "GS Foundation Batch Begins",
    description:
      "Classes begin at City IAS Academy, E-11 Ekta Nagar, Aligarh for the 2028–29 UPSC cycle.",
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
    description: "Classroom teaching plus live online sessions",
    icon: MonitorPlay,
  },
  {
    title: "Lukmaan IAS faculty",
    description: "Mentors behind 1,850+ selections since 2011",
    icon: Users,
  },
  {
    title: "Study material",
    description: "Printed notes and full online student portal",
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
    tag: "GS Paper I",
    title: "History & Geography",
    subtitle: "Complete Prelims & Mains foundation from the basics up",
  },
  {
    tag: "GS Paper II",
    title: "Polity, Governance & IR",
    subtitle: "Constitutional framework integrated with current issues",
  },
  {
    tag: "GS Paper III",
    title: "Economy & Environment",
    subtitle: "Includes Science & Technology and internal security",
  },
  {
    tag: "GS Paper IV",
    title: "Ethics & Integrity",
    subtitle: "Theory paired with UPSC-grade case study workshops",
  },
  {
    tag: "Writing",
    title: "Answer Writing & Essay",
    subtitle: "Guided daily practice and evaluation from month one",
  },
  {
    tag: "Prelims II",
    title: "CSAT Aptitude",
    subtitle: "Quant, reasoning, and comprehension for Prelims Paper II",
  },
];

const CENTRES = [
  {
    city: "Aligarh",
    venue: "City IAS Academy, E-11 Ekta Nagar",
    tag: "Main RCA Campus",
    note: "Best for aspirants targeting the residential batch in Aligarh.",
  },
  {
    city: "Delhi",
    venue: "Lukmaan IAS Test Centre, New Delhi",
    tag: "Delhi NCR Centre",
    note: "Appear in Delhi and join the Aligarh RCA batch on selection.",
  },
  {
    city: "Lucknow",
    venue: "Lucknow Offline Exam Centre",
    tag: "UP Regional Centre",
    note: "Convenient offline test venue across central & eastern UP.",
  },
];

const FAQS = [
  {
    q: "What is the Scholarship Test reward for top rank-holders?",
    a: "The top 30 rank-holders in the 17 January 2027 Scholarship Test receive 30 completely FREE seats for the GS Foundation Programme under the Lukmaan IAS × City IAS Academy RCA Programme 2028–29.",
  },
  {
    q: "What is the mode and schedule of the Scholarship Test?",
    a: "The Scholarship Test is conducted in Offline mode on Sunday, 17 January 2027. Admissions commence on 20 January 2027, and the GS Foundation batch begins on 23 January 2027.",
  },
  {
    q: "Where are the offline test centres located?",
    a: "You can choose any one of the three official offline test centres while registering: Aligarh (E-11 Ekta Nagar), Delhi, or Lucknow.",
  },
  {
    q: "How does the Lukmaan IAS and City IAS Academy tie-up work?",
    a: "Lukmaan IAS (1,850+ successful candidates since 2011) has partnered with City IAS Academy, Aligarh to deliver Delhi-standard UPSC Prelims + Mains GS Foundation and Residential Coaching (RCA) right in Aligarh.",
  },
  {
    q: "Is there any fee to apply for the Scholarship Test?",
    a: "No. Registration for the 17 January 2027 Scholarship Test is completely free.",
  },
];

export default function ScholarshipLandingClient() {
  const [selectedCentre, setSelectedCentre] = useState("");
  const [centreTriggerCount, setCentreTriggerCount] = useState(0);
  const [isFormVisible, setIsFormVisible] = useState(true);
  const [hasScrolledPastHero, setHasScrolledPastHero] = useState(false);
  const formContainerRef = useRef(null);
  const primaryInputRef = useRef(null);

  useEffect(() => {
    const el = formContainerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFormVisible(entry.isIntersecting);
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setHasScrolledPastHero(window.scrollY > 340);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToForm = (centreChoice) => {
    if (centreChoice) {
      setSelectedCentre(centreChoice);
      setCentreTriggerCount((c) => c + 1);
    }
    const target = document.getElementById("scholarship-form");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#faf7f0] text-[#0c1b33]">
      {/* Accessible Skip Link */}
      <a
        href="#scholarship-form"
        className="sch-visually-hidden sch-skip-link"
      >
        Skip to scholarship test registration form
      </a>

      {/* Co-Branded Top Navigation */}
      <header className="sch-dark-surface sticky top-0 z-40 border-b border-white/10 bg-[#091529]/95 text-white backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex shrink-0 items-center rounded-lg bg-white px-2.5 py-1 shadow-sm">
              <Image
                src="/CityIASLOGO.png"
                alt="City IAS Academy"
                width={120}
                height={32}
                className="h-5 w-auto object-contain sm:h-7"
                priority
              />
            </div>
            <div className="hidden min-w-0 md:block">
              <p className="truncate text-sm font-extrabold uppercase tracking-wider text-[#f7b863]">
                Lukmaan IAS × City IAS
              </p>
              <p className="truncate text-xs text-slate-300">
                RCA Programme 2028–29
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden items-center gap-1.5 text-xs font-semibold text-slate-200 lg:inline-flex">
              <CalendarDays
                className="h-3.5 w-3.5 text-[#f7b863]"
                aria-hidden="true"
              />
              Test: 17 Jan 2027
            </span>
            <button
              type="button"
              onClick={() => scrollToForm()}
              className="sch-cta-lift inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#e58d24] px-3.5 py-2 text-xs font-extrabold text-[#0c1b33] shadow-sm hover:bg-[#d17a14] sm:min-h-[44px] sm:px-4 sm:text-sm"
            >
              <span>Book Free Seat</span>
              <ArrowRight
                className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO + CONVERSION FORM SPLIT */}
        <section className="sch-dark-surface sch-hero-backdrop text-white">
          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Left 7 Columns: Calm, Editorial Hierarchy */}
              <div className="space-y-6 lg:col-span-7">
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#f7b863]/35 bg-white/5 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#f7b863] sm:text-xs">
                  <span>Lukmaan IAS</span>
                  <span aria-hidden="true" className="text-white/40">×</span>
                  <span>City IAS Academy</span>
                  <span aria-hidden="true" className="text-white/40">·</span>
                  <span className="text-white">RCA 2028–29</span>
                </div>

                <div className="space-y-3.5">
                  <h1 className="text-[1.95rem] font-extrabold leading-[1.1] tracking-[-0.025em] text-white sm:text-5xl lg:text-[3.35rem]">
                    30 Completely Free* Seats for{" "}
                    <span className="text-[#f7b863]">GS Foundation</span>
                  </h1>
                  <p className="max-w-[54ch] text-base leading-relaxed text-slate-200 sm:text-lg">
                    <strong className="font-bold text-white">
                      Now Delhi-standard UPSC coaching at Aligarh.
                    </strong>{" "}
                    Appear for the offline Scholarship Test on{" "}
                    <strong className="font-bold text-white">
                      Sunday, 17 January 2027
                    </strong>{" "}
                    — the top 30 rank-holders study completely free*.
                  </p>
                  <p className="max-w-[54ch] text-base leading-relaxed text-slate-200 sm:text-md">
                   * Residential monthly charges and a security deposit apply <br />· Rank 31 onwards: fees apply <strong className="font-bold text-[#f7b863]">Offline Rs. 54,000/- | Online only Rs. 49,000/- </strong>
                    
                  </p>

                </div>

                {/* Single Unified Proof & Schedule Strip (Clean Typographic Grid, No Box Clutter) */}
                <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-white/15 py-5 sm:grid-cols-4">
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-[#f7b863]">
                      Test Date
                    </dt>
                    <dd className="mt-1 font-mono text-lg font-extrabold text-white sm:text-xl">
                      17 Jan 2027
                    </dd>
                    <dd className="text-xs text-slate-300">Sunday · Offline</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-[#f7b863]">
                      Scholarship
                    </dt>
                    <dd className="mt-1 font-mono text-lg font-extrabold text-white sm:text-xl">
                      30 Seats
                    </dd>
                    <dd className="text-xs text-slate-300">100% Free Tuition</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-[#f7b863]">
                      Lukmaan IAS
                    </dt>
                    <dd className="mt-1 font-mono text-lg font-extrabold text-white sm:text-xl">
                      1,850+
                    </dd>
                    <dd className="text-xs text-slate-300">
                      Selections since 2011
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-[#f7b863]">
                      Batch Begins
                    </dt>
                    <dd className="mt-1 font-mono text-lg font-extrabold text-white sm:text-xl">
                      23 Jan 2027
                    </dd>
                    <dd className="text-xs text-slate-300">
                      Admissions 20 Jan
                    </dd>
                  </div>
                </dl>

                {/* Mobile Primary Thumb-Zone CTA */}
                <div className="lg:hidden">
                  <button
                    type="button"
                    onClick={() => scrollToForm()}
                    className="sch-cta-lift inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#e58d24] px-5 py-3.5 text-base font-extrabold text-[#0c1b33] shadow-lg hover:bg-[#d17a14]"
                  >
                    <span>Book Free Scholarship Seat</span>
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                {/* Quick Centre Picker */}
                <div className="space-y-2 text-xs sm:flex sm:items-center sm:gap-2.5 sm:space-y-0 sm:text-sm">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 sm:inline sm:text-sm sm:normal-case sm:tracking-normal sm:font-semibold">
                    Test Centres:
                  </span>
                  <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center sm:gap-2.5">
                    {["Aligarh", "Delhi", "Lucknow"].map((city) => {
                      const active = selectedCentre === city;
                      return (
                        <button
                          key={city}
                          type="button"
                          onClick={() => scrollToForm(city)}
                          className={`inline-flex min-h-[44px] items-center justify-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-1.5 font-bold transition-colors sm:min-h-[40px] sm:gap-1.5 sm:px-3.5 ${
                            active
                              ? "border-[#f7b863] bg-[#e58d24] text-[#0c1b33]"
                              : "border-white/20 bg-white/5 text-white hover:border-[#f7b863] hover:bg-white/15"
                          }`}
                        >
                          <MapPin
                            className={`h-3.5 w-3.5 shrink-0 ${
                              active ? "text-[#0c1b33]" : "text-[#f7b863]"
                            }`}
                            aria-hidden="true"
                          />
                          <span>{city}</span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="grid grid-cols-1 gap-3 w-full">
                  <button
                  type="button"
                  onClick={() =>
                    window.open("https://drive.google.com/file/d/1Ztd-Fswk9I_5L_akiDu6ObbXkzUjwu8K/view", "_blank", "noopener,noreferrer")
                  }
                  className="sch-cta-lift inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#e58d24] px-5 py-3.5 text-base font-extrabold text-[#0c1b33] shadow-lg hover:bg-[#d17a14]"
                >
                  <span>Course Booklet</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    window.open("https://drive.google.com/file/d/1CBrjyWa4QLmSAZ-0L_Gc4W019fBTtfZU/view", "_blank", "noopener,noreferrer")
                  }
                  className="sch-cta-lift inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#e58d24] px-5 py-3.5 text-base font-extrabold text-[#0c1b33] shadow-lg hover:bg-[#d17a14]"
                >
                  <span>Sample Paper</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </button>
                </div>
                </div>
              </div>
              

              {/* Right 5 Columns: Focused 2-Step Registration Card */}
              <div
                id="scholarship-form"
                ref={formContainerRef}
                className="lg:col-span-5"
              >
                <ScholarshipForm
                  selectedCentre={selectedCentre}
                  centreTriggerCount={centreTriggerCount}
                  onCentreChange={setSelectedCentre}
                  primaryInputRef={primaryInputRef}
                />
              </div>
            </div>
          </div>
        </section>
<UpscStrategySection /> 
        {/* SECTION 2: CONNECTED 3-STEP ADMISSION TIMELINE */}
        <section className="border-b border-[#e3dac7] bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#8f4700]">
                  Admission Schedule
                </p>
                <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0c1b33] sm:text-4xl">
                  Three Dates to Remember
                </h2>
              </div>
              <p className="max-w-[44ch] text-sm text-[#46556c]">
                GS Foundation at CIAS, Aligarh — 30 seats awarded completely free
                based on your scholarship test rank.
              </p>
            </div>

            <ol className="mt-9 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
              {ROADMAP_STEPS.map((item, idx) => (
                <li
                  key={item.step}
                  className="relative flex gap-4 md:flex-col md:gap-3"
                >
                  {/* Step Marker + Connector Line */}
                  <div className="flex flex-col items-center md:flex-row md:gap-3">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-mono text-sm font-extrabold ${
                        idx === 1
                          ? "bg-[#e58d24] text-[#0c1b33]"
                          : "bg-[#0c1b33] text-white"
                      }`}
                    >
                      {item.step}
                    </span>
                    {idx < ROADMAP_STEPS.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="mt-2 h-full w-px bg-[#dfd5c2] md:mt-0 md:h-px md:w-full"
                      />
                    )}
                  </div>

                  <div className="pb-2 md:pb-0">
                    <p className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#8f4700]">
                      {item.date}
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold text-[#0c1b33]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#46556c]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <SeminarSection />

        {/* SECTION 3: RESIDENTIAL COACHING SHOWCASE (REAL PHOTOS + CLEAN LIST) */}
        <section className="bg-[#faf7f0] py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Photo Collage */}
              <div className="space-y-4 lg:col-span-6">
                <div className="relative overflow-hidden rounded-2xl border border-[#e3dac7] bg-white shadow-md">
                  <Image
                    src="/event1.jpg"
                    alt="Aspirants attending a GS Foundation session at City IAS Academy, Aligarh"
                    width={960}
                    height={640}
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="flex items-center justify-between gap-2 bg-[#0c1b33] px-4 py-2.5 text-xs text-white">
                    <span className="font-bold text-[#f7b863]">
                      CIAS Classroom · Aligarh
                    </span>
                    <span className="text-slate-300">E-11 Ekta Nagar</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="overflow-hidden rounded-xl border border-[#e3dac7] bg-white shadow-sm">
                    <Image
                      src="/hostel1.jpg"
                      alt="Residential Coaching Academy study hall at City IAS Academy"
                      width={600}
                      height={420}
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <p className="px-3 py-2 text-xs font-bold text-[#0c1b33]">
                      24/7 Study Hall &amp; Library
                    </p>
                  </div>
                  <div className="flex flex-col justify-between rounded-xl border border-[#e3dac7] bg-[#0c1b33] p-4 text-white shadow-sm">
                    <span className="inline-flex w-fit rounded-full bg-[#e58d24] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#0c1b33]">
                      Track Record
                    </span>
                    <div>
                      <p className="font-mono text-2xl font-black text-[#f7b863] sm:text-3xl">
                        1,850+
                      </p>
                      <p className="mt-1 text-xs leading-snug text-slate-200">
                        Successful candidates guided by Lukmaan IAS since 2011
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Clean Editorial Feature List (No Heavy Card Borders) */}
              <div className="lg:col-span-6">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#8f4700]">
                  Residential Coaching · RCA at Aligarh
                </p>
                <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0c1b33] sm:text-4xl">
                  Delhi-Standard Preparation, Close to Home
                </h2>
                <p className="mt-2.5 text-sm text-[#46556c] sm:text-base">
                  Built for focused full-time UPSC preparation without moving
                  to Delhi.
                </p>

                <ul className="mt-6 divide-y divide-[#e3dac7] border-y border-[#e3dac7]">
                  {RCA_FEATURES.map((feature) => {
                    const Icon = feature.icon;
                    return (
                      <li
                        key={feature.title}
                        className="flex items-start gap-3.5 py-3.5"
                      >
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f2ebdc] text-[#8f4700]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="text-sm font-extrabold text-[#0c1b33] sm:text-base">
                            {feature.title}
                          </h3>
                          <p className="text-xs text-[#46556c] sm:text-sm">
                            {feature.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <button
                  type="button"
                  onClick={() => scrollToForm()}
                  className="sch-cta-lift mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0c1b33] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#14294a] sm:w-auto"
                >
                  <span>Apply for Free Scholarship Test</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: PRELIMS + MAINS — GS FOUNDATION SYLLABUS MATRIX */}
        <section className="sch-dark-surface bg-[#0c1b33] py-12 text-white sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#f7b863]">
                  Prelims + Mains · 2028–29 Cycle
                </p>
                <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                  GS Foundation Curriculum
                </h2>
              </div>
              <p className="max-w-[44ch] text-sm text-slate-300">
                Complete General Studies from the basics up — structured around
                all four GS papers, Essay, and CSAT.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
              {GS_CURRICULUM.map((module) => (
                <div
                  key={module.title}
                  className="flex flex-col justify-between bg-[#102342] p-5 sm:p-6"
                >
                  <div>
                    <span className="inline-block font-mono text-[11px] font-extrabold uppercase tracking-widest text-[#f7b863]">
                      {module.tag}
                    </span>
                    <h3 className="mt-2 text-base font-extrabold text-white sm:text-lg">
                      {module.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {module.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/15 bg-white/5 px-5 py-4 text-xs sm:text-sm">
              <div>
                <span className="text-slate-300">Venue: </span>
                <strong className="text-white">
                  CIAS, E-11 Ekta Nagar, Aligarh
                </strong>
              </div>
              <div>
                <span className="text-slate-300">Batch Begins: </span>
                <strong className="text-white">23 January 2027</strong>
              </div>
              <div>
                <span className="text-slate-300">Admission Via: </span>
                <strong className="text-[#f7b863]">
                  Scholarship Test (17 Jan 2027)
                </strong>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: TEST CENTRES SELECTOR FUNNEL */}
        <section className="border-b border-[#e3dac7] bg-white py-12 sm:py-16">
          <div className="sch-card-grid mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#8f4700]">
                Offline Examination Centres
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0c1b33] sm:text-4xl">
                Choose Your Test City
              </h2>
              <p className="mt-2 text-sm text-[#46556c] sm:text-base">
                Tap a city below to pre-select it and jump straight to Step 2 of
                registration.
              </p>
            </div>

            <div className="sch-centre-grid mt-8 grid grid-cols-1 gap-4 sm:gap-5">
              {CENTRES.map((centre) => {
                const isSelected = selectedCentre === centre.city;
                return (
                  <div
                    key={centre.city}
                    className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors sm:p-6 ${
                      isSelected
                        ? "border-2 border-[#0c1b33] bg-[#f0f5fc]"
                        : "border-[#e3dac7] bg-[#faf7f0]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#8f4700]">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {centre.tag}
                        </span>
                        {isSelected && (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#137333]">
                            <CheckCircle2
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                            Selected
                          </span>
                        )}
                      </div>
                      <h3 className="mt-3 text-xl font-extrabold text-[#0c1b33]">
                        {centre.city}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-[#14294a]">
                        {centre.venue}
                      </p>
                      <p className="mt-1.5 text-xs text-[#46556c] sm:text-sm">
                        {centre.note}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => scrollToForm(centre.city)}
                      className="sch-cta-lift mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border-2 border-[#0c1b33] bg-white px-4 py-2.5 text-sm font-extrabold text-[#0c1b33] hover:bg-[#0c1b33] hover:text-white"
                    >
                      <span>Register for {centre.city}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 6: FAQ ACCORDION + FINAL CTA */}
        <section className="bg-[#faf7f0] py-12 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#8f4700]">
                Questions Answered
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0c1b33] sm:text-3xl">
                Scholarship Test FAQs
              </h2>
            </div>

            <div className="mt-7 rounded-2xl border border-[#e3dac7] bg-white px-5 py-1 sm:px-7">
              <Accordion type="single" collapsible>
                {FAQS.map((faq, idx) => (
                  <AccordionItem
                    key={faq.q}
                    value={`faq-${idx}`}
                    className="border-[#ebe4d5]"
                  >
                    <AccordionTrigger className="py-4 text-left text-sm font-bold text-[#0c1b33] hover:no-underline sm:text-base">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-xs leading-relaxed text-[#46556c] sm:text-sm">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            {/* Final Conversion Callout */}
            <div className="sch-dark-surface mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#0c1b33] p-6 text-white shadow-lg sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-[#f7b863]">
                  Sunday, 17 January 2027
                </p>
                <h2 className="mt-1 text-xl font-extrabold sm:text-2xl">
                  Ready to Compete for 1 of 30 Free Seats?
                </h2>
              </div>
              <button
                type="button"
                onClick={() => scrollToForm()}
                className="sch-cta-lift inline-flex min-h-[50px] w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#e58d24] px-6 py-3 text-sm font-extrabold text-[#0c1b33] hover:bg-[#d17a14] sm:w-auto"
              >
                <span>Register Free</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* CO-BRANDED FOOTER */}
      <footer className="sch-dark-surface border-t border-white/10 bg-[#071122] pt-12 pb-28 text-slate-300 lg:pb-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
            {/* Brand & Campus Address */}
            <div className="space-y-4 md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="flex shrink-0 items-center rounded-lg bg-white px-2.5 py-1 shadow-sm">
                  <Image
                    src="/CityIASLOGO.png"
                    alt="City IAS Academy"
                    width={108}
                    height={30}
                    className="h-6 w-auto object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#f7b863] sm:text-sm">
                    Lukmaan IAS × City IAS
                  </p>
                  <p className="text-xs text-slate-300">
                    RCA Programme 2028–29
                  </p>
                </div>
              </div>

              <p className="max-w-[42ch] text-sm leading-relaxed text-slate-300">
                Now Delhi-standard UPSC coaching at Aligarh. Joint initiative for
                GS Foundation (Prelims + Mains) Residential Coaching.
              </p>

              <p className="flex items-start gap-2 text-sm text-slate-200">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#f7b863]"
                  aria-hidden="true"
                />
                <span>E-11 Ekta Nagar, Aligarh, Uttar Pradesh</span>
              </p>
            </div>

            {/* Admissions Helpline */}
            <div className="space-y-3 md:col-span-4">
              <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#f7b863]">
                Admissions &amp; Test Helpline
              </h2>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-1">
                <a
                  href="tel:+919654034293"
                  className="flex min-h-[48px] items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#f7b863]/50 hover:bg-white/10"
                >
                  <span className="flex items-center gap-3">
                    <Phone
                      className="h-4 w-4 shrink-0 text-[#f7b863]"
                      aria-hidden="true"
                    />
                    <span>+91 96540 34293</span>
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#f7b863]">
                    Lukmaan IAS
                  </span>
                </a>
                <a
                  href="tel:+918630703335"
                  className="flex min-h-[48px] items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#f7b863]/50 hover:bg-white/10"
                >
                  <span className="flex items-center gap-3">
                    <Phone
                      className="h-4 w-4 shrink-0 text-[#f7b863]"
                      aria-hidden="true"
                    />
                    <span>+91 86307 03335</span>
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                    City IAS
                  </span>
                </a>
                <a
                  href="mailto:cityiasacademy.aligarh@gmail.com"
                  className="flex min-h-[48px] min-w-0 items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#f7b863]/50 hover:bg-white/10 sm:col-span-2 md:col-span-1"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#f7b863]"
                    aria-hidden="true"
                  />
                  <span className="min-w-0 truncate">
                    cityiasacademy.aligarh@gmail.com
                  </span>
                </a>
              </div>
              <p className="text-xs text-slate-400">
                Offline Centres: Aligarh · Delhi · Lucknow
              </p>
            </div>

            {/* Navigation & Legal */}
            <div className="space-y-3 md:col-span-3">
              <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#f7b863]">
                Quick Links
              </h2>
              <nav
                aria-label="Footer links"
                className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm md:grid-cols-1"
              >
                <button
                  type="button"
                  onClick={() => scrollToForm()}
                  className="inline-flex min-h-[44px] items-center text-left font-semibold text-[#f7b863] hover:text-white"
                >
                  Register for Test
                </button>
                <Link
                  href="/"
                  className="inline-flex min-h-[44px] items-center text-slate-200 hover:text-white"
                >
                  City IAS Home
                </Link>
                <Link
                  href="/privacy-policy"
                  className="inline-flex min-h-[44px] items-center text-slate-200 hover:text-white"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms-conditions"
                  className="inline-flex min-h-[44px] items-center text-slate-200 hover:text-white"
                >
                  Terms &amp; Conditions
                </Link>
              </nav>
            </div>
          </div>

          {/* Bottom Legal & Dates Bar */}
          <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>
              &copy; {new Date().getFullYear()} Lukmaan IAS × City IAS Academy,
              Aligarh. All rights reserved.
            </p>
            <p className="font-mono text-slate-300">
              Test: 17 Jan 2027 · Batch: 23 Jan 2027
            </p>
          </div>
        </div>
      </footer>

      {/* STICKY MOBILE BOTTOM BAR (Only after scrolling past hero CTA, and hidden when form is in viewport) */}
      {hasScrolledPastHero && !isFormVisible && (
        <div className="sch-mobile-bar sch-dark-surface fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#091529]/95 px-4 pt-3 text-white shadow-2xl backdrop-blur-md lg:hidden">
          <div className="mx-auto flex max-w-md items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-xs font-extrabold text-[#f7b863]">
                17 Jan 2027 · Offline Test
              </p>
              <p className="truncate text-xs text-slate-200">
                30 Completely Free Seats
              </p>
            </div>
            <button
              type="button"
              onClick={() => scrollToForm()}
              className="inline-flex min-h-[48px] shrink-0 items-center gap-1.5 rounded-xl bg-[#e58d24] px-4 py-2.5 text-sm font-extrabold text-[#0c1b33] shadow-md hover:bg-[#d17a14]"
            >
              <span>Register Free</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
