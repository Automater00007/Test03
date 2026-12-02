import type { Metadata } from "next";
import EditorialNote from "@/components/EditorialNote";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { rooms, site } from "@/lib/content";
import { JsonLd, breadcrumb } from "@/lib/schema";
import RoomHero from "@/components/rooms/RoomHero";
import { socialMeta } from "@/lib/seo";
import { photoQuality } from "@/lib/photos";

const roomMeta: Record<string, string> = {
  "superior-room":
    "Superior Room at Still Season — a mountain-view room for two with a king bed and wide Himalayan windows.",
  "premium-balcony-room":
    "Premium Room with Balcony at Still Season — a king bed, private balcony, reading nook and work desk.",
  "executive-suite":
    "Executive Suite at Still Season — a separate seating area, work desk and rain shower for slow stays.",
};

export function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const room = rooms.find((r) => r.slug === slug);
  if (!room) return { title: "Room not found" };
  const description = roomMeta[room.slug] ?? room.description;
  const image = typeof room.image === "string" ? room.image : room.image.src;

  return {
    title: `${room.name}, Kashmir`,
    description,
    alternates: { canonical: `/stay/${room.slug}` },
    ...socialMeta({
      title: `${room.name} — Still Season, Kashmir`,
      description,
      path: `/stay/${room.slug}`,
      image,
      imageAlt: room.name,
    }),
  };
}

export default async function RoomPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = rooms.find((r) => r.slug === slug);
  if (!room) notFound();

  const others = rooms.filter((r) => r.slug !== room.slug);
  const waText = encodeURIComponent(
    `Hello Still Season, I would like to enquire about the ${room.name}.`,
  );

  return (
    <>
      <JsonLd
        data={[
          breadcrumb([
            { name: "Home", path: "/", },
            { name: "Stay", path: "/stay" },
            { name: room.name, path: `/stay/${room.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "HotelRoom",
            name: room.name,
            description: room.long,
            image: room.gallery,
            bed: { "@type": "BedDetails", typeOfBed: "King" },
            occupancy: { "@type": "QuantitativeValue", maxValue: 2, unitText: "guests" },
            amenityFeature: room.amenities.map((a) => ({
              "@type": "LocationFeatureSpecification",
              name: a,
              value: true,
            })),
            containedInPlace: {
              "@type": "LodgingBusiness",
              name: site.name,
              address: site.address,
            },
          },
        ]}
      />

      <RoomHero room={room} />

      <section className="shell py-14 md:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <span className="eyebrow text-ink/65" data-reveal>
              The room
            </span>
            <p
              className="mt-6 font-display text-[clamp(1.6rem,2.9vw,2.8rem)] leading-[1.18] tracking-[-0.03em]"
              data-reveal
              style={{ ["--reveal-delay" as string]: "70ms" }}
            >
              {room.long}
            </p>

            <div
              className="mt-12 grid gap-10 border-t border-line pt-8 sm:grid-cols-2"
              data-reveal
              style={{ ["--reveal-delay" as string]: "140ms" }}
            >
              <div>
                <h2 className="font-display text-[1.5rem]">Inside the {room.name}</h2>
                <ul className="mt-5 space-y-3">
                  {room.amenities.map((a) => (
                    <li key={a} className="flex items-baseline gap-3 border-b border-line pb-2.5 text-[0.93rem]">
                      <span className="h-1 w-1 shrink-0 translate-y-[-2px] bg-copper" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-display text-[1.5rem]">Good to know</h3>
                <dl className="mt-5 space-y-4">
                  {[
                    ["Check-in", "2:00 PM"],
                    ["Check-out", "12:00 noon"],
                    ["Advance", "50% to confirm"],
                    ["Cancellation", "See policy"],
                    ["Best for", room.bestFor],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-6 border-b border-line pb-2.5">
                      <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/65">
                        {k}
                      </dt>
                      <dd className="text-right text-[0.9rem]">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          <aside className="md:col-span-4 md:col-start-9">
            <div
              className="md:sticky md:top-28 border border-line bg-paper-2 p-6"
              data-reveal="zoom"
              style={{ ["--reveal-delay" as string]: "120ms" }}
            >
              <p className="eyebrow text-ink/65">Reserve directly</p>
              <p className="mt-4 font-display text-[1.5rem] leading-tight">Check dates with us.</p>
              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-ink/65">
                Availability confirmed on enquiry
              </p>

              <Link
                href={`/contact#room=${room.slug}`}
                className="btn mt-7 w-full justify-center"

              >
                Check availability
              </Link>
              <a
                href={`https://wa.me/${site.whatsapp}?text=${waText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-clay mt-3 w-full justify-center"

              >
                WhatsApp directly
              </a>

              <p className="mt-6 border-t border-line pt-4 text-[0.85rem] leading-relaxed text-ink/70">
                Direct booking. Your enquiry goes straight to the resort team.
              </p>
              <a href={site.phoneHref} className="link-line mt-4 inline-block font-mono text-[10px] uppercase tracking-[0.18em]">
                {site.phone}
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="shell pb-20">
        <span className="eyebrow text-ink/65" data-reveal="fade">
          The room, in frames
        </span>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {room.gallery.map((src, i) => (
            <div
              key={typeof src === "string" ? src + i : src.src + i}
              className={`relative overflow-hidden bg-paper-2 ${i === 0 ? "aspect-[4/5]" : "aspect-[4/5]"}`}
              data-reveal="zoom"
              style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
            >
              <Image
                src={src}
                alt={`${room.name} — view ${i + 1}`}
                title={`${room.name} — view ${i + 1}`}
                width={1600}
                height={2000}
                sizes="(min-width: 768px) 33vw, 100vw"
                quality={photoQuality(src)}
                className="absolute inset-0 h-full w-full reveal-media object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line py-16">
        <div className="shell">
          <span className="eyebrow text-ink/65" data-reveal="fade">
            Other rooms
          </span>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {others.map((other, i) => (
              <Link
                key={other.slug}
                href={`/stay/${other.slug}`}
                className="group flex items-center gap-6 border-t border-line pt-6"
                data-reveal="zoom"
                style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}
              >
                <div className="relative h-28 w-24 shrink-0 overflow-hidden bg-paper-2">
                  <Image
                    src={other.image}
                    alt={other.name}
                    title={other.name}
                    width={1600}
                    height={900}
                    sizes="96px"
                    quality={45}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                </div>
                <div className="flex-1">
                  <p className="eyebrow text-ink/65">{other.count}</p>
                  <h3 className="mt-2 font-display text-[1.6rem] leading-tight transition-colors group-hover:text-clay">
                    {other.name}
                  </h3>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/65">
                    {other.count} · Direct booking
                  </p>
                </div>
                <span className="text-2xl">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EditorialNote
        eyebrow={`The ${room.short} rooms`}
        title="Room for a slow morning"
        paragraphs={[
          room.long,
          `Best for ${room.bestFor.toLowerCase()}. ${room.count} in this category. Bed types and inclusions are confirmed with your booking.`,
          "Check-in is from 2:00 PM and check-out by 12:00 noon. Payment and cancellation terms are confirmed at the time of reservation.",
        ]}
      />

    </>
  );
}
