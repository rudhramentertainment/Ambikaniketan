import React from "react";
import Reveal from "./Reveal";

const SectionHeading = ({ eyebrow, title, lead, align = "center", dark = false, as: Tag = "h2", className = "" }) => {
  const center = align === "center";
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && <p className={`eyebrow mb-3 ${center ? "justify-center" : ""} ${dark ? "!text-brand" : ""}`}>{eyebrow}</p>}
      <Tag className={`h-section ${dark ? "!text-white" : ""}`}>{title}</Tag>
      {lead && <p className={`mt-4 ${dark ? "text-base leading-relaxed text-white/70 md:text-lg" : "lead"}`}>{lead}</p>}
    </Reveal>
  );
};

export default SectionHeading;
