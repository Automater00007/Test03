import type { Metadata } from "next";
import EditorialNote from "@/components/EditorialNote";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import SectionCurve from "@/components/ui/SectionCurve";
import { site } from "@/lib/content";
import { mapsHref } from "@/lib/utils";
import { JsonLd, breadcrumb } from "@/lib/schema";
import { socialMeta } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Location & Directions",
  description:
    "Find Still Season by Defoy in Laddi, Pahalgam, Kashmir 192401. Directions from Srinagar, exact coordinates and nearby destinations.",
  alternates: { canonical: "/location" },
  ...socialMeta({
    title: "Finding Still Season by Defoy",
    description:
      "Laddi, Pahalgam, Jammu and Kashmir 192401 — directions, coordinates and the destinations within easy reach.",
    path: "/location",
  }),
};

/** Destinations within easy reach of Laddi, Pahalgam. */
const destinations = [
  { name: "Betaab Valley", note: "Short drive · best in the early morning" },
  { name: "Aru Valley", note: "Half-day · meadows and trek starts" },
  { name: "Lidder River", note: "Close by · evening walks" },
  { name: "Pahalgam Main Market", note: "Short drive · shawls, saffron, dry fruit" },
  { name: "Chandanwari", note: "The Amarnath Yatra starting point" },
  { name: "Baisaran", note: "Pony rides through the pine meadows" },
];

export default function LocationPage() {
  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Location", path: "/location" },
        ])}
      />
      <PageHeader
        eyebrow="Location · Laddi, Pahalgam"
        title={
          <>
            At the end of <em className="mark-sage">the road.</em>
          </>
        }
        intro="Laddi is a quieter pocket of Pahalgam — close enough to the valley's famous places, far enough from the busy market stretch to hear yourself think."
        aside={
          <div className="flex items-end justify-between border-t border-line pt-5">
            <div>
              <p className="eyebrow text-ink/65">Coordinates</p>
              <p className="mt-1 font-mono text-[11px] tracking-tight">{site.coords}</p>
            </div>
            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line font-mono text-[10px] uppercase tracking-[0.2em]"
            >
              Open maps →
            </a>
          </div>
        }
      />

      <section className="relative isolate shell pb-14">
        <SectionCurve tone="paper" variant={0} />
        <div className="relative overflow-hidden border border-line bg-paper-2" data-reveal="zoom">
          <iframe
            title="Map showing Still Season in Laddi, Pahalgam"
            src={`https://www.google.com/maps?q=${site.coords.replace(/\s/g, "")}&z=14&output=embed`}
            className="h-[52svh] min-h-[380px] w-full grayscale-[0.85] contrast-[1.05]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="pointer-events-none absolute bottom-4 left-4 bg-paper px-4 py-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/65">
              Still Season by Defoy
            </p>
            <p className="mt-1 font-display text-[1.1rem] leading-none">Laddi · Pahalgam</p>
          </div>
        </div>
      </section>

      <section className="shell pb-20 md:pb-28">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.02]" data-reveal>
              Getting here is part of the <em className="text-clay">slowing.</em>
            </h2>
            <p className="body-copy mt-6" data-reveal style={{ ["--reveal-delay" as string]: "80ms" }}>
              Fly into Srinagar, then drive south through the valley past Anantnag.
              The road climbs gradually and the air changes. Airport transfers can
              be arranged on request — tell us your flight details before you arrive.
            </p>

            <div
              className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-6"
              data-reveal
              style={{ ["--reveal-delay" as string]: "140ms" }}
            >
              {[
                ["Airport", "Srinagar · 95 km"],
                ["Drive", "2.5 to 3 hours"],
                ["Elevation", "2,130 m"],
                ["Address", site.address],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="eyebrow text-ink/65">{k}</p>
                  <p className="mt-2 text-[0.95rem]">{v}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4" data-reveal style={{ ["--reveal-delay" as string]: "200ms" }}>
              <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="btn">
                Get directions
              </a>
              <a href={site.phoneHref} className="link-line self-center font-mono text-[10px] uppercase tracking-[0.2em]">
                Call the hotel →
              </a>
            </div>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <span className="eyebrow text-ink/65" data-reveal="fade">
              Destinations, all a short drive
            </span>
            <div className="mt-6">
              {destinations.map((d, i) => (
                <div
                  key={d.name}
                  className="group flex items-baseline justify-between gap-6 border-t border-line py-5 last:border-b"
                  data-reveal="zoom"
                  style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}
                >
                  <div className="flex items-baseline gap-5">
                    <span className="num text-ink/65">0{i + 1}</span>
                    <div>
                      <p className="font-display text-[clamp(1.3rem,2.2vw,1.9rem)] leading-tight transition-colors duration-500 group-hover:text-clay">
                        {d.name}
                      </p>
                      <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-ink/65">
                        {d.note}
                      </p>
                    </div>
                  </div>
                  <span className="text-ink/65">→</span>
                </div>
              ))}
            </div>

            <div className="mt-10 border border-line bg-paper-2 p-6" data-reveal="zoom">
              <p className="eyebrow text-ink/65">Direct contact</p>
              <div className="mt-4 space-y-3 text-[0.95rem]">
                <p>{site.address}</p>
                <a href={site.phoneHref} className="link-line block">
                  {site.phone}
                </a>
                <a href={`mailto:${site.email}`} className="link-line block">
                  {site.email}
                </a>
              </div>
              <Link href="/contact" className="btn mt-6 w-full justify-center">
                Reserve directly
              </Link>
            </div>
          </div>
        </div>
      </section>

      <EditorialNote
        eyebrow="The road in"
        title="Where the valley opens up"
        paragraphs={[
          "Still Season sits in Laddi, a quiet pocket of Pahalgam in the Anantnag district of Jammu and Kashmir. The hotel is set back from the busier market stretch, close enough to the Lidder River for an unhurried evening walk and a short drive from Betaab Valley.",
          "Most guests fly into Srinagar and drive south, past Pampore, Awantipora and Anantnag. It is roughly 95 km and two and a half to three hours by road, depending on traffic and weather. If you would rather not drive after a flight, ask us to arrange a pickup.",
          "The pin on this page is exact. If you are arriving by taxi, show the driver 'Laddi, Pahalgam' rather than just 'Pahalgam' — the area is spread out and the two are not the same stop. Chandanwari, the traditional starting point for the Amarnath Yatra, is also reachable from the same base.",
          "Weather changes quickly at this altitude. Summers are mild and green; winters are cold and quiet, with snow on the peaks above the valley. Bring a layer for the evening whatever the season, and leave room in the day for simply sitting outside.",
        ]}
      />
    </>
  );
}
