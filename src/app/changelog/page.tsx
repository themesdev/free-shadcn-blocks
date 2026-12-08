import { HeaderBasisfonds } from "@/blocks/header-06";
import { ChangelogList } from "@/blocks/changelog-01";
import { ContactForm } from "@/blocks/contact-form";
import { FooterEarshot } from "@/blocks/footer-11";

export default function ChangelogPage() {
  return (
    <>
      <HeaderBasisfonds />
      <main>
        <ChangelogList />
        <ContactForm />
      </main>
      <FooterEarshot />
    </>
  );
}
