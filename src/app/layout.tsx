import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { Nav } from "@/components/nav";

export const metadata: Metadata = {
  title: "Coachella 2026 Planner",
  description: "Plan your Coachella 2026 weekend with friends",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <StoreProvider>
          <Nav />
          <main className="max-w-6xl mx-auto px-4 pb-12">{children}</main>
        </StoreProvider>
      </body>
    </html>
  );
}
