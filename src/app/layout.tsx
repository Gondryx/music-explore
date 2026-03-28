import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Music Explore MVP",
  description: "Explore music by mood, style, and era",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
