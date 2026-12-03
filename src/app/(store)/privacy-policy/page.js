import PrivacyContactSection from "@/components/privacy/Privacycontactsection";
import PrivacyContentSection from "@/components/privacy/Privacycontentsection";
import PrivacyGlanceSection from "@/components/privacy/Privacyglancesection";
import PrivacyHeroSection from "@/components/privacy/Privacyherosection";


export const metadata = {
  title: "Privacy Policy | Al Raheem Fashion",
  description:
    "Learn what personal information Al Raheem Fashion collects, how we use and protect it, and the choices you have.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PrivacyHeroSection />
      <PrivacyGlanceSection />
      <PrivacyContentSection />
      <PrivacyContactSection />
    </>
  );
}