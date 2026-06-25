import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://northwind.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Northwind — The workspace for fast-moving teams",
    template: "%s · Northwind",
  },
  description:
    "Northwind is the all-in-one workspace that helps modern teams plan, build, and ship faster — analytics, automation, and collaboration in one place.",
  keywords: [
    "team workspace",
    "project management",
    "analytics",
    "automation",
    "collaboration",
    "SaaS",
  ],
  authors: [{ name: "Northwind" }],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Northwind",
    title: "Northwind — The workspace for fast-moving teams",
    description:
      "Plan, build, and ship faster with one workspace for analytics, automation, and collaboration.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Northwind — The workspace for fast-moving teams",
    description:
      "Plan, build, and ship faster with one workspace for analytics, automation, and collaboration.",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
