import TermsHeroSection from "@/components/terms/TermsHeroSection";
import TermsGlanceSection from "@/components/terms/TermsGlanceSection";
import TermsContentSection from "@/components/terms/TermsContentSection";
import TermsContactSection from "@/components/terms/TermsContactSection";

export const metadata = {
  title: "Terms & Conditions | Al Raheem Fashion",
  description:
    "Read the Al Raheem Fashion Terms and Conditions covering orders, payments, delivery, returns and use of our website.",
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <TermsHeroSection />
      <TermsGlanceSection />
      <TermsContentSection />
      <TermsContactSection />
    </>
  );
}