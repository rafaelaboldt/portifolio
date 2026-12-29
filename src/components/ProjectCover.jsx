import React from "react";
export default function ProjectCover({ project }) {
  return (
    <div
      className={"cover " + project.img}
      style={{ viewTransitionName: "cover-" + project.id }}
    >
      <img
        src={"./" + project.img + ".jpg"}
        width="1440"
        height="900"
        alt={"Tela inicial de " + project.name}
      />
    </div>
  );
}
