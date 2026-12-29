import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, github, projectUrl } from "../projects";
import useProjectFan from "../useProjectFan";
import ProjectCover from "./ProjectCover";
export default function Projects() {
  const [filter, set] = useState("Todos");
  const grid = useProjectFan(filter);
  return (
    <section id="projetos" className="wrap">
      <div className="heading">
        <h2>Projetos em destaque</h2>
        <div className="filters" role="group" aria-label="Filtrar projetos">
          {["Todos", "Frontend", "Backend"].map((f) => (
            <button key={f} aria-pressed={filter === f} onClick={() => set(f)}>
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="grid" ref={grid}>
        {projects
          .filter(
            (p) =>
              filter === "Todos" ||
              p.area === filter ||
              p.area === "Full stack",
          )
          .map((p) => (
            <a key={p.id} href={projectUrl(p)} className="project">
              <ProjectCover project={p} />
              <div className="copy">
                <div className="row">
                  <h3>{p.name}</h3>
                  <ArrowUpRight />
                </div>
                <p className="meta">
                  {p.area} · {p.tech.map(([name]) => name).join(", ")}
                </p>
              </div>
            </a>
          ))}
      </div>
      <a className="link more" href={github + "?tab=repositories"}>
        Mais projetos no GitHub <ArrowUpRight />
      </a>
    </section>
  );
}
