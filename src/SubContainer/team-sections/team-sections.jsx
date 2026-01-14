import React from "react";
import { v4 as uuidv4 } from "uuid";

import TeamSections1 from "../../typeScriptComp/marketing-ui/team-sections/default";
import TeamSections2 from "../../typeScriptComp/marketing-ui/team-sections/carousel";
import TeamSections3 from "../../typeScriptComp/marketing-ui/team-sections/cta";
import TeamSections4 from "../../typeScriptComp/marketing-ui/team-sections/description";
import TeamSections5 from "../../typeScriptComp/marketing-ui/team-sections/four-columns";
import TeamSections6 from "../../typeScriptComp/marketing-ui/team-sections/grid-cards";
import TeamSections7 from "../../typeScriptComp/marketing-ui/team-sections/grid-clean";
import TeamSections8 from "../../typeScriptComp/marketing-ui/team-sections/overlay-zoom";

import TeamSectionsTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/team-sections/default";
import TeamSectionsTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/team-sections/carousel";
import TeamSectionsTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/team-sections/cta";
import TeamSectionsTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/team-sections/description";
import TeamSectionsTS5 from "!!raw-loader!../../typeScriptComp/marketing-ui/team-sections/four-columns";
import TeamSectionsTS6 from "!!raw-loader!../../typeScriptComp/marketing-ui/team-sections/grid-cards";
import TeamSectionsTS7 from "!!raw-loader!../../typeScriptComp/marketing-ui/team-sections/grid-clean";
import TeamSectionsTS8 from "!!raw-loader!../../typeScriptComp/marketing-ui/team-sections/overlay-zoom";

import TeamSectionsHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/team-sections/default.html";
import TeamSectionsHTML2 from "!!raw-loader!../../htmlComp/marketing-ui/team-sections/carousel-slider.html";

import TeamSectionsHTML6 from "!!raw-loader!../../htmlComp/marketing-ui/team-sections/grid-cards.html";
import TeamSectionsHTML7 from "!!raw-loader!../../htmlComp/marketing-ui/team-sections/grid-clean.html";
import BlockPageBreadcrumb from "../../components/block-breadcrumb";
import PreviewCodeSection from "../../subComponent/PreviewCode/PreviceCodeSection";

const ComponentData = [
  {
    id: uuidv4(),
    component: TeamSections1,
    rawString_typeScript: TeamSectionsTS1,
    rawString_html: TeamSectionsHTML1,
    title: "Team member cards Default",
    description:
      "Use this example to show information about your team members such as the name, occupation, picture, and social media accounts inside a card component.",
  },
  {
    id: uuidv4(),
    component: TeamSections2,
    rawString_typeScript: TeamSectionsTS2,
    rawString_html: TeamSectionsHTML2,
    title: "Carousel slider",
    description:
      "Use this example to show information about your team members such as a picture, name, and social media accounts inside a carousel slider.",
  },
  {
    id: uuidv4(),
    component: TeamSections3,
    rawString_typeScript: TeamSectionsTS3,
    rawString_html: "HTML file is not available",
    title: "Cards with grid layout and CTA",
    description:
      "This example can be used to show a larger team using a grid layout with overlayed cards and show a CTA card to encourage others to join your team.",
  },
  {
    id: uuidv4(),
    component: TeamSections4,
    rawString_typeScript: TeamSectionsTS4,
    rawString_html: "HTML file is not available",
    title: "General description with team members",
    description:
      "Use this example to show additional information about the organization's team on the left side and showcase the team members on the right side.",
  },
  {
    id: uuidv4(),
    component: TeamSections5,
    rawString_typeScript: TeamSectionsTS5,
    rawString_html: "HTML file is not available",
    title: "Four column grid layout with social media and CTA",
    description:
      "Use this example to show your team members in a four column grid layout with social media accounts and a CTA banner to let others sign up for a job.",
  },
  {
    id: uuidv4(),
    component: TeamSections6,
    rawString_typeScript: TeamSectionsTS6,
    rawString_html: TeamSectionsHTML6,
    title: "Grid layout cards",
    description:
      "This example can be used to show up to four team members on a single row inside cards and showcase a picture, name, occupation, and social media accounts.",
  },

  {
    id: uuidv4(),
    component: TeamSections7,
    rawString_typeScript: TeamSectionsTS7,
    rawString_html: TeamSectionsHTML7,
    title: "Grid layout clean",
    description:
      "This example can be used to showcase up to four team members on a single row based on a clean appearance without any background or card.",
  },
  {
    id: uuidv4(),
    component: TeamSections8,
    rawString_typeScript: TeamSectionsTS8,
    rawString_html: "HTML file is not available",
    title: "Overlay cards with zoom effect",
    description:
      "Use this example to show a list of your team members with cards featuring the profile picture of a team member with overlayed text and a zoom effect.",
  },
];

const TeamSections = () => {
  return (
    <>
      <BlockPageBreadcrumb
        title="Team Sections"
        description="Get started with a collection of team sections built with Tailwind CSS and Flowbite to showcase your organization's team members based on multiple layouts."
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

export default TeamSections;
