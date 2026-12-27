import Image from "next/image";

// ---- Content (poster se): yaha se text/date badlo ----
const seminar = {
  badge: "Free Seminar",
  title: "UPSC",
  titleAccent: "Strategy",
  subtitle: "How to start right and crack the Civil Services",
  note: "Plus orientation for the",
  hashtag: "#Aligarh30",
  noteEnd: "scholarship test on 17 January",
  speaker: {
    name: "S. Ansari",
    role: "Director, Lukmaan IAS (Delhi)",
    photo: "/seminar/speaker.jpg", // public/seminar/speaker.webp
    points: [
      "Guiding UPSC aspirants since 2011",
      "Lukmaan IAS: 1850+ successful candidates, top-10 ranks",
    ],
  },
  details: [
    { label: "Date", value: "10 Jan 2027", sub: "Sunday" },
    { label: "Time", value: "11:00 AM", sub: "Free entry" },
    { label: "Venue", value: "City IAS Academy", sub: "E-11 Ekta Nagar, Aligarh" },
  ],
  learn: [
    "The three UPSC stages and syllabus, decoded",
    "A 12-month plan for beginners",
    "Reading, notes, tests and answer writing",
    "#Aligarh30 test: pattern, preparation, tips",
  ],
  ctaText: "Register Now",
  ctaHref: "https://forms.gle/3wXCQTthvDsFsBG79", // apne form / scholarship test link se badlo
};

// Baaki sections wala same container
const CONTAINER = "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8";

export default function UpscStrategySection() {
  const s = seminar;

  return (
    <section className="bg-white py-10 sm:py-14">
      <div className={CONTAINER}>
        <div className="rounded-3xl bg-[#101f3c] px-4 py-8 text-white shadow-[0_20px_50px_rgba(16,31,60,0.25)] sm:px-8 sm:py-10 lg:px-10">
          {/* Heading */}
          <div className="text-center">
            <span className="inline-block rounded-full border border-[#e58a1f]/50 bg-[#e58a1f]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f0a040]">
              {s.badge}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              {s.title} <span className="text-[#f0a040]">{s.titleAccent}</span>
            </h2>
            <p className="mt-3 text-base font-semibold text-white sm:text-xl">{s.subtitle}</p>
            <p className="mt-3 text-sm text-white/70">
              {s.note} <span className="font-bold text-[#f0a040]">{s.hashtag}</span> {s.noteEnd}
            </p>
          </div>

          {/* Speaker (left) + Date/Time/Venue (right) */}
          <div className="mt-8 grid gap-4 md:grid-cols-2">
          {/* Speaker card */}
          <div className="flex flex-col items-center gap-5 rounded-2xl bg-[#faf7f0] p-5 text-center text-[#101f3c] sm:flex-row sm:p-6 sm:text-left">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-4 border-[#e58a1f] sm:h-28 sm:w-28">
              <Image src={s.speaker.photo} alt={s.speaker.name} fill sizes="112px" className="object-cover" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9a4b00]">Speaker</p>
              <h3 className="text-2xl font-extrabold leading-tight sm:text-3xl">{s.speaker.name}</h3>
              <p className="mt-2 text-sm font-bold sm:text-base">{s.speaker.role}</p>
              <ul className="mt-2 space-y-1 text-sm text-slate-600">
                {s.speaker.points.map((pt) => (
                  <li key={pt} className="flex gap-2 text-left">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#e58a1f]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Date / Time / Venue */}
          <div className="flex flex-col overflow-hidden rounded-2xl bg-[#e58a1f] text-[#101f3c]">
            {s.details.map((d, i) => (
              <div
                key={d.label}
                className={`flex flex-1 flex-col items-center justify-center px-4 py-4 text-center ${
                  i !== 0 ? "border-t border-[#101f3c]/20" : ""
                }`}
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#101f3c]/70">{d.label}</p>
                <p className="font-mono text-xl font-extrabold leading-tight sm:text-2xl">{d.value}</p>
                <p className="text-xs font-medium text-[#101f3c]/80">{d.sub}</p>
              </div>
            ))}
          </div>
          </div>

          {/* What you will learn */}
          <p className="mt-8 text-center text-[11px] font-bold uppercase tracking-[0.18em] text-[#f0a040]">
            What you will learn
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {s.learn.map((item, i) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-4 py-3.5"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e58a1f] font-mono text-xs font-bold text-[#101f3c]">
                  {i + 1}
                </span>
                <span className="text-sm font-semibold">{item}</span>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="mt-7 text-center">
            <a
              href={s.ctaHref} 
              target="_blank"
              className="inline-flex items-center gap-2 rounded-2xl bg-[#e58a1f] px-8 py-3.5 text-sm font-bold text-[#101f3c] shadow-lg shadow-black/20 transition hover:bg-[#f0982f]"
            >
              {s.ctaText} <span aria-hidden>&rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}