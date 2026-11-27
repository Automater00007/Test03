import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import SectionCurve from "@/components/ui/SectionCurve";
import RoomShowcase from "@/components/rooms/RoomShowcase";
import { JsonLd, breadcrumb } from "@/lib/schema";
import { rooms, site } from "@/lib/content";
import { socialMeta } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Rooms & Suites",
  description:
    "25 rooms across six categories at Still Season — from Superior Rooms to the Presidential Room with a jacuzzi.",
  alternates: { canonical: "/stay" },
  ...socialMeta({
    title: "Rooms & Suites — Still Season",
    description:
      "25 rooms across six categories, from a Superior Room to the Presidential Room with a jacuzzi. Enquire directly.",
    path: "/stay",
  }),
};

export default function StayPage() {
  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/", },
          { name: "Stay", path: "/stay" },
        ])}
      />
      <PageHeader
        eyebrow="Stay · 25 rooms"
        title={
          <>
            Twenty-five rooms.
            <br />
            Six ways to <em className="mark-sage">stay.</em>
          </>
        }
        intro="Seven Superior, eleven with balconies, three Executive Suites, two Executive Suites with balconies, one Family Room and one Presidential Room with a jacuzzi."
        aside={
          <div className="flex items-end justify-between border-t border-line pt-5">
            <div>
              <p className="eyebrow text-ink/65">Rooms</p>
              <p className="mt-1 font-display text-[1.15rem] leading-tight">25 rooms · six categories</p>
            </div>
            <Link href="/contact" className="link-line font-mono text-[10px] uppercase tracking-[0.2em]">
              Check dates →
            </Link>
          </div>
        }
      />
      <RoomShowcase />

      <section className="relative isolate overflow-hidden bg-forest py-16 text-paper md:py-20" data-reveal="zoom">
        <SectionCurve tone="paper" variant={0} />
        <div className="shell grid gap-10 md:grid-cols-12 md:items-center">
          <p className="font-display text-[clamp(1.8rem,3.4vw,3.2rem)] leading-[1.05] md:col-span-7" data-reveal>
            Not sure which room? Tell us who is coming and we will{" "}
            <em className="text-sand">place you properly.</em>
          </p>
          <div className="flex flex-wrap gap-4 md:col-span-5 md:justify-end" data-reveal="zoom" style={{ ["--reveal-delay" as string]: "100ms" }}>
            <Link href="/contact" className="btn border-paper/30 text-paper">
              Reserve directly
            </Link>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line self-center font-mono text-[10px] uppercase tracking-[0.2em] text-paper/70"
            >
              WhatsApp us →
            </a>
          </div>
        </div>
      </section>

      <section className="relative isolate shell py-16">
        <SectionCurve tone="deep" variant={1} />
        <div className="grid gap-8 md:grid-cols-3">
          {rooms.map((room, i) => (
            <div
              key={room.slug}
              className="border-t border-line pt-4"
              data-reveal="zoom"
              style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}
            >
              <p className="eyebrow text-ink/65">{room.count}</p>
              <p className="mt-2 text-[0.95rem]">{room.name}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
