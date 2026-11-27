import Image from "next/image";
import type { Post } from "@/data/posts";

/**
 * One campaign photo, whole: a box of the photo's own ratio on paper with the
 * image contained inside it, so the poster line and the logo baked into the
 * picture are never cropped (addendum, section 1). No text or logo goes on top.
 */
export function PostImage({ post, sizes, priority = false, quality, className = "", style }: { post: Post; sizes: string; priority?: boolean; quality?: 65 | 75 | 90; className?: string; style?: React.CSSProperties }) {
  return (
    <figure className={`relative overflow-hidden bg-paper ${className}`} style={{ aspectRatio: post.ratio.replace("/", " / "), ...style }}>
      <Image src={post.src} alt={post.alt} fill sizes={sizes} priority={priority} fetchPriority={priority ? "high" : undefined} quality={quality} className="object-contain" />
    </figure>
  );
}
