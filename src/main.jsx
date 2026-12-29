import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/dm-sans";
import "@fontsource/bodoni-moda/latin-400-italic.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ProjectPage from "./pages/ProjectPage";
import { projects } from "./projects";
import "./style.css";

const id = new URLSearchParams(location.search).get("projeto");
const selected = projects.find((project) => project.id === id);

function App() {
  useEffect(() => {
    if (selected) document.title = selected.name + " — Rafaela Boldt";
    if (location.hash)
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <div id="inicio">
      <Header home={selected ? "./" : ""} />
      {selected ? <ProjectPage project={selected} /> : <HomePage />}
      <Footer />
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
