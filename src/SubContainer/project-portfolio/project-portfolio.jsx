import React from "react";
import { v4 as uuidv4 } from "uuid";

import ProjectPortfolio1 from "../../typeScriptComp/marketing-ui/project-portfolio/default";
import ProjectPortfolio2 from "../../typeScriptComp/marketing-ui/project-portfolio/alternate-sections";
import ProjectPortfolio3 from "../../typeScriptComp/marketing-ui/project-portfolio/carousel";
import ProjectPortfolio4 from "../../typeScriptComp/marketing-ui/project-portfolio/featured-image";
import ProjectPortfolio5 from "../../typeScriptComp/marketing-ui/project-portfolio/grid-layout";

import ProjectPortfolioTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/project-portfolio/default";
import ProjectPortfolioTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/project-portfolio/alternate-sections";
import ProjectPortfolioTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/project-portfolio/carousel";
import ProjectPortfolioTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/project-portfolio/featured-image";
import ProjectPortfolioTS5 from "!!raw-loader!../../typeScriptComp/marketing-ui/project-portfolio/grid-layout";
import BlockPageBreadcrumb from "../../components/block-breadcrumb";
import PreviewCodeSection from "../../subComponent/PreviewCode/PreviceCodeSection";

const ComponentData = [
  {
    id: uuidv4(),
    component: ProjectPortfolio1,
    rawString_typeScript: ProjectPortfolioTS1,
    rawString_html: "HTML file is not available",
    title: "Default portfolio example",
    description:"Use this example to show a list of company clients and case study previews inside a website section featuring the client, title of the project, a description and CTA button."
  },
  {
    id: uuidv4(),
    component: ProjectPortfolio2,
    rawString_typeScript: ProjectPortfolioTS2,
    rawString_html: "HTML file is not available",
    title: "Portfolio alternate sections",
    description:"Use this example to show alternating website sections featuring client work with case studies, a featured image, description, technologies used, and CTA buttons."
  },
  {
    id: uuidv4(),
    component: ProjectPortfolio3,
    rawString_typeScript: ProjectPortfolioTS3,
    rawString_html: "HTML file is not available",
    title: "Project portfolio with carousel",
     description:"This example can be used to show a list of clients and case studies inside a carousel slider component featuring client logo, project name, description, technologies used and a CTA button."
  },
  {
    id: uuidv4(),
    component: ProjectPortfolio4,
    rawString_typeScript: ProjectPortfolioTS4,
    rawString_html: "HTML file is not available",
    title: "Project portfolio with featured image",
     description:"This example can be used to show large featured images as screenshots for the client work together with a title, description, technologies that have been used and a CTA button to the case study page."
  },
  {
    id: uuidv4(),
    component: ProjectPortfolio5,
    rawString_typeScript: ProjectPortfolioTS5,
    rawString_html: "HTML file is not available",
    title: "Grid layout with image and CTA and preview",
     description:"This example can be used to show three projects on a row featuring an image, title, description, and two CTA buttons for the project case study and live preview of the website."
  },
]


const ProjectPortfolio = () => {
  return (
    <>
      <BlockPageBreadcrumb
        title="Portfolio"
        description="Get started with the project portfolio components to showcase your personal or company client's project specifications, previews and results coded with Tailwind CSS."
      />

      <div className="flex flex-col gap-4">
        {ComponentData.map((obj) => {
          return (
            <PreviewCodeSection
              title={obj?.title}
              key={obj?.id}
              Component={obj?.component}
              rawString_typeScript={obj?.rawString_typeScript}
              rawString_HTML={obj?.rawString_html}
              description={obj?.description}
            />
          );
        })}
      </div>
    </>
  );
};

export default ProjectPortfolio;
