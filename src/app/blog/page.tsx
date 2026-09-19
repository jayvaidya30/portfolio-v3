import { SubPage } from "@/components/sub-page";
import { BlogSection } from "@/components/sections/blog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Blog",
  description:
    "Notes on Next.js, Node.js, Docker, AWS, and realtime systems by Jay Vaidya.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <SubPage
      title="Blog"
      description="Notes on shipping production web apps: Next.js, performance, Docker, and realtime systems."
    >
      <BlogSection preview={false} />
    </SubPage>
  );
}
