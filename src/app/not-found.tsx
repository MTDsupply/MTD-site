import Link from "next/link";
import { PostImage } from "@/components/PostImage";
import { post } from "@/data/posts";

/** 404 with photo 12 (addendum, section 4): "See you never." */
export default function NotFound() {
  const p = post("12");
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:py-20">
      <div className="grid gap-8 md:grid-cols-[2fr_3fr] md:items-center md:gap-14">
        {p ? <PostImage post={p} sizes="(min-width: 768px) 40vw, 100vw" priority /> : null}
        <div>
          <p className="t-label">404</p>
          <h1 className="t-section mt-3 max-w-[12ch]">This page made itself disappear.</h1>
          <p className="mt-5 max-w-[40ch] text-[17px] leading-[1.5]">Hopefully into the compost and not onto the lawn.</p>
          <div className="mt-7">
            <Link href="/" className="btn btn-primary btn-lg">
              Back home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
