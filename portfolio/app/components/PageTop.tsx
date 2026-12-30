import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import SiteHeader from "./SiteHeader";

type PageTopProps = {
  title: string;
  fabric: string;
  fabricPosition?: string;
  variant: "work" | "about" | "case" | "message";
  beforeTitle?: ReactNode;
  children?: ReactNode;
};

// The top of every page except Home: a large heading beside fading fabric.
export default function PageTop({
  title,
  fabric,
  fabricPosition,
  variant,
  beforeTitle,
  children,
}: PageTopProps) {
  // The longest word decides how large the heading can be without being cut off.
  const longestWord = Math.max(...title.split(" ").map((word) => word.length));

  return (
    <header
      className={`page-top page-top-${variant}`}
      style={{ "--longest-word": longestWord } as CSSProperties}
    >
      <div aria-hidden="true" className="page-top-art">
        <Image
          alt=""
          fetchPriority="high"
          fill
          loading="eager"
          src={`/fabric/${fabric}.webp`}
          style={{ objectPosition: fabricPosition }}
        />
      </div>
      <SiteHeader />
      {beforeTitle}
      <h1>{title}</h1>
      {children}
    </header>
  );
}
