"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import {
  projectCategories,
  projects,
  type Project,
} from "../data/projects";
import ProjectMedia, { getMediaStyle, hasProjectMedia } from "./ProjectMedia";
import ProjectTitle from "./ProjectTitle";
import useElementHeights from "./useElementHeights";

type Filter = (typeof projectCategories)[number];

const yearGroups = ["Current", "2026", "2025", "2024", "2023"] as const;

function subscribeToHistory(onChange: () => void) {
  window.addEventListener("popstate", onChange);

  return () => window.removeEventListener("popstate", onChange);
}

function preloadFabric(project: Project) {
  new window.Image().src = `/fabric/${project.fabric}.webp`;
}

export default function WorkGallery() {
  const search = useSyncExternalStore(
    subscribeToHistory,
    () => window.location.search,
    () => ""
  );
  const requestedFilter = new URLSearchParams(search).get("filter");
  const queryFilter = projectCategories.find(
    (category) => category === requestedFilter
  );
  const [selectedFilter, setSelectedFilter] = useState<Filter | null>(null);
  const activeFilter = selectedFilter ?? queryFilter ?? "All";
  const [requestedSlug, setRequestedSlug] = useState<string | null>(null);
  const [isJumping, setIsJumping] = useState(false);
  const { heights, measureRef } = useElementHeights();
  const list = useRef<HTMLDivElement>(null);

  const visibleProjects = projects.filter(
    (project) =>
      activeFilter === "All" || project.categories.includes(activeFilter)
  );
  // One project is always open: the requested one, or else the first.
  const openProject =
    visibleProjects.find((project) => project.slug === requestedSlug) ??
    visibleProjects[0];

  // Links such as /work#threadforge open that project.
  useEffect(() => {
    let frame = 0;

    const openFromHash = () => {
      const slug = window.location.hash.slice(1);

      if (!projects.some((project) => project.slug === slug)) return;

      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        setSelectedFilter("All");
        setRequestedSlug(slug);
        setIsJumping(true);
        frame = window.requestAnimationFrame(() => {
          frame = window.requestAnimationFrame(() => {
            document
              .getElementById(slug)
              ?.scrollIntoView({ behavior: "instant", block: "start" });
            setIsJumping(false);
          });
        });
      });
    };

    openFromHash();
    window.addEventListener("hashchange", openFromHash);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", openFromHash);
    };
  }, []);

  const openRow = (project: Project, row: HTMLElement | null) => {
    const openRowElement = list.current?.querySelector(".work-row-open");

    setRequestedSlug(project.slug);

    if (!row || !openRowElement) return;

    // Closing a row further up pulls the page up with it, so scroll back to
    // keep the row that was just opened in view.
    const rowTop = row.getBoundingClientRect().top;
    const openRect = openRowElement.getBoundingClientRect();
    const collapse =
      openRect.top < rowTop
        ? openRect.height - row.getBoundingClientRect().height
        : 0;
    const finalTop = rowTop - collapse;

    if (finalTop < 40) {
      window.scrollBy({ top: finalTop - 40, behavior: "smooth" });
    }

    // The button that was pressed disappears, so move focus to what it opened.
    window.requestAnimationFrame(() => {
      row
        .querySelector<HTMLElement>("[data-measure]")
        ?.focus({ preventScroll: true });
    });
  };

  return (
    <>
      <div aria-label="Filter projects" className="filters" role="group">
        {projectCategories.map((category) => (
          <button
            aria-pressed={activeFilter === category}
            className="filter"
            key={category}
            onClick={() => {
              setSelectedFilter(category);
              setRequestedSlug(null);
              window.history.replaceState(
                null,
                "",
                category === "All"
                  ? "/work"
                  : `/work?filter=${encodeURIComponent(category)}`
              );
            }}
            type="button"
          >
            {category}
          </button>
        ))}
      </div>

      <div
        className="work-list"
        data-jumping={isJumping ? "" : undefined}
        ref={list}
      >
        {yearGroups.map((yearGroup) => {
          const groupProjects = visibleProjects.filter(
            (project) => project.yearGroup === yearGroup
          );

          if (groupProjects.length === 0) return null;

          return (
            <section key={yearGroup}>
              <h2 className="work-year">{yearGroup}</h2>
              {groupProjects.map((project) => (
                <WorkRow
                  height={heights[project.slug]}
                  isOpen={project === openProject}
                  key={project.slug}
                  measureRef={measureRef}
                  onOpen={openRow}
                  project={project}
                />
              ))}
            </section>
          );
        })}
      </div>
    </>
  );
}

function WorkRow({
  height,
  isOpen,
  measureRef,
  onOpen,
  project,
}: {
  height?: number;
  isOpen: boolean;
  measureRef: (element: HTMLElement | null) => (() => void) | undefined;
  onOpen: (project: Project, row: HTMLElement | null) => void;
  project: Project;
}) {
  const row = useRef<HTMLElement>(null);
  const { caseStudy, externalLink, fabric, fabricPosition } = project;
  // Keep the fabric once it has loaded, so that it can fade while closing.
  const [showFabric, setShowFabric] = useState(isOpen);

  if (isOpen && !showFabric) setShowFabric(true);

  return (
    <article
      className={isOpen ? "work-row work-row-open" : "work-row"}
      data-measured={height ? "" : undefined}
      id={project.slug}
      ref={row}
      style={{ "--open-height": `${height ?? 0}px` } as CSSProperties}
    >
      {showFabric && (
        <div aria-hidden="true" className="work-fabric">
          <Image
            alt=""
            fill
            loading="eager"
            src={`/fabric/${fabric}.webp`}
            style={{ objectPosition: fabricPosition }}
          />
        </div>
      )}

      <div
        className={
          hasProjectMedia(project) ? "work-open work-open-pair" : "work-open"
        }
        data-measure={project.slug}
        inert={!isOpen}
        ref={measureRef}
        style={getMediaStyle(project)}
        tabIndex={-1}
      >
        <div className="label work-card">
          <h3>
            <ProjectTitle project={project} />
          </h3>
          <p className="label-descriptor">{project.descriptor}</p>
          <p className="label-meta">
            {project.role}, {project.timeline}
          </p>
          <p className="label-text">{project.description}</p>
          {(caseStudy || externalLink) && (
            <div className="label-actions">
              {caseStudy?.status === "published" && (
                <Link className="link" href={`/work/${caseStudy.slug}`}>
                  View Case Study
                </Link>
              )}
              {externalLink && (
                <a
                  className="link"
                  href={externalLink.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  {externalLink.label}
                </a>
              )}
              {caseStudy?.status === "draft" && (
                <span className="label-status">Case Study Coming Soon</span>
              )}
            </div>
          )}
        </div>
        {hasProjectMedia(project) && (
          <div className={`work-media work-media-${project.media.kind}`}>
            {isOpen && <ProjectMedia project={project} />}
          </div>
        )}
      </div>

      <button
        aria-label={`Show ${project.title}`}
        className="work-button"
        inert={isOpen}
        onClick={() => onOpen(project, row.current)}
        onFocus={() => preloadFabric(project)}
        onPointerEnter={() => preloadFabric(project)}
        type="button"
      >
        <Image
          alt=""
          height={82}
          src={`/fabric/thumb/${fabric}.webp`}
          width={82}
        />
        <span className="work-name">
          <ProjectTitle breakOnPhoneOnly project={project} />
        </span>
        <span className="work-descriptor">{project.descriptor}</span>
        <span className="work-timeline">{project.timeline}</span>
      </button>
    </article>
  );
}
