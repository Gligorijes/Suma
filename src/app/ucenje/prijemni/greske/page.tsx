import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ListChecks } from "lucide-react";
import { PrijemniErrors } from "@/components/prijemni-errors";
import { PRIJEMNI_ERRORS_HREF } from "@/lib/prijemni";
import { OG_IMAGE, SITE_NAME, absoluteUrl } from "@/lib/site";

const TITLE = "Beležnik grešaka — prijemni za FTN i PMF";
const DESCRIPTION =
  "Beležnik grešaka za prijemni iz matematike: svaki netačan ili neodgovoren zadatak iz tematskih zbirki i simulacija sa tačnim odgovorom, objašnjenjem i postupkom korak po korak.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["beležnik grešaka", "prijemni matematika", "prijemni FTN", "prijemni PMF", "analiza grešaka", "generalno učenje"],
  alternates: { canonical: PRIJEMNI_ERRORS_HREF },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${TITLE} · Suma`,
    description: DESCRIPTION,
    url: PRIJEMNI_ERRORS_HREF,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} · Suma`,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function PrijemniErrorsPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: TITLE,
        description: DESCRIPTION,
        url: absoluteUrl(PRIJEMNI_ERRORS_HREF),
        inLanguage: "sr",
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: absoluteUrl("/") },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Generalno učenje", item: absoluteUrl("/ucenje") },
          { "@type": "ListItem", position: 3, name: "Prijemni", item: absoluteUrl("/ucenje/prijemni") },
          { "@type": "ListItem", position: 4, name: "Beležnik grešaka", item: absoluteUrl(PRIJEMNI_ERRORS_HREF) },
        ],
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />

      {/* Hero */}
      <section className="bg-grid relative overflow-hidden border-b-2 border-ink">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-coral-soft blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-6 sm:px-6 sm:pb-12 sm:pt-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-soft"
          >
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/ucenje" className="hover:text-ink">
              Generalno učenje
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/ucenje/prijemni" className="hover:text-ink">
              Prijemni
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink" aria-current="page">
              Beležnik grešaka
            </span>
          </nav>

          <div className="mt-8 max-w-3xl">
            <p className="eyebrow text-ink-soft">
              <span className="eyebrow-dot bg-coral" aria-hidden="true" />
              Prijemni · Analiza grešaka
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.3rem,6.5vw,3.6rem)] font-extrabold leading-[0.98] tracking-[-0.05em] text-ink">
              Beležnik grešaka.
            </h1>
            <p className="mt-4 max-w-2xl text-[1.06rem] leading-relaxed text-ink-soft">
              Najbrži put do višeg skora vodi kroz greške koje se ponavljaju. Svaki netačan ili neodgovoren zadatak iz
              tematskih zbirki i simulacija automatski se beleži ovde — sa tačnim odgovorom, objašnjenjem i postupkom
              korak po korak. Označi grešku kao rešenu kada je savladaš.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="chip border-ink bg-cream">automatsko beleženje</span>
              <span className="chip border-ink bg-cream">tačan odgovor + postupak</span>
              <span className="chip border-ink bg-cream">označavanje kao rešeno</span>
              <span className="chip border-ink bg-cream">čuva se lokalno</span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b-2 border-ink bg-paper py-10 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="hard-sm grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-ink bg-coral-soft" aria-hidden="true">
                <ListChecks size={20} strokeWidth={2.5} />
              </span>
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-soft">Prijemni · beležnik</p>
                <h2 className="font-display text-[1.65rem] font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-[1.9rem]">
                  Greške za ponavljanje
                </h2>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/ucenje/prijemni#oblasti" className="btn btn-secondary">
                Tematske zbirke
                <ArrowRight size={16} strokeWidth={2.6} aria-hidden="true" />
              </Link>
              <Link href="/ucenje/prijemni" className="btn btn-secondary">
                <ArrowLeft size={16} strokeWidth={2.6} aria-hidden="true" />
                Prijemni
              </Link>
            </div>
          </div>

          <PrijemniErrors />

          <p className="mt-6 text-center text-xs leading-relaxed text-ink-soft">
            Beležnik se čuva samo u ovom pregledaču (ključ{" "}
            <code className="rounded bg-paper-deep px-1.5 py-0.5 font-mono text-[10px] text-ink">suma.prijemni.v1</code>) i ne
            utiče na XP u kursu ni na napredak Gradiva.
          </p>
        </div>
      </section>
    </main>
  );
}
