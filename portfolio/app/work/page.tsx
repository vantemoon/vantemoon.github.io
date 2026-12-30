import type { Metadata } from "next";
import PageTop from "../components/PageTop";
import WorkGallery from "../components/WorkGallery";

export const metadata: Metadata = {
  title: "Work | Sylvia Sun",
  description:
    "Projects by Sylvia Sun across interface design, artificial intelligence, software, and games.",
};

export default function WorkPage() {
  return (
    <main>
      <PageTop
        fabric="florals"
        fabricPosition="50% 30%"
        title="Work"
        variant="work"
      >
        <p className="page-intro">
          A collection of projects that reflect how I approach creative
          problems through design, engineering, and collaboration.
        </p>
      </PageTop>

      <section aria-label="Project collection" className="work-section">
        <WorkGallery />
      </section>
    </main>
  );
}
