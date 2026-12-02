import type { Metadata } from "next";
import EditorialNote from "@/components/EditorialNote";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import GalleryGrid from "@/components/GalleryGrid";
import { gallery } from "@/lib/content";
import { JsonLd, breadcrumb } from "@/lib/schema";
import { socialMeta } from "@/lib/seo";

export const metadata: Metadata = {
  title: "The Photo Gallery",
  description:
    "Photographs of Still Season and the valley — timber architecture, pine forest, lawn and changing light.",
  alternates: { canonical: "/gallery" },
  ...socialMeta({
    title: "Photographs of Still Season",
    description:
      "Rooms, balconies, dining and mountain light at Still Season by Defoy, Laddi, Pahalgam.",
    path: "/gallery",
  }),
};

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/", },
          { name: "Gallery", path: "/gallery" },
        ])}
      />
      <PageHeader
        eyebrow="Gallery · The property"
        title={
          <>
            See the <em className="mark-sage">property.</em>
          </>
        }
        intro="Wooden facades, a stream in front, pine forest behind. The light changes every hour and never repeats itself. Twelve frames, one valley, and the light doing all the talking."
        aside={
          <div className="flex items-end justify-between border-t border-line pt-5">
            <p className="font-mono text-[9px] uppercase leading-[1.9] tracking-[0.16em] text-ink/65">
              Property photography
              <br />
              Laddi · Pahalgam · Kashmir
            </p>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/65">
              {gallery.length} frames
            </span>
          </div>
        }
      />

      <section className="shell pb-24 md:pb-32">
        <h2 className="sr-only">Photographs of Still Season and the valley</h2>
        <GalleryGrid />
      </section>

      <section className="border-t border-line py-14" data-reveal="zoom">
        <div className="shell flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <p className="max-w-[26ch] font-display text-[clamp(1.7rem,3vw,2.8rem)] leading-[1.05]" data-reveal>
            The photographs only get you halfway. The{" "}
            <em className="text-clay">sound</em> does the rest.
          </p>
          <div className="flex flex-wrap gap-6" data-reveal="zoom" style={{ ["--reveal-delay" as string]: "100ms" }}>
            <Link href="/contact" className="btn">
              Reserve directly
            </Link>
            <Link
              href="/stay"
              className="link-line self-center font-mono text-[10px] uppercase tracking-[0.2em]"
            >
              See the rooms →
            </Link>
          </div>
        </div>
      </section>

      <EditorialNote
        eyebrow="In frames"
        title="Reading the property in pictures"
        paragraphs={[
          "Rooms, balconies, dining and the light outside — photographed as they are.",
          "Most of the photographs here were taken in ordinary moments rather than styled sessions: a bed turned down, a table laid, the corridor before the house wakes.",
          "The house is timber and stone, with wide windows and deep balconies. Outside, the lawn runs toward the pines and the stream; in the colder months the light is low and blue, and in summer it stays on the valley until late.",
          "The light changes through the day, from soft morning to golden afternoon. Look closely and you will see the things that do not photograph as well as they feel: the grain of the floors, the weight of the doors, the quiet of the upper corridors.",
          "Some things do not fit in a photograph — the kahwa, the cool balcony air, the quiet. Rooms, restaurant and lounge are shown as they are used.",
          "If a frame raises a question — which room has the balcony, where the pool sits, what the view is from the dining room — the team is happy to answer before you book.",
          "The gallery is arranged by room and by hour rather than by category: the house in the morning, the dining room at dusk, the pool in the middle of the day. Take your time with it, and if you are planning a stay, use it to choose the room whose view you would like to wake up to.",
        ]}
      />
    </>
  );
}
