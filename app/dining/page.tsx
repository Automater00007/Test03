import type { Metadata } from "next";
import EditorialNote from "@/components/EditorialNote";
import Link from "next/link";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import SectionCurve from "@/components/ui/SectionCurve";
import { site } from "@/lib/content";
import { JsonLd, breadcrumb } from "@/lib/schema";
import { photo } from "@/lib/photos";
import { socialMeta } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Dining at the House",
  description:
    "Aura Restaurant & Cafe and a library bar at Still Season by Defoy, Laddi, Pahalgam — local and international cooking, served unhurried.",
  alternates: { canonical: "/dining" },
  ...socialMeta({
    title: "Dining at Still Season",
    description:
      "Aura Restaurant & Cafe, plus the Library Bar — local and international cuisine in a setting made for slowing down.",
    path: "/dining",
  }),
};

// Indicative meal service only — the hotel has not published exact hours.
const timings = [
  { meal: "Breakfast", time: "7:30 – 10:30" },
  { meal: "Lunch", time: "12:00 – 15:00" },
  { meal: "Dinner", time: "19:00 – 22:30" },
];

export default function DiningPage() {
  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/", },
          { name: "Dining", path: "/dining" },
        ])}
      />
      <PageHeader
        image={photo("restaurant")}
        fullViewport
        eyebrow="Dining · The house kitchen"
        title={
          <>
            Aura, and the art of <em>dining slowly.</em>
          </>
        }
        intro="Aura Restaurant & Cafe serves local and international dishes in a setting made for unhurried meals. The Library Bar is there for a quieter evening."
      />

      <section className="relative bg-paper py-16 md:py-24" aria-labelledby="dining-details">
        <div className="shell">
          <div className="grid gap-10 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3" data-reveal="fade">
                <span className="block h-px w-10 bg-crimson" />
                <span className="eyebrow text-crimson">Timings</span>
              </div>
              <h2
                id="dining-details"
                className="mt-5 text-[clamp(1.9rem,3.2vw,3.2rem)] font-bold leading-[1] tracking-[-0.04em]"
                data-reveal="zoom"
              >
                Good food, <em className="text-clay">at your pace.</em>
              </h2>
              <ul className="mt-8 divide-y divide-line border-y border-line">
                {timings.map((t, i) => (
                  <li
                    key={t.meal}
                    className="flex items-baseline justify-between gap-4 py-4"
                    data-reveal="fade"
                    style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
                  >
                    <span className="text-[1.05rem] font-semibold">{t.meal}</span>
                    <span className="tabular text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ink/70">
                      {t.time}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[0.78rem] leading-[1.7] text-ink/60">
                Indicative service times. The kitchen confirms exact hours on arrival.
              </p>
            </div>

            <div className="md:col-span-6 md:col-start-7">
              <div className="flex items-center gap-3" data-reveal="fade">
                <span className="block h-px w-10 bg-crimson" />
                <span className="eyebrow text-crimson">The cooking</span>
              </div>
              <p className="mt-6 max-w-[46ch] text-[1rem] leading-[1.75] text-ink/75" data-reveal="fade">
                Aura Restaurant & Cafe focuses on freshly prepared, locally
                sourced dishes alongside familiar international favourites.
                Reservations are recommended, especially in peak season.
              </p>
              <p
                className="mt-5 max-w-[44ch] text-[0.92rem] leading-[1.7] text-ink/75"
                data-reveal="fade"
                style={{ ["--reveal-delay" as string]: "120ms" }}
              >
                The Scholar's Retreat — a literary lounge — is opening soon
                alongside the Library Cafe. Ask the team what is on when you stay.
              </p>
              <div className="mt-9 flex flex-wrap gap-4" data-reveal="fade">
                <Link href="/contact" className="btn">
                  Reserve a room
                </Link>
                <a
                  href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello Still Season, I would like to ask about dining.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost border-line hover:border-crimson"
                >
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative isolate bg-paper-2 py-14 md:py-20" aria-label="The dining room">
        <SectionCurve tone="paper" variant={2} />
        <div className="shell">
          <div className="grid gap-4 sm:grid-cols-3">
            {["restaurant", "restaurant-2", "breakfast"].map((name, i) => (
              <figure
                key={name}
                className="relative aspect-[4/5] overflow-hidden rounded-xl bg-paper sm:aspect-[4/3]"
                data-reveal="mask"
                style={{ ["--reveal-delay" as string]: `${i * 110}ms` }}
              >
                <Image
                  src={photo(name as Parameters<typeof photo>[0])}
                  alt={`The ${name} at Still Season`}
                  title={`The ${name} at Still Season`}
                  width={1600}
                  height={900}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="absolute inset-0 h-full w-full reveal-media object-cover transition-transform duration-[900ms] ease-[var(--ease-out-expo)] hover:scale-[1.04]"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <EditorialNote
        eyebrow="At the table"
        title="Aura, and a quieter bar"
        paragraphs={[
          "Aura Restaurant & Cafe is the house restaurant at Still Season by Defoy. The menu moves between local Kashmiri dishes and international favourites, built around what is fresh and prepared with care rather than speed. It is a place for a long breakfast before a drive to Betaab Valley, or dinner when the valley has gone quiet.",
          "For a lighter evening, the Library Bar offers a quieter alternative — a drink and a book rather than a full sit-down dinner. The Scholar's Retreat literary lounge is opening soon. Reservations and dietary requirements are best shared with the team when you book.",
        ]}
      />
    </>
  );
}
