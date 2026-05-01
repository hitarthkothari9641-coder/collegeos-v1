import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "College OS — Universal Institution Operating System",
  description:
    "A white-label, multi-tenant SaaS platform for managing academics, operations, communication, and digital presence for any educational institution.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-surface text-on-surface">
        {children}
      </body>
    </html>
  );
}
