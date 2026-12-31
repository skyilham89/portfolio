"use client";

import { useEffect, useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

export type LightboxItem = {
  src: string | StaticImageData;
  title: string;
  caption?: string;
};

type Props = {
  items: LightboxItem[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
};

const controlClass =
  "flex size-11 shrink-0 items-center justify-center rounded-full border border-paper/25 text-paper transition-colors hover:bg-paper hover:text-ink";

// Uses a native modal <dialog>, which keeps keyboard focus inside, closes on
// Escape and returns focus to the thumbnail that opened it.
export default function Lightbox({ items, index, onIndexChange, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const item = items[index];
  const go = (step: number) => onIndexChange((index + step + items.length) % items.length);
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    stageRef.current?.scrollTo(0, 0);
  }, [index]);

  // Long page screenshots scroll at a readable size. Everything else is
  // scaled to fit the screen.
  const isTall = typeof item.src !== "string" && item.src.height > item.src.width * 1.6;

  return (
    <dialog
      ref={dialogRef}
      aria-label={item.title}
      onClose={onClose}
      onKeyDown={(e) => {
        if (items.length < 2) return;
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
      className="fixed inset-0 h-dvh max-h-none w-screen max-w-none bg-ink/95 text-paper backdrop:bg-transparent"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-4 px-5 py-4 md:px-10">
          <div className="min-w-0" aria-live="polite">
            <p className="line-clamp-2 font-display text-[18px] font-semibold leading-snug">{item.title}</p>
            {/* The caption may shorten on narrow screens; the count never does */}
            <p className="flex text-[15px] text-paper/80">
              {item.caption && <span className="truncate">{item.caption}</span>}
              {items.length > 1 && (
                <span className="shrink-0 whitespace-pre">
                  {item.caption && " · "}
                  {index + 1} of {items.length}
                </span>
              )}
            </p>
          </div>
          <div className="flex gap-2">
            {items.length > 1 && (
              <>
                <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={controlClass}>
                  <ArrowLeft size={18} />
                </button>
                <button type="button" onClick={() => go(1)} aria-label="Next image" className={controlClass}>
                  <ArrowRight size={18} />
                </button>
              </>
            )}
            <button type="button" onClick={close} aria-label="Close" className={controlClass}>
              <X size={18} />
            </button>
          </div>
        </div>

        <div
          ref={stageRef}
          tabIndex={isTall ? 0 : -1}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          onTouchStart={(e) => {
            touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
          }}
          onTouchEnd={(e) => {
            const start = touchStart.current;
            touchStart.current = null;
            if (!start || items.length < 2) return;
            const dx = e.changedTouches[0].clientX - start.x;
            const dy = e.changedTouches[0].clientY - start.y;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 2) go(dx < 0 ? 1 : -1);
          }}
          className={`min-h-0 flex-1 px-5 pb-6 md:px-10 ${
            isTall ? "overflow-y-auto overscroll-contain" : "flex items-center justify-center"
          }`}
        >
          <Image
            key={index}
            src={item.src}
            alt={item.title}
            {...(typeof item.src === "string" ? { width: 1600, height: 1000 } : {})}
            sizes="100vw"
            draggable={false}
            className={
              isTall
                ? "mx-auto h-auto w-full max-w-[720px] rounded-lg"
                : "max-h-full w-auto max-w-full rounded-lg object-contain"
            }
          />
        </div>
      </div>
    </dialog>
  );
}
