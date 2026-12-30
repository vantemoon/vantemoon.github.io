import Image from "next/image";
import type { CSSProperties } from "react";
import type { Project } from "../data/projects";
import ProjectVideo from "./ProjectVideo";

export function hasProjectMedia(project: Project) {
  return project.media.kind !== "placeholder";
}

export function getMediaStyle({ media }: Project) {
  return {
    "--media-ratio": media.kind === "image" ? media.aspectRatio : undefined,
  } as CSSProperties;
}

export default function ProjectMedia({ project }: { project: Project }) {
  const { media } = project;

  if (media.kind === "embed") {
    return (
      <iframe
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        loading="lazy"
        src={media.src}
        title={media.title}
      />
    );
  }

  if (media.kind === "image") {
    return media.videoSrc ? (
      <ProjectVideo
        label={media.alt}
        poster={media.src}
        src={media.videoSrc}
      />
    ) : (
      <Image alt={media.alt} fill src={media.src} />
    );
  }

  return null;
}
