import { SubPage } from "@/components/sub-page";
import { ProjectsSection } from "@/components/sections/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Things Jay Vaidya has built: realtime collaboration, fraud detection, and client websites.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <SubPage
      title="Projects"
      description="A few things I've designed, built, and shipped."
    >
      <ProjectsSection />
    </SubPage>
  );
}
