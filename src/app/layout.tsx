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
  },
};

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
