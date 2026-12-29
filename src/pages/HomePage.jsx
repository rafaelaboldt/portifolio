import Profile from "../components/Profile";
import React from "react";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { github } from "../projects";
import Sculpture from "../Sculpture.jsx";
import Projects from "../components/Projects";
import TechnologyStack from "../components/TechnologyStack";
function Hero() {
  return (
    <section className="hero page-intro">
      <div className="wrap stage">
        <div className="intro">
          <h1>
            Rafaela
            <br />
            <span>Boldt</span>
          </h1>
          <p className="lead">
            Desenvolvedora frontend
            <br /> e designer UI/UX.
          </p>
          <div className="actions">
            <a className="btn" href="#projetos">
              Ver projetos <ArrowDown />
            </a>
            <a className="link" href={github}>
              GitHub <ArrowUpRight />
            </a>
          </div>
        </div>
        <Sculpture />
      </div>
    </section>
  );
}
function About() {
  return (
    <div className="about">
      <Profile />
      <section className="wrap split" id="trajetoria">
        <h2>Trajetória</h2>
        <div className="trajectory-list">
          {[
            ["Experiência profissional", "Cluster", "Pelotas, RS"],
            [
              "2024 – 2027 · Em curso",
              "Análise e Desenvolvimento de Sistemas",
              "UniSenac",
            ],
            [
              "2023 – 2024",
              "Técnico em Desenvolvimento de Sistemas",
              "IFSul – Câmpus Pelotas Visconde da Graça",
            ],
          ].map(([date, name, where]) => (
            <div className="entry" key={name}>
              <small>{date}</small>
              <h3>{name}</h3>
              {where}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
export default function HomePage() {
  return (
    <main>
      <Hero />
      <Projects />
      <TechnologyStack />
      <About />
    </main>
  );
}
