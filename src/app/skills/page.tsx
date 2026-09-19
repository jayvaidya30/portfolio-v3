import { SubPage } from "@/components/sub-page";
import { SkillsSection } from "@/components/sections/skills";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Skills",
  description:
    "Languages, frameworks, and tools Jay Vaidya works with: TypeScript, React, Next.js, Node.js, AWS, Docker, and more.",
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <SubPage
      title="Skills"
      description="The languages, frameworks, and tools I reach for when building things."
    >
      <SkillsSection />
    </SubPage>
  );
}
