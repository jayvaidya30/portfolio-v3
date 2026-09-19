import { posts } from "@/lib/data";

export { alt, contentType, default, size } from "./opengraph-image";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}
