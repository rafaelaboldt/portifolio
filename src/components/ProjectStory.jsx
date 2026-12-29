import React from "react";
import { CodeXml, PanelsTopLeft, ScanSearch } from "lucide-react";

export default function ProjectStory({ project }) {
  const chapters = [
    [ScanSearch, "Contexto", project.problem],
    [PanelsTopLeft, "Decisões de interface", project.design],
    [CodeXml, "Implementação", project.build],
  ];
  return (
    <div className="split story">
      <aside className="stack" aria-labelledby="stack-title">
        <h2 id="stack-title">Tecnologias</h2>
        <dl>
          {project.tech.map(([name, usage]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{usage}</dd>
            </div>
          ))}
        </dl>
      </aside>
      <div className="chapters">
        {chapters.map(([Icon, title, body]) => (
          <section key={title} className="reveal">
            <h2>
              <Icon aria-hidden="true" />
              {title}
            </h2>
            <p>{body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
