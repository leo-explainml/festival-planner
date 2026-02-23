"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/lineup", label: "Lineup" },
  { href: "/group", label: "Group" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="border-b border-border sticky top-0 bg-background/80 backdrop-blur-md z-50">
      <div className="max-w-6xl mx-auto px-4 flex items-center h-14 gap-8">
        <Link href="/" className="font-bold text-accent text-lg tracking-tight">
          Coachella &apos;26
        </Link>
        <div className="flex gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                pathname === link.href
                  ? "bg-accent text-black"
                  : "text-foreground/70 hover:text-foreground hover:bg-card"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
