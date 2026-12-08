import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Free shadcn/ui Blocks & SaaS Starter — themes.dev (MIT)",
  description:
    "Open-source MIT shadcn/ui blocks and SaaS starter pages from themes.dev. Built with Tailwind CSS v4, React 19, and 4 primitive bases.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
