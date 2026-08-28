import { HeroServicesSlider } from "@/components/HeroServicesSlider";
import { ProjectsSlider } from "@/components/ProjectsSlider";
import { PromoShowreel } from "@/components/PromoShowreel";
import { ContactCta } from "@/components/ContactCta";

export default function HomePage() {
  return (
    <>
      <HeroServicesSlider />
      <ProjectsSlider />
      <PromoShowreel variant="home" />
      <ContactCta />
    </>
  );
}
