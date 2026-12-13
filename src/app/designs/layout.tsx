import type { Metadata } from "next";

// The Designs page is a client component, so its title lives here.
export const metadata: Metadata = {
  title: "Selected Designs",
  description:
    "Selected UI designs by Muhamad Ilham for web and mobile: news, property, automotive and lifestyle products.",
};

export default function DesignsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
