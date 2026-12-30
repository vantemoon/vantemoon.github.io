"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About Me", href: "/about" },
  { label: "GitHub", href: "https://github.com/vantemoon" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sun-ruoxin-sylvia/",
  },
] as const;

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary navigation" className="site-nav">
      {navLinks.map((link) => {
        if (!link.href.startsWith("/")) {
          return (
            <a
              className="nav-link"
              href={link.href}
              key={link.label}
              rel="noreferrer"
              target="_blank"
            >
              {link.label}
            </a>
          );
        }

        const isActive =
          pathname === link.href ||
          (link.href !== "/" && pathname.startsWith(link.href));

        return (
          <Link
            aria-current={isActive ? "page" : undefined}
            className="nav-link"
            href={link.href}
            key={link.label}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
