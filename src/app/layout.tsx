import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import InteractiveBackground from "@/components/InteractiveBackground";

const inter = Inter({
  variable: "--font-inter",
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
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <InteractiveBackground />
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
