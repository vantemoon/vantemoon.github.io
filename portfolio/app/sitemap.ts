import type { MetadataRoute } from "next";
import { caseStudyProjects } from "./data/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://sylviasun.com";
  const staticRoutes = ["", "/work", "/about"];
  const caseStudyRoutes = caseStudyProjects.map(
    (project) => `/work/${project.caseStudy?.slug ?? project.slug}`
  );

  return [...staticRoutes, ...caseStudyRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));
}
