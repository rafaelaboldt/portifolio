import React from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { linkedin } from "../projects";

export default function Profile() {
  return (
    <section
      id="sobre"
      className="wrap split"
      aria-labelledby="profile-title"
    >
      <div className="bio-heading">
        <h2 id="profile-title">
          Sobre <i>mim</i>
        </h2>
        <p className="bio-location">
          <MapPin aria-hidden="true" /> Pelotas, RS
        </p>
        <a className="link" href={linkedin}>
          LinkedIn <ArrowUpRight />
        </a>
      </div>
      <div className="bio">
        <p className="bio-intro">
          Sou a Rafaela. Trabalho com design de interfaces e desenvolvimento
          frontend.
        </p>
        <p>
          Gosto de começar pela tarefa de quem vai usar a tela. No AtivAI, por
          exemplo, deixei o planejamento da aula ao lado da prévia para que o
          professor possa comparar o que pediu com o que vai imprimir.
        </p>
        <p>
          Conhecer o caminho entre a interface e o banco de dados me ajuda a
          planejar o que a pessoa vê enquanto espera uma resposta e como pode
          continuar se algo dá errado.
        </p>
      </div>
    </section>
  );
}
