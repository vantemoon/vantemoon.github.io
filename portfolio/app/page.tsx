import Image from "next/image";
import Link from "next/link";
import FeaturedPanels from "./components/FeaturedPanels";
import SiteHeader from "./components/SiteHeader";

export default function Home() {
  return (
    <main>
      <header className="hero">
        <SiteHeader />
        <h1>
          SYLVIA <br />
          SUN
        </h1>
        <div className="hero-photo">
          <Image
            alt="Sylvia in front of Tower Bridge at night, with black velvet roses woven into the sky"
            fetchPriority="high"
            fill
            loading="eager"
            src="/hero-night.webp"
          />
        </div>
        <div className="hero-copy">
          <p>
            I&apos;m a software engineer who enjoys bringing ideas to life
            through thoughtful design and technical problem-solving.
          </p>
          <div className="hero-actions">
            <Link className="link" href="/work">
              View My Work
            </Link>
            <Link className="link" href="/about">
              About Me
            </Link>
          </div>
        </div>
      </header>

      <section aria-labelledby="featured-title" className="featured scroll-reveal">
        <h2 id="featured-title">Featured</h2>
        <FeaturedPanels />
        <Link className="link featured-all" href="/work">
          View All Work
        </Link>
      </section>
    </main>
  );
}
