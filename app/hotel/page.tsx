import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import EditorialNote from "@/components/EditorialNote";
import SectionCurve from "@/components/ui/SectionCurve";
import CountUp from "@/components/ui/CountUp";
import { site } from "@/lib/content";
import { JsonLd, breadcrumb } from "@/lib/schema";
import { photo, photoQuality } from "@/lib/photos";
import { socialMeta } from "@/lib/seo";

export const metadata: Metadata = {
  title: "The Hotel, Pahalgam",
  description:
    "Still Season by Defoy — a boutique hotel in Laddi, Pahalgam, with 25 rooms across six categories. Facilities, dining and the story of the house.",
  alternates: { canonical: "/hotel" },
  ...socialMeta({
    title: "The Hotel — Still Season",
    description:
      "Twenty-five rooms across six categories, Aura Restaurant and a library bar in Laddi, Pahalgam. The story and the numbers.",
    path: "/hotel",
  }),
};

const amenities = [
  "Complimentary high-speed Wi-Fi",
  "24-hour front desk",
  "Daily housekeeping",
  "On-site self-parking",
  "Airport transfer on request",
  "Central heating",
  "Aura Restaurant & Cafe",
  "Library bar",
  "In-room safes",
];

const numbers = [
  { value: 25, suffix: "", k: "Rooms", note: "six categories" },
  { value: 6, suffix: "", k: "Categories", note: "Superior to Presidential" },
  { value: 1, suffix: "", k: "Dining", note: "Aura Restaurant & Cafe" },
  { value: 2130, suffix: " m", k: "Altitude", note: "Pahalgam valley" },
];

export default function HotelPage() {
  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/", },
          { name: "The Hotel", path: "/hotel" },
        ])}
      />
      <PageHeader
        image={photo("exterior")}
        imageQuality={photoQuality(photo("exterior"))}
        eyebrow="The hotel · Story and numbers"
        title={
          <>
            A house made for <em>pausing.</em>
          </>
        }
        intro="A boutique hotel in Laddi, Pahalgam — heritage character, carefully curated art, and hospitality that remembers your name."
        introUnderTitle
      />

      <section className="relative overflow-hidden bg-paper py-16 md:py-24" aria-labelledby="story-heading">
        <div className="shell">
          <div className="grid gap-10 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3" data-reveal="fade">
                <span className="block h-px w-10 bg-crimson" />
                <span className="eyebrow text-crimson">The story</span>
              </div>
              <h2
                id="story-heading"
                className="mt-5 max-w-[16ch] text-[clamp(2rem,3.4vw,3.4rem)] font-bold leading-[0.98] tracking-[-0.04em]"
                data-reveal="zoom"
              >
                Heritage character, <em className="text-clay">modern comfort.</em>
              </h2>
            </div>

            <div className="md:col-span-6 md:col-start-7">
              <p className="body-copy" data-reveal="fade">
                Heritage character with modern comfort. Each room is finished with curated art and warm materials.
              </p>
              <p
                className="mt-6 body-copy"
                data-reveal="fade"
                style={{ ["--reveal-delay" as string]: "120ms" }}
              >
                Twenty-five rooms across six categories, from Superior to the Presidential Room. Slow mornings, long dinners, and the mountains holding the rest of the day.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-paper-2 py-14 md:py-20" aria-label="The hotel in numbers">
        <SectionCurve tone="paper" variant={1} />
        <div className="shell">
          <div className="grid grid-cols-2 gap-y-10 md:grid-cols-4 md:gap-6">
            {numbers.map((f, i) => (
              <div
                key={f.k}
                className="md:border-l md:border-line md:pl-6 md:first:border-l-0 md:first:pl-0"
                data-reveal="card"
                style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
              >
                <p className="tabular font-display text-[clamp(2.4rem,4vw,3.8rem)] font-bold leading-none tracking-[-0.05em] text-crimson">
                  <CountUp value={f.value} suffix={f.suffix} />
                </p>
                <p className="mt-3 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-ink/70">
                  {f.k}
                </p>
                <p className="mt-1 text-[0.8rem] text-stone">{f.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate bg-paper py-16 md:py-24" aria-labelledby="amenities-heading">
        <SectionCurve tone="paper-2" variant={2} />
        <div className="shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex items-center gap-3" data-reveal="fade">
                <span className="block h-px w-10 bg-crimson" />
                <span className="eyebrow text-crimson">Part of every stay</span>
              </div>
              <h3
                id="amenities-heading"
                className="mt-5 text-[clamp(2rem,3.4vw,3.4rem)] font-bold leading-[1] tracking-[-0.04em]"
                data-reveal="zoom"
              >
                Small things, <em className="text-clay">already included.</em>
              </h3>
            </div>
            <p className="max-w-xs text-[0.9rem] leading-[1.7] text-ink/65" data-reveal="fade">
              Nothing here is an add-on. It is simply how the house runs.
            </p>
          </div>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {amenities.map((a, i) => (
              <li
                key={a}
                className="group flex items-center gap-3 border border-line bg-paper-2 px-4 py-3.5 text-[0.95rem] font-medium transition-colors duration-300 hover:border-crimson/40 hover:bg-ivory"
                data-reveal="fade"
                style={{ ["--reveal-delay" as string]: `${(i % 3) * 70}ms` }}
              >
                <span className="block h-1.5 w-1.5 rounded-full bg-crimson transition-transform duration-300 group-hover:scale-150" />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EditorialNote
        eyebrow="The house"
        title="A quiet address above the valley"
        paragraphs={[
          "Still Season sits at Laddi, a short drive from Pahalgam town, at roughly 2,130 metres. The house is built in timber and stone, with wide windows, deep balconies and lawns that open toward the pines and the river below.",
          "There are twenty-five rooms across six categories, from the Superior Room to the Presidential Room. Each is finished with warm materials and curated art; the higher categories add balconies, seating areas and valley views. Every stay includes fast Wi-Fi, central heating, daily housekeeping and access to the shared spaces.",
          "Aura Restaurant & Cafe serves breakfast, lunch and dinner, and the library bar is open for a drink before or after. Guests can swim in the open-air pool, walk the grounds, or simply sit with the mountains. The front desk is staffed around the clock; airport transfers can be arranged on request, and self-parking is available on site.",
          "Check-in is from 2:00 PM and check-out is at 12:00 noon. The team is happy to help with room choices, group stays and local advice — write to stillseason@defoy.in or call +91 95418 98817.",
        ]}
      />

      <section className="bg-paper pb-16 md:pb-24" aria-label="The house">
        <div className="shell">
          <div className="grid gap-4 sm:grid-cols-3">
            {["exterior", "facade", "lawn"].map((name, i) => (
              <figure
                key={name}
                className="relative aspect-[4/5] overflow-hidden rounded-xl bg-paper-2 sm:aspect-[4/3]"
                data-reveal="mask"
                style={{ ["--reveal-delay" as string]: `${i * 110}ms` }}
              >
                <Image
                  src={photo(name as Parameters<typeof photo>[0])}
                  alt={`Still Season — ${name}`}
                  title={`Still Season — ${name}`}
                  width={1600}
                  height={900}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  quality={photoQuality(photo(name as Parameters<typeof photo>[0]))}
                  className="absolute inset-0 h-full w-full reveal-media object-cover transition-transform duration-[900ms] ease-[var(--ease-out-expo)] hover:scale-[1.04]"
                />
                <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-deep/70 to-transparent p-4 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-ivory/90">
                  {name === "exterior" ? "The house" : name === "facade" ? "The facade" : "The view"}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-4" data-reveal="fade">
            <Link href="/contact" className="btn">
              Reserve directly
            </Link>
            <Link href="/stay" className="link-line text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-crimson">
              See the rooms →
            </Link>
            <a
              href={site.phoneHref}
              className="link-line ml-auto text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-stone hover:text-crimson"
            >
              {site.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
