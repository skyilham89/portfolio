import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import ScrollProgress from "@/components/ScrollProgress";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://skyilham89.github.io/portfolio/"),
  title: {
    default: "Muhamad Ilham | Senior UI/UX & Product Designer",
    template: "%s | Muhamad Ilham",
  },
  description:
    "Portfolio of Muhamad Ilham, a Kuala Lumpur-based Senior UI/UX and Product Designer: case studies and designs for web and mobile products, design systems and games.",
  openGraph: {
    type: "website",
    siteName: "Muhamad Ilham | UI/UX Designer",
    images: [
      {
        url: "/og/home.jpg",
        width: 1200,
        height: 630,
        alt: "Muhamad Ilham, senior UI/UX designer. Designing interfaces people actually feel.",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

// Runs before the first paint: uses the visitor's saved choice, or follows
// their device setting until they pick one.
const themeScript = `(function () {
  var media = matchMedia("(prefers-color-scheme: dark)");
  function saved() { try { return localStorage.getItem("theme"); } catch (e) { return null; } }
  function apply() {
    var theme = saved();
    if (theme !== "light" && theme !== "dark") theme = media.matches ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
  }
  apply();
  media.addEventListener("change", apply);
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} ${jetbrains.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <MotionProvider>
          <a
            href="#main"
            className="fixed left-4 top-4 z-[80] -translate-y-24 rounded-full bg-foreground px-5 py-3 text-[15px] text-background focus:translate-y-0"
          >
            Skip to content
          </a>
          <ScrollProgress />
          <Navigation />
          <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
