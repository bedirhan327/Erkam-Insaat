import { HeroServicesSlider } from "@/components/HeroServicesSlider";
import { ProjectsSlider } from "@/components/ProjectsSlider";
import { AboutPreview } from "@/components/AboutPreview";
import { ContactCta } from "@/components/ContactCta";

export default function HomePage() {
  return (
    <>
      <HeroServicesSlider />
      <ProjectsSlider />
      <AboutPreview />
      <ContactCta />
    </>
  );
}
