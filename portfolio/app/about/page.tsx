import type { Metadata } from "next";
import MovieSlideshow from "../components/MovieSlideshow";
import PageTop from "../components/PageTop";
import TravelSlideshow from "../components/TravelSlideshow";

export const metadata: Metadata = {
  title: "About Me | Sylvia Sun",
  description:
    "Learn more about Sylvia Sun's background, publications, photography, and favorite movies.",
};

export default function AboutPage() {
  return (
    <main>
      <PageTop
        fabric="roses"
        fabricPosition="50% 0"
        title="About Me"
        variant="about"
      >
        <div className="about-body">
          <div className="about-bio">
            <p>
              Hi, I&apos;m Sylvia. I&apos;m a software engineer with a background in
              computer science, interactive media, and game development. I enjoy
              learning across disciplines and finding thoughtful ways to combine
              technical ideas with creative work.
            </p>
            <p>
              I&apos;ve lived and studied in Auckland, Singapore, Munich, and now
              Dallas. Moving between different places has deepened my love of
              travel and made me more open to new perspectives. I bring that
              curiosity into the way I approach problems and collaborate with
              others.
            </p>
            <p>
              In my free time, I enjoy taking photos, especially when I travel, and
              watching movies. Photography helps me slow down and notice small
              details, while movies let me experience different lives, places, and
              ways of seeing the world.
            </p>
          </div>
          <div className="about-resume">
            <div className="label">
              <h2>Resume</h2>
              <p>View or download my resume as a PDF.</p>
              <a
                className="link"
                href="/resume.pdf"
                rel="noopener noreferrer"
                target="_blank"
              >
                Open Resume PDF
              </a>
            </div>
          </div>
        </div>
      </PageTop>

      <section className="publications scroll-reveal">
        <h2>Selected Publications</h2>
        <ul>
          <li>
            <a
              className="publication-link"
              href="https://doi.org/10.1109/TALE66047.2025.11346631"
              rel="noreferrer"
              target="_blank"
            >
              GAGA: Game Asset Generative AI Pipeline
            </a>
            <span>IEEE TALE, 2025</span>
          </li>
          <li>
            <a
              className="publication-link"
              href="https://doi.org/10.1145/3737821.3749564"
              rel="noreferrer"
              target="_blank"
            >
              Progressive Sentences: Combining the Benefits of Word and
              Sentence Learning
            </a>
            <span>MobileHCI Adjunct, 2025</span>
          </li>
        </ul>
      </section>

      <TravelSlideshow />
      <MovieSlideshow />
    </main>
  );
}
