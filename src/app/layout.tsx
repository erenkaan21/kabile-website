import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BU KABILE - Authentic Italian Restaurant",
  description: "Made by Italians. Enjoyed by Everyone. Experience authentic Italian cuisine with the finest ingredients and traditional recipes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@300;400;500;600;700&family=Caesar+Dressing&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
