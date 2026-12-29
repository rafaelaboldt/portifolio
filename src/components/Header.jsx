import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
export default function Header({ home }) {
  const toggle = useRef(null);
  const firstLink = useRef(null);
  const [open, set] = useState(false);
  useEffect(() => {
    if (open) firstLink.current.focus({ preventScroll: true });
  }, [open]);
  return (
    <header
      className="wrap site-header"
      onClick={(event) => {
        if (event.target.closest("a")) set(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) set(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          set(false);
          toggle.current.focus();
        }
      }}
    >
      <a
        className="logo"
        href={home + "#inicio"}
        aria-label="Rafaela Boldt, início"
      >
        <img src="./rb.svg" alt="" width="140" height="108" />
      </a>
      <nav id="menu" className={open ? "open" : ""} aria-label="Principal">
        <a ref={firstLink} href={home + "#projetos"}>
          Projetos
        </a>
        <a href={home + "#tecnologias"}>Tecnologias</a>
        <a href={home + "#sobre"}>Sobre mim</a>
        <a href={home + "#trajetoria"}>Trajetória</a>
      </nav>
      <a className="contact" href="#contato">
        Contato <ArrowUpRight />
      </a>
      <button
        ref={toggle}
        aria-controls="menu"
        aria-expanded={open}
        aria-label="Menu"
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
