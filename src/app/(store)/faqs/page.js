import FaqExplorerSection from "@/components/faqs/Faqexplorersection";
import FaqHelpSection from "@/components/faqs/Faqhelpsection";
import FaqHeroSection from "@/components/faqs/Faqherosection";

export const metadata = {
  title: "FAQs | Al Raheem Fashion",
  description:
    "Find answers about delivery, payments, returns, exchanges and your account at Al Raheem Fashion. Support is available 24/7.",
};

export default function FaqsPage() {
  return (
    <>
      <FaqHeroSection />
      <FaqExplorerSection />
      <FaqHelpSection />
    </>
  );
}