import { SubPage } from "@/components/sub-page";
import { HackathonsSection } from "@/components/sections/hackathons";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Hackathons",
  description:
    "Hackathons and education: RIFT'26, Gemini 3 / Google DeepMind, and BCS at Savitribai Phule Pune University.",
  path: "/hackathons",
});

export default function HackathonsPage() {
  return (
    <SubPage
      title="Hackathons"
      description="What I've hacked on and what I'm studying."
    >
      <HackathonsSection />
    </SubPage>
  );
}
