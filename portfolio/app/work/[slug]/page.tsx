import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageTop from "../../components/PageTop";
import ProjectMedia, {
  getMediaStyle,
  hasProjectMedia,
} from "../../components/ProjectMedia";
import {
  caseStudyProjects,
  getProjectBySlug,
  type CaseStudySection,
} from "../../data/projects";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudyProjects.map((project) => ({
    slug: project.caseStudy?.slug ?? project.slug,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project?.caseStudy) return {};

  return {
    title: `${project.title} Case Study | Sylvia Sun`,
    description: project.intro,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project?.caseStudy) notFound();

  const { caseStudy, externalLink } = project;
  const sections: CaseStudySection[] = caseStudy.sections ?? [
    { heading: "Overview", body: project.description },
    {
      heading: "Case Study",
      body: "The full case study is in progress and will be added here soon.",
    },
  ];

  return (
    <main>
      <article>
        <PageTop
          beforeTitle={
            <Link className="link back-link" href="/work">
              Back to Work
            </Link>
          }
          fabric={project.fabric}
          fabricPosition={project.fabricPosition}
          title={project.title}
          variant="case"
        >
          <p className="page-intro">{project.descriptor}</p>
          <dl className="label case-meta">
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>{project.timeline}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{caseStudy.projectStatus ?? "Case study in progress"}</dd>
            </div>
          </dl>
        </PageTop>

        {hasProjectMedia(project) && (
          <div
            className={`case-media case-media-${project.media.kind}`}
            style={getMediaStyle(project)}
          >
            <ProjectMedia project={project} />
          </div>
        )}

        {sections.map((section) => (
          <section className="case-section scroll-reveal" key={section.heading}>
            <h2>{section.heading}</h2>
            <div>
              {section.body && <p>{section.body}</p>}
              {section.points && (
                <ul className="case-points">
                  {section.points.map((point) => (
                    <li key={point.title}>
                      <h3>{point.title}</h3>
                      <p>{point.text}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}

        {externalLink && (
          <div className="case-link">
            <a
              className="link"
              href={externalLink.href}
              rel="noreferrer"
              target="_blank"
            >
              {externalLink.label}
            </a>
          </div>
        )}
      </article>
    </main>
  );
}
