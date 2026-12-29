import React, { useEffect, useRef, useState } from "react";
import { CodeXml, Database, PenTool, Pause, Play } from "lucide-react";

const rows = [
  {
    label: "Frontend",
    icon: CodeXml,
    tools: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Bootstrap",
      "jQuery",
    ],
  },
  {
    label: "Backend e dados",
    icon: Database,
    tools: [
      "Python",
      "Java",
      "PHP",
      "Node.js",
      "Express",
      "NestJS",
      "Laravel",
      "PostgreSQL",
      "MySQL",
      "Oracle",
      "Prisma",
    ],
  },
  {
    label: "Design e ferramentas",
    icon: PenTool,
    tools: ["Figma", "Git", "GitHub", "Docker"],
  },
];

function TechnologyRow({ label, icon: Icon, tools }) {
  return (
    <div className="technology-row">
      <h3>{label}</h3>
      <div className="technology-window">
        <div className="technology-track">
          {[false, true].map((duplicate) => (
            <ul
              key={String(duplicate)}
              aria-label={duplicate ? undefined : label}
              aria-hidden={duplicate || undefined}
            >
              {tools.map((tool) => (
                <li key={tool}>
                  <Icon aria-hidden="true" />
                  {tool}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TechnologyStack() {
  const section = useRef(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(media.matches);
    media.addEventListener("change", onChange);
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(section.current);
    return () => {
      media.removeEventListener("change", onChange);
      observer.disconnect();
    };
  }, []);
  return (
    <section
      ref={section}
      id="tecnologias"
      className="technologies"
      aria-labelledby="technologies-title"
      data-paused={paused || !visible}
      data-reduced={reduced}
    >
      <div className="wrap">
        <div className="technologies-heading">
          <div>
            <h2 id="technologies-title">
              Tecnologias <i>e ferramentas</i>
            </h2>
            <p>Da primeira interface à lógica por trás dela.</p>
          </div>
          {!reduced && (
            <button
              type="button"
              className="technology-pause"
              aria-label={
                paused
                  ? "Retomar animação das tecnologias"
                  : "Pausar animação das tecnologias"
              }
              aria-controls="technology-rows"
              onClick={() => setPaused(!paused)}
            >
              {paused ? (
                <Play aria-hidden="true" />
              ) : (
                <Pause aria-hidden="true" />
              )}
              <span>{paused ? "Retomar" : "Pausar"}</span>
            </button>
          )}
        </div>
        <div id="technology-rows">
          {rows.map((row) => (
            <TechnologyRow key={row.label} {...row} />
          ))}
        </div>
      </div>
    </section>
  );
}
