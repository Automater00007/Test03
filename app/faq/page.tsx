import type { Metadata } from "next";
import EditorialNote from "@/components/EditorialNote";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import FaqAccordion from "@/components/FaqAccordion";
import { faqs, site } from "@/lib/content";
import { JsonLd, breadcrumb } from "@/lib/schema";
import { socialMeta } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers on rooms, facilities, direct booking, check-in and policies at Still Season by Defoy in Laddi, Pahalgam.",
  alternates: { canonical: "/faq" },
  ...socialMeta({
    title: "Questions, answered — Still Season",
    description:
      "Rooms, facilities, direct booking, check-in and policies at our Laddi, Pahalgam hotel — answered plainly by the team.",
    path: "/faq",
  }),
};

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumb([
            { name: "Home", path: "/", },
            { name: "FAQ", path: "/faq" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: f.link ? `${f.a} ${f.link.href}` : f.a,
              },
            })),
          },
        ]}
      />
      <PageHeader
        eyebrow="FAQ · Plain answers"
        title={
          <>
            Simple <em className="mark-sage">answers.</em>
          </>
        }
        intro="Answers about rooms, booking, check-in and the area."
        aside={
          <div className="flex items-end justify-between border-t border-line pt-5">
            <div>
              <p className="eyebrow text-ink/65">Still unsure?</p>
              <a href={site.phoneHref} className="link-line mt-1 block text-[0.95rem]">
                {site.phone}
              </a>
            </div>
            <a href={`mailto:${site.email}`} className="mb-1 font-mono text-[9px] uppercase tracking-[0.16em] text-ink/65">
              Email us
            </a>
          </div>
        }
      />

      <section className="shell pb-24 md:pb-32">
        <h2 className="sr-only">Frequently asked questions about Still Season</h2>
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <div className="md:sticky md:top-28" data-reveal="zoom">
              <p className="eyebrow text-ink/65">12 questions</p>
              <p className="mt-5 max-w-[22ch] text-[0.95rem] leading-[1.7] text-ink/70">
                The same answers we give on the phone. If yours isn’t here, ask us
                directly.
              </p>
              <Link href="/contact" className="btn mt-6 w-full justify-center">
                Ask the resort
              </Link>
            </div>
          </div>
          <div className="md:col-span-8 md:col-start-5" data-reveal="zoom" style={{ ["--reveal-delay" as string]: "90ms" }}>
            <FaqAccordion />
            <div className="mt-12 flex flex-wrap gap-6">
              <Link href="/policies" className="link-line font-mono text-[10px] uppercase tracking-[0.2em]">
                Full policies →
              </Link>
              <Link href="/stay" className="link-line font-mono text-[10px] uppercase tracking-[0.2em]">
                See the rooms →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <EditorialNote
        eyebrow="Before you arrive"
        title="A few things worth knowing"
        paragraphs={[
          "The answers we give on the phone. Check-in 2:00 PM, check-out 12:00 noon. Free cancellation up to 48 hours before arrival.",
          "Laddi, Pahalgam — about 95 km from Srinagar Airport, 1.5 to 2 hours by road. Transfers are available on request. Bring a photo ID.",
          "Betaab Valley, Aru Valley, the Lidder River and Pahalgam market are all within easy reach.",
          "If your question is not here, call or write to us directly. We would rather answer before you travel.",
        ]}
      />
    </>
  );
}
