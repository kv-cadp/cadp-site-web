import Link from "next/link";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import { getUpcomingEvents } from "@/data/events";
import { RENTREE } from "@/data/rentree";
import { SITE } from "@/data/site";
import { formatEventDay, buildEventLocationLine } from "@/lib/format-event";
import { JsonLd } from "@/lib/structured-data";
import { CADP_CITY, CADP_ORG_NAME, CADP_POSTAL_CODE, CADP_STREET } from "@/data/org";

export default function UpcomingEvents() {
  const events = getUpcomingEvents();
  // Journées portes ouvertes à venir, déclarées aux moteurs de recherche
  const jpoJsonLd = events
    .filter((e) => e.category === "jpo" && e.date)
    .map((e) => ({
      "@context": "https://schema.org",
      "@type": "EducationEvent",
      name: `${e.title} du ${CADP_ORG_NAME}`,
      description: e.shortDescription,
      startDate: e.startTime ? `${e.date}T${e.startTime}:00+01:00` : e.date,
      ...(e.endTime ? { endDate: `${e.date}T${e.endTime}:00+01:00` } : {}),
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      isAccessibleForFree: true,
      location: {
        "@type": "Place",
        name: CADP_ORG_NAME,
        address: {
          "@type": "PostalAddress",
          streetAddress: CADP_STREET,
          postalCode: CADP_POSTAL_CODE,
          addressLocality: CADP_CITY,
          addressCountry: "FR",
        },
      },
      organizer: { "@id": "https://cadp.pro/#organization" },
    }));

  return (
    <section className="py-20 bg-white">
      {jpoJsonLd.map((data, i) => (
        <JsonLd key={i} data={data} />
      ))}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Encart rentrée */}
        <Link href={RENTREE.href}>
          <div className="bg-navy-deep rounded-xl p-6 mb-12 flex flex-col sm:flex-row items-center justify-between gap-4 hover:bg-navy-medium transition-colors group">
            <div>
              <p className="text-gold font-semibold text-xs uppercase tracking-wider mb-1">Rentrée septembre {RENTREE.annee}</p>
              <p className="text-white font-serif text-lg">{RENTREE.formations.length} formations en alternance. 12 places par promo, pas une de plus.</p>
              <p className="text-cream/60 text-sm mt-1">Les candidatures sont ouvertes.</p>
            </div>
            <span className="shrink-0 px-6 py-2.5 bg-gold text-navy-deep rounded-lg font-semibold text-sm group-hover:bg-gold-light transition-colors">
              Tout savoir →
            </span>
          </div>
        </Link>

        <SectionTitle subtitle="Rencontres, ateliers, immersions. On t'attend.">
          Prochains événements
        </SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((event) => {
            const dayMonth = event.date ? formatEventDay(event.date) : null;
            const locationLine = buildEventLocationLine(event.location, event.startTime, event.endTime);
            const inner = (
              <Card
                className={`flex gap-4 h-full ${event.href ? "border border-transparent hover:border-gold transition-colors" : ""}`}
              >
                <div className="shrink-0 bg-navy-deep text-center rounded-lg px-3 py-2 min-w-[60px] flex items-center justify-center">
                  {dayMonth ? (
                    <div>
                      <span className="block text-gold font-serif text-2xl leading-none">
                        {dayMonth.day}
                      </span>
                      <span className="block text-cream/70 text-xs font-semibold uppercase mt-1">
                        {dayMonth.month}
                      </span>
                    </div>
                  ) : (
                    <svg aria-hidden="true" focusable="false" className="size-7 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-navy-deep mb-1">{event.title}</h3>
                  <p className="text-navy-deep/70 text-xs font-medium mb-2">{locationLine}</p>
                  <p className="text-gray-mid text-sm leading-relaxed">{event.shortDescription}</p>
                  {event.category === "visite" && !event.href && (
                    <a
                      href={SITE.phoneHref}
                      className="inline-block mt-2 text-sm font-semibold text-navy-deep underline decoration-gold underline-offset-2"
                    >
                      Appeler le <span className="whitespace-nowrap">{SITE.phone}</span>
                    </a>
                  )}
                </div>
              </Card>
            );

            if (event.href) {
              return (
                <Link key={event.slug} href={event.href} className="block">
                  {inner}
                </Link>
              );
            }
            return <div key={event.slug}>{inner}</div>;
          })}
        </div>
      </div>
    </section>
  );
}
