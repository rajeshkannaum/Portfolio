import Image from "next/image";
import type { Project } from "@/lib/data";
import { AgriViz } from "./AgriViz";
import { ConstructionViz } from "./ConstructionViz";
import { IotViz } from "./IotViz";
import { PortfolioViz } from "./PortfolioViz";
import { PpeViz } from "./PpeViz";
import { RealEstateViz } from "./RealEstateViz";
import { VizFrame, WindowDots } from "./VizFrame";

/** A real screenshot when one is set in data.ts, otherwise the project's animated system visual. */
export function ProjectVisual({ project }: { project: Project }) {
  if (project.screenshot) {
    return (
      <VizFrame label={<><WindowDots /><span className="truncate">{project.title}</span></>} flow={project.flow}>
        <Image src={project.screenshot} alt={`${project.title} screenshot`} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover object-top" />
      </VizFrame>
    );
  }

  switch (project.visual) {
    case "realestate":
      return <RealEstateViz flow={project.flow} />;
    case "construction":
      return <ConstructionViz flow={project.flow} />;
    case "agri":
      return <AgriViz flow={project.flow} />;
    case "ppe":
      return <PpeViz flow={project.flow} />;
    case "iot":
      return <IotViz flow={project.flow} />;
    case "portfolio":
      return <PortfolioViz flow={project.flow} />;
  }
}
