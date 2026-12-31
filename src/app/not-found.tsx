import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80vh] max-w-[1320px] flex-col items-start justify-center px-5 py-32 md:px-10">
      <p className="font-mono text-[14px] text-muted-foreground">404</p>
      <h1 className="mt-4">
        This page <em className="font-normal">wandered off.</em>
      </h1>
      <p className="mt-6 max-w-md text-[18px] text-body">
        The link may be old or mistyped. These will get you back on track.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="flex min-h-12 items-center rounded-full bg-accent px-6 text-[15px] text-on-accent ring-1 ring-inset ring-on-accent/55 focus-visible:outline-foreground"
        >
          Go to the home page
        </Link>
        <Link
          href="/case-studies"
          className="flex min-h-12 items-center rounded-full border border-foreground px-6 text-[15px] transition-colors hover:bg-accent hover:text-on-accent focus-visible:outline-foreground"
        >
          See case studies
        </Link>
      </div>
    </section>
  );
}
