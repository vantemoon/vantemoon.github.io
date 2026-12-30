"use client";

import { useEffect, useRef } from "react";

export default function ProjectVideo({
  label,
  poster,
  src,
}: {
  label: string;
  poster: string;
  src: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    // Let visitors who prefer reduced motion start the video themselves.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
      return;
    }

    // The file is only downloaded once playback starts, so wait until it is visible.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            video.controls = true;
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(video);

    return () => observer.disconnect();
  }, []);

  return (
    <video
      aria-label={label}
      loop
      muted
      playsInline
      poster={poster}
      preload="none"
      ref={videoRef}
      src={src}
    />
  );
}
