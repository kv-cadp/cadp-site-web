import HeroSection from "@/components/home/HeroSection";
import OrientationSection from "@/components/home/OrientationSection";
import KeyFigures from "@/components/home/KeyFigures";
import ResultatsPromo from "@/components/home/ResultatsPromo";
import FormationsOverview from "@/components/home/FormationsOverview";
import PartenariatIfir from "@/components/home/PartenariatIfir";
import Testimonials from "@/components/home/Testimonials";
import UpcomingEvents from "@/components/home/UpcomingEvents";
import HomeFaq, { HOME_FAQ } from "@/components/home/HomeFaq";
import { JsonLd, generateFullGraphJsonLd, generateFAQJsonLd } from "@/lib/structured-data";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: {
    absolute: "CADP Pierrelatte : BTS en alternance, du CAP au Bac+3",
  },
  description:
    "Alternance à Pierrelatte : 6 BTS dont l'AMRH en 2027, Bachelor RQSE, TP ADVF. CAP et titres pro : rentrée 2027, date à venir, sous réserve d'habilitation.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={generateFullGraphJsonLd()} />
      <JsonLd data={generateFAQJsonLd(HOME_FAQ)} />
      <HeroSection />
      <OrientationSection />
      <KeyFigures />
      <ResultatsPromo />
      <FormationsOverview />
      <PartenariatIfir />
      <HomeFaq />
      <Testimonials />
      <UpcomingEvents />
    </>
  );
}
