import { HeaderBasisfonds } from "@/blocks/header-06";
import { PricingTussock } from "@/blocks/pricing-15";
import { PricingDeskside } from "@/blocks/pricing-02";
import { ComparisonTable } from "@/blocks/comparison-table";
import { FaqKoplamp } from "@/blocks/faq-06";
import { FooterEarshot } from "@/blocks/footer-11";

export default function PricingPage() {
  return (
    <>
      <HeaderBasisfonds />
      <main>
        <PricingTussock />
        <PricingDeskside />
        <ComparisonTable />
        <FaqKoplamp />
      </main>
      <FooterEarshot />
    </>
  );
}
