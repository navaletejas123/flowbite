import React from "react";
import { v4 as uuidv4 } from "uuid";

import Popups1 from "../../typeScriptComp/marketing-ui/popups/default";
import Popups2 from "../../typeScriptComp/marketing-ui/popups/authentication";
import Popups3 from "../../typeScriptComp/marketing-ui/popups/newsletter";
import Popups4 from "../../typeScriptComp/marketing-ui/popups/promotional";
import Popups5 from "../../typeScriptComp/marketing-ui/popups/survey";

import PopupsTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/popups/default";
import PopupsTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/popups/authentication";
import PopupsTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/popups/newsletter";
import PopupsTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/popups/promotional";
import PopupsTS5 from "!!raw-loader!../../typeScriptComp/marketing-ui/popups/survey";

import PopupsHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/popups/default.html";
import PopupsHTML2 from "!!raw-loader!../../htmlComp/marketing-ui/popups/authentication.html";
import PopupsHTML3 from "!!raw-loader!../../htmlComp/marketing-ui/popups/newsletter.html";
import PopupsHTML4 from "!!raw-loader!../../htmlComp/marketing-ui/popups/promotional.html";
import PopupsHTML5 from "!!raw-loader!../../htmlComp/marketing-ui/popups/survey.html";
import BlockPageBreadcrumb from "../../components/block-breadcrumb";
import PreviewCodeSection from "../../subComponent/PreviewCode/PreviceCodeSection";

const ComponentData = [
  {
    id: uuidv4(),
    component: Popups1,
    rawString_typeScript: PopupsTS1,
    rawString_html: PopupsHTML1,
    title: "Default popup",
    description: "Use this example of a popup element to show a simple yes or no type of dialog to your website visitor based on the Modal component from Flowbite."
  },
  {
    id: uuidv4(),
    component: Popups2,
    rawString_typeScript: PopupsTS2,
    rawString_html: PopupsHTML2,
    title: "Authentication popup",
    description:"This example can be used if you want to allow your users to log in or register using a popup instead of redirecting to a new page."
  },
  {
    id: uuidv4(),
    component: Popups3,
    rawString_typeScript: PopupsTS3,
    rawString_html: PopupsHTML3,
    title: "Newsletter popup bottom right",
    description:"One of the most popular use cases of a popup is to incentivize a website visitor to sign up for a newsletter without blocking access to the main content."
  },
  {
    id: uuidv4(),
    component: Popups4,
    rawString_typeScript: PopupsTS4,
    rawString_html: PopupsHTML4,
    title: "Promotional popup",
    description: "You can use this example to show a popup after the user finished an action on the page, such as reading the article, to showcase a CTA and create an account."
  },
  {
    id: uuidv4(),
    component: Popups5,
    rawString_typeScript: PopupsTS5,
    rawString_html: PopupsHTML5,
    title: "Survey popup",
    description : "Get started with this popup example to collect information from your website visitors in the form of a survey."
  },
];

const Popups = () => {
  return (
    <>
      <BlockPageBreadcrumb
        title="Popup"
        description="Get started with the popup component to overlay the main website content and showcase advertisement messages, cookie notices, and newsletter sign-ups."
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

export default Popups;
