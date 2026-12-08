import { HeaderBasisfonds } from "@/blocks/header-06";
import { HeroFerrow } from "@/blocks/hero-09";
import { LogosAshgroveKerr } from "@/blocks/logos-02";
import { FeatureBestek } from "@/blocks/features-04";
import { TabsKandor } from "@/blocks/feature-tabs-03";
import { TestimonialsTerplijn } from "@/blocks/testimonials-08";
import { CtaInval } from "@/blocks/call-to-action-03";
import { FooterEarshot } from "@/blocks/footer-11";

export default function HomePage() {
  return (
    <>
      <HeaderBasisfonds />
      <main>
        <HeroFerrow />
        <LogosAshgroveKerr />
        <FeatureBestek />
        <TabsKandor />
        <TestimonialsTerplijn />
        <CtaInval />
      </main>
      <FooterEarshot />
    </>
  );
}
