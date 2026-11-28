import schemaGraph from "@/data/schema-cadp.json";
import type { Formation } from "@/types/formation";

// Le graph complet pour la homepage (Organization + tous les Course)
export function generateFullGraphJsonLd() {
  return schemaGraph;
}

// Course individuel pour une page formation
export function generateCourseJsonLd(formation: Formation) {
  const graph = (schemaGraph as { "@graph": Record<string, unknown>[] })["@graph"];
  const course = graph.find(
    (item) => (item as { url?: string }).url === `https://cadp.pro/formations/${formation.slug}`
  );

  if (course) {
    return {
      "@context": "https://schema.org",
      ...course,
      provider: { "@id": "https://cadp.pro/#organization" },
    };
  }

  // Fallback si le cours n'est pas dans le graph
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `https://cadp.pro/formations/${formation.slug}#course`,
    name: `${formation.fullName} (${formation.code})`,
    description: formation.metaDescription,
    url: `https://cadp.pro/formations/${formation.slug}`,
    provider: { "@id": "https://cadp.pro/#organization" },
    timeRequired: formation.slug === "tp-advf" ? "P1Y" : "P2Y",
    educationalLevel: formation.slug === "tp-advf" ? "CAP" : "Bac+2",
    courseMode: "blended",
    inLanguage: "fr",
    isAccessibleForFree: true,
    maximumEnrollment: 12,
  };
}

// FAQ
/** Fil d'Ariane : Accueil, puis les étapes données (chemins relatifs). */
export function generateBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  const all = [{ name: "Accueil", path: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `https://cadp.pro${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function generateFAQJsonLd(faq: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

// Contact / LocalBusiness
export function generateContactJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": "https://cadp.pro/#organization",
    name: "Campus Alternance Drôme Provence",
    alternateName: "CADP",
    url: "https://cadp.pro",
    telephone: "+33475003456",
    email: "contact@cadp.pro",
    address: {
      "@type": "PostalAddress",
      streetAddress: "2 Boulevard Frédéric Mistral",
      addressLocality: "Pierrelatte",
      postalCode: "26700",
      addressRegion: "Drôme",
      addressCountry: "FR",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:30",
      closes: "17:00",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+33475003456",
      email: "contact@cadp.pro",
      contactType: "customer service",
      availableLanguage: "French",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 44.3537,
      longitude: 4.6977,
    },
  };
}

// WebApplication (outils interactifs)
export function generateWebApplicationJsonLd(
  name: string,
  description: string,
  url: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url: `https://cadp.pro${url}`,
    applicationCategory: "EducationalApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
    },
    provider: { "@id": "https://cadp.pro/#organization" },
  };
}

// Helper : date ISO courte → ISO 8601 avec fuseau Europe/Paris (9h = ouverture campus)
function toIso8601WithTz(dateISO: string): string {
  return `${dateISO}T09:00:00+02:00`;
}

// BlogPosting
export function generateBlogPostingJsonLd(article: {
  title: string;
  metaDescription: string;
  dateISO: string;
  updatedDateISO?: string;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.metaDescription,
    datePublished: toIso8601WithTz(article.dateISO),
    dateModified: toIso8601WithTz(article.updatedDateISO || article.dateISO),
    image: {
      "@type": "ImageObject",
      url: "https://cadp.pro/og-default.png",
      width: 1200,
      height: 630,
    },
    author: {
      "@type": "Person",
      name: "Kévin Vidard",
      jobTitle: "Responsable Pédagogique",
      url: "https://cadp.pro/equipe",
      worksFor: { "@id": "https://cadp.pro/#organization" },
    },
    publisher: { "@id": "https://cadp.pro/#organization" },
    mainEntityOfPage: `https://cadp.pro/blog/${article.slug}`,
    url: `https://cadp.pro/blog/${article.slug}`,
  };
}

// Composant JsonLd réutilisable
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
