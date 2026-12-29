import ProjectStory from "../components/ProjectStory";
import React from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, github, projectUrl } from "../projects";
import ProjectCover from "../components/ProjectCover";

function ProjectIntro({ project }) {
  return (
    <section className="page-intro">
      <div className="wrap project-heading">
        <a className="link" href="./#projetos">
          <ArrowLeft /> Todos os projetos
        </a>
        <div className="project-summary">
          <div>
            <p className="discipline">{project.area}</p>
            <h1>{project.name}</h1>
          </div>
          <div>
            <p>{project.intro}</p>
            <a className="btn" href={github + "/" + project.repo}>
              Código no GitHub <ArrowUpRight />
            </a>
          </div>
        </div>
        <ProjectCover project={project} />
      </div>
    </section>
  );
}

export default function ProjectPage({ project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <main className="case">
      <ProjectIntro project={project} />
      <div className="wrap">
        <ProjectStory project={project} />
        <a className="next row" href={projectUrl(next)}>
          <div>
            <small>Próximo projeto</small>
            <h2>{next.name}</h2>
          </div>
          <ArrowRight />
        </a>
      </div>
    </main>
  );
}
