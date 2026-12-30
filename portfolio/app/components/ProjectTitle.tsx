import type { Project } from "../data/projects";

// Long titles break at a chosen place instead of wherever the line runs out.
export default function ProjectTitle({
  project,
  breakOnPhoneOnly = false,
}: {
  project: Project;
  breakOnPhoneOnly?: boolean;
}) {
  if (!project.titleLines) return project.title;

  const [first, second] = project.titleLines;

  return (
    <>
      {first} <br className={breakOnPhoneOnly ? "phone-only" : undefined} />
      {second}
    </>
  );
}
