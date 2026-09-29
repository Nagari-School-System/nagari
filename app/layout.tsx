import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Nagari — Building Better Schools",
    template: "%s | Nagari",
  },
  description:
    "Nagari is a school management platform designed to help schools organise their academic and administrative operations.",
  keywords: [
    "Nagari",
    "school management system",
    "school management software",
    "school administration",
    "education technology",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}