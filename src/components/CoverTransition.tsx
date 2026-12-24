/// <reference types="react/canary" />
import { ViewTransition } from "react";

// Gives a project's cover the same identity on every page, so the browser can
// grow the card image into the case study's main image and back again.
export default function CoverTransition({
  slug,
  children,
}: {
  slug: string;
  children: React.ReactNode;
}) {
  return (
    <ViewTransition name={`cover-${slug}`} share="morph" default="none">
      {children}
    </ViewTransition>
  );
}
