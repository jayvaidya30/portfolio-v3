import { SubPage } from "@/components/sub-page";
import { ExperienceSection } from "@/components/sections/experience";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Experience",
  description:
    "Work experience of Jay Vaidya — full stack and integrations engineering at Vyrix and Kharedo.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <SubPage
      title="Experience"
      description="Where I've worked and what I've shipped."
    >
      <ExperienceSection />
    </SubPage>
  );
}
