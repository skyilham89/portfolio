import { ArrowUpRight, Pause, Play } from "lucide-react";

// Anything that moves by itself for more than five seconds needs a way to
// stop it, so the strip has a pause button as well as pausing on hover. The
// button also stops the changing word in the main heading.
export default function Marquee({
  words,
  paused,
  onToggle,
}: {
  words: string[];
  paused: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="group relative mt-16 overflow-hidden border-y border-border bg-ink py-4 md:mt-20">
      <div
        className="marquee flex w-max whitespace-nowrap group-hover:[animation-play-state:paused]"
        style={paused ? { animationPlayState: "paused" } : undefined}
      >
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex min-w-[100vw] justify-around">
            {words.map((word) => (
              <li
                key={word}
                className="flex items-center gap-10 pr-10 font-display text-[28px] font-normal italic text-paper md:text-[40px]"
              >
                {word}
                <ArrowUpRight className="text-accent" />
              </li>
            ))}
          </ul>
        ))}
      </div>
      <div className="absolute inset-y-0 right-0 flex items-center bg-gradient-to-l from-ink via-ink to-transparent pl-16 pr-5 motion-reduce:hidden md:pr-10">
        <button
          type="button"
          onClick={onToggle}
          aria-label={paused ? "Play moving text" : "Pause moving text"}
          className="flex size-11 items-center justify-center rounded-full border border-paper/50 text-paper transition-colors hover:bg-paper hover:text-ink"
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </div>
    </div>
  );
}
