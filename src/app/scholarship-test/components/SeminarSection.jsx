import Image from "next/image";

// Mobile: 1 column, har photo apne aspect ratio me
// Tablet (sm): 2 columns, khadi photo 2 rows lekar tall dikhti hai
// Laptop/Desktop (lg): 4 columns, rows width ke saath scale hoti hain (fixed height nahi)
const photos = [
  { src: "/seminar/1.webp", alt: "Shawl presentation to guest", caption: null,
    cls: "aspect-[4/5] sm:aspect-auto sm:col-start-1 sm:row-start-1 sm:row-span-2 lg:col-start-1" },
  { src: "/seminar/2.webp", alt: "Welcome and introduction", caption: "Welcome and introduction",
    cls: "aspect-[16/10] sm:aspect-[4/3] lg:aspect-auto lg:col-start-2 lg:col-span-2 lg:row-start-1" },
  { src: "/seminar/3.webp", alt: "Interview Guidance Programme results", caption: "Interview Guidance Programme results",
    cls: "aspect-[4/3] lg:col-start-4 lg:row-start-1" },
  { src: "/seminar/4.webp", alt: "Guidance on UPSC preparation", caption: "Guidance on UPSC preparation",
    cls: "aspect-[4/3] lg:col-start-2 lg:row-start-2" },
  { src: "/seminar/5.webp", alt: "Seminar address", caption: "Seminar address",
    cls: "aspect-[4/3] lg:col-start-3 lg:row-start-2" },
  { src: "/seminar/6.webp", alt: "Interacting with aspirants", caption: "Interacting with aspirants",
    cls: "aspect-[4/3] sm:col-span-2 sm:aspect-[16/9] lg:col-span-1 lg:aspect-[4/3] lg:col-start-4 lg:row-start-2" },
];

const CONTAINER = "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8";

export default function SeminarSection() {
  return (
    <section className="border-t border-slate-200 bg-white py-12 sm:py-16">
      <div className={CONTAINER}>
        <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#9a4b00]">Seminar</p>
        <h2 className="mb-8 max-w-6xl text-2xl font-extrabold leading-snug tracking-tight text-[#0f1b3d] sm:text-4xl">
          City IAS Academy in association with Lukmaan IAS held a seminar on
          UPSC preparation &amp; GS Foundation at City IAS Academy
        </h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {photos.map((p) => (
            <figure
              key={p.src}
              className={`group relative m-0 overflow-hidden rounded-2xl bg-slate-200 shadow-[0_8px_24px_rgba(19,34,85,0.12)] ${p.cls}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {p.caption && (
                <figcaption className="absolute bottom-3 left-3 max-w-[calc(100%-24px)] rounded-full bg-[#0f1b3d] px-4 py-1.5 text-xs font-medium sm:text-[13px] leading-tight text-white">
                  {p.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}