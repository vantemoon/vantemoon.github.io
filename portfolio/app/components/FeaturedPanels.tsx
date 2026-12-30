"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { featuredProjects } from "../data/projects";
import ProjectTitle from "./ProjectTitle";
import useElementHeights from "./useElementHeights";

// The panels crop the fabric differently from the Work page.
const panelPositions: Record<string, string> = {
  threadforge: "50% 0",
  hamsterballin: "50.27% 50%",
};

export default function FeaturedPanels() {
  const [openSlug, setOpenSlug] = useState(featuredProjects[0].slug);
  const { heights, measureRef } = useElementHeights();
  // The section keeps the height of its longest project, whichever is open.
  const openHeight = Math.max(0, ...Object.values(heights));
  const container = useRef<HTMLDivElement>(null);

  const openPanel = (slug: string) => {
    setOpenSlug(slug);

    // The button that was pressed disappears, so move focus to what it opened.
    window.requestAnimationFrame(() => {
      container.current
        ?.querySelector<HTMLElement>(`[data-measure="${slug}"]`)
        ?.focus({ preventScroll: true });
    });
  };

  return (
    <div
      className="panels"
      data-measured={openHeight ? "" : undefined}
      ref={container}
      style={{ "--open-height": `${openHeight}px` } as CSSProperties}
    >
      {featuredProjects.map((project) => {
        const isOpen = project.slug === openSlug;

        return (
          <article
            className={isOpen ? "panel panel-open" : "panel"}
            key={project.slug}
          >
            <div className={`panel-fabric panel-fabric-${project.fabric}`}>
              <Image
                alt=""
                fill
                src={`/fabric/${project.fabric}.webp`}
                style={{ objectPosition: panelPositions[project.slug] }}
              />
            </div>

            <div className="label panel-card" inert={!isOpen}>
              <div
                className="panel-content"
                data-measure={project.slug}
                ref={measureRef}
                tabIndex={-1}
              >
                <h3>
                  <ProjectTitle project={project} />
                </h3>
                <p className="label-descriptor">{project.descriptor}</p>
                <p className="label-text">{project.intro}</p>
                <Link className="link" href={`/work#${project.slug}`}>
                  View Project
                </Link>
              </div>
            </div>

            <button
              aria-label={`Show ${project.title}`}
              className="panel-button"
              inert={isOpen}
              onClick={() => openPanel(project.slug)}
              type="button"
            >
              <span className="panel-name">
                <ProjectTitle project={project} />
              </span>
            </button>
          </article>
        );
      })}
    </div>
  );
}
