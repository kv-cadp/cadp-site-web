import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { POLES, getPole } from "@/data/poles";
import { createPageMetadata } from "@/lib/metadata";
import { JsonLd, generateBreadcrumbJsonLd } from "@/lib/structured-data";
import Button from "@/components/ui/Button";
import SectionTitle from "@/components/ui/SectionTitle";

export const dynamicParams = false;

export function generateStaticParams() {
  return POLES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const pole = getPole(slug);
  if (!pole) return {};
  return createPageMetadata({ title: pole.metaTitle, description: pole.metaDescription, path: `/poles/${slug}` });
}

export default async function PolePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pole = getPole(slug);
  if (!pole) notFound();
  const v = pole.vous;

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Formations du pôle ${pole.name}`,
    itemListElement: pole.formations.map((f, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `https://cadp.pro/formations/${f.slug}`,
      name: `${f.label} : ${f.fullName}`,
    })),
  };

  return (
    <article>
      <JsonLd data={generateBreadcrumbJsonLd([{ name: "Formations", path: "/formations" }, { name: pole.name, path: `/poles/${pole.slug}` }])} />
      <JsonLd data={itemList} />

      {/* HERO */}
      <section className="bg-navy-deep py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-gold font-semibold text-sm uppercase tracking-widest mb-6">
            Pôle {pole.name.toLowerCase()} en alternance à Pierrelatte
          </h1>
          <p className="font-serif text-3xl sm:text-4xl md:text-5xl text-white mb-6 leading-tight">{pole.accroche}</p>
          <p className="text-cream/80 text-lg max-w-2xl mx-auto leading-relaxed">{pole.intro}</p>
        </div>
      </section>

      {/* FORMATIONS DU PÔLE */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionTitle subtitle="Toutes en alternance, en promos de 12, financées par l'OPCO de l'entreprise.">
            Les formations du pôle
          </SectionTitle>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pole.formations.map((f) => (
              <li key={f.slug}>
                <Link
                  href={`/formations/${f.slug}`}
                  className="block h-full bg-cream rounded-xl p-6 border-l-4 border-gold hover:shadow-md transition-shadow"
                >
                  <span className="block font-semibold text-navy-deep text-lg">{f.label}</span>
                  <span className="block text-gray-mid text-sm mt-1">{f.fullName}</span>
                  <span className="flex flex-wrap gap-2 mt-4 text-xs font-semibold text-navy-deep">
                    <span className="px-3 py-1 bg-white rounded-full">{f.niveau}</span>
                    {f.aVenir && <span className="px-3 py-1 bg-white rounded-full">Rentrée 2027, date à venir, sous réserve d&apos;habilitation</span>}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* MÉTIERS ET EMPLOYEURS */}
      <section className="py-20 bg-cream">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h2 className="font-serif text-2xl text-navy-deep mb-4">Les métiers</h2>
            <ul className="space-y-2">
              {pole.metiers.map((m) => (
                <li key={m} className="flex gap-3 text-gray-dark">
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                  {m}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-2xl text-navy-deep mb-4">Qui recrute</h2>
            <p className="text-gray-mid leading-relaxed">{pole.employeurs}</p>
          </div>
        </div>
      </section>

      {/* PASSERELLES */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl text-navy-deep mb-4 text-center">Passer d&apos;une formation à l&apos;autre</h2>
          <p className="text-gray-mid leading-relaxed text-center">{pole.passerelles}</p>
        </div>
      </section>

      {/* ACCOMPAGNEMENT */}
      <section className="py-16 bg-cream">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl text-navy-deep mb-4">{v ? "Vous accompagner" : "On t'accompagne"}</h2>
          <p className="text-gray-mid leading-relaxed mb-6">
            {v
              ? "Recherche d'employeur, Alternance Dating, prêt d'ordinateur : nous vous suivons du premier contact au diplôme."
              : "Recherche d'employeur, Alternance Dating, prêt d'ordinateur : on te suit du premier contact au diplôme."}
          </p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold">
            <li><Link href="/parents" className="text-navy-deep underline decoration-gold decoration-2 underline-offset-4">Parents</Link></li>
            <li><Link href="/reconversion" className="text-navy-deep underline decoration-gold decoration-2 underline-offset-4">Reconversion</Link></li>
            <li><Link href="/handicap" className="text-navy-deep underline decoration-gold decoration-2 underline-offset-4">Handicap</Link></li>
            <li><Link href="/rentree" className="text-navy-deep underline decoration-gold decoration-2 underline-offset-4">Portes ouvertes et dates</Link></li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-navy-deep">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl md:text-3xl text-white mb-4">
            {v ? "Une formation de ce pôle vous intéresse ?" : "Une formation de ce pôle t'intéresse ?"}
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Button href="/candidater" variant="gold" className="px-8">Je candidate</Button>
            <Button href="/contact" variant="white-outline" className="px-8">Nous contacter</Button>
          </div>
        </div>
      </section>
    </article>
  );
}
