"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { EMAIL, SOCIALS } from "@/lib/contact";

export default function Contact() {
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Copying was blocked. The address is still visible to select.
    }
  };

  // The site is static, so the form opens a ready-written email instead of
  // sending the message itself.
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name"));
    const message = String(data.get("message"));
    const subject = encodeURIComponent(`Project enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  const field =
    "w-full rounded-xl border border-field-border bg-input-background px-4 py-3.5 text-[16px] font-normal outline-hidden transition-colors placeholder:text-body focus:border-foreground focus:ring-1 focus:ring-foreground";

  return (
    <section id="contact" className="py-24 md:py-36">
      <div className="mx-auto grid max-w-[1320px] grid-cols-12 gap-x-6 gap-y-12 px-5 md:px-10">
        <div className="col-span-12 min-w-0 lg:col-span-6">
          <span className="font-mono text-[14px] text-body">
            005 — Contact
          </span>
          <h2 className="mt-4 text-[clamp(2.75rem,8vw,5rem)] leading-[0.98] tracking-[-0.03em]">
            Have a project <em className="font-normal">worth doing?</em>
          </h2>
          <p className="mt-6 max-w-md text-[18px] leading-relaxed text-body">
            I&apos;m always open to discussing product design work or partnership
            opportunities. Tell me what you&apos;re building and where it&apos;s stuck.
          </p>

          <div className="mt-10 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <a
                href={`mailto:${EMAIL}`}
                className="flex min-h-11 min-w-0 items-center break-all font-display text-[clamp(1.125rem,5vw,1.375rem)] font-semibold underline-offset-4 hover:underline"
              >
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="flex size-11 shrink-0 items-center justify-center rounded-full border border-field-border transition-colors hover:border-foreground"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </button>
              <span role="status" className="text-[14px] text-muted-foreground">
                {copied && "Copied"}
              </span>
            </div>
            <a
              href="tel:+60126211240"
              className="flex min-h-11 w-fit items-center font-mono text-[16px] text-muted-foreground transition-colors hover:text-foreground"
            >
              +60 12-621 1240
            </a>
            <div className="flex gap-6">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center text-[15px] text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                >
                  {s.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <form
          onSubmit={submit}
          className="col-span-12 flex flex-col gap-4 self-start rounded-2xl border border-border bg-card p-6 md:p-8 lg:col-span-6"
        >
          <p className="text-[15px] text-body">Please fill in both fields.</p>
          <label className="flex flex-col gap-2 text-[14px] font-medium">
            Your name
            <input className={field} name="name" autoComplete="name" required />
          </label>
          <label className="flex flex-col gap-2 text-[14px] font-medium">
            Your message
            <textarea
              className={`${field} min-h-[180px] resize-y`}
              name="message"
              placeholder="What are you building, and where is it stuck?"
              required
            />
          </label>
          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-4 text-[16px] text-on-accent ring-1 ring-inset ring-on-accent/55 focus-visible:outline-foreground transition-transform active:scale-[0.98]"
          >
            Write the email
            <ArrowUpRight size={18} />
          </button>
          <p role="status" className="text-[15px] text-muted-foreground">
            {opened
              ? `Your email app should now be open with the message ready to send. If not, write to ${EMAIL}.`
              : "This opens your email app with the message filled in."}
          </p>
        </form>
      </div>
    </section>
  );
}
