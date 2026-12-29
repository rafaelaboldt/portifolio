import React from "react";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { github, linkedin } from "../projects";
import EmailContact from "./EmailContact";

export default function Footer() {
  return (
    <footer id="contato">
      <div className="wrap">
        <h2>
          Vamos <i>conversar?</i>
        </h2>
        <div className="footer-contact">
          <div className="actions">
            <a className="link" href={linkedin}>
              LinkedIn <ArrowUpRight />
            </a>
            <a className="link" href={github}>
              GitHub <ArrowUpRight />
            </a>
          </div>
          <EmailContact />
        </div>
        <div className="row">
          <span>© Rafaela Boldt</span>
          <a className="link" href="#inicio">
            Voltar ao topo <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
