import React from "react";
import { v4 as uuidv4 } from "uuid";

import SuccessMessage1 from "../../typeScriptComp/application-ui/success-message/default";
import SuccessMessage2 from "../../typeScriptComp/application-ui/success-message/description";
import SuccessMessage3 from "../../typeScriptComp/application-ui/success-message/item-details";
import SuccessMessage4 from "../../typeScriptComp/application-ui/success-message/list";
import SuccessMessage5 from "../../typeScriptComp/application-ui/success-message/repository";

import SuccessMessageTS1 from "!!raw-loader!../../typeScriptComp/application-ui/success-message/default";
import SuccessMessageTS2 from "!!raw-loader!../../typeScriptComp/application-ui/success-message/description";
import SuccessMessageTS3 from "!!raw-loader!../../typeScriptComp/application-ui/success-message/item-details";
import SuccessMessageTS4 from "!!raw-loader!../../typeScriptComp/application-ui/success-message/list";
import SuccessMessageTS5 from "!!raw-loader!../../typeScriptComp/application-ui/success-message/repository";
import BlockPageBreadcrumb from "../../components/block-breadcrumb";
import PreviewCodeSection from "../../subComponent/PreviewCode/PreviceCodeSection";

const ComponentData = [
  {
    id: uuidv4(),
    component: SuccessMessage1,
    rawString_typeScript: SuccessMessageTS1,
    rawString_html: "HTML file is not available !",
    title: "Default success message",
    description:
      "Use this free example of a success message component inside a modal to share feedback with your user when an action has been completed.",
  },
  {
    id: uuidv4(),
    component: SuccessMessage2,
    rawString_typeScript: SuccessMessageTS2,
    rawString_html: "HTML file is not available !",
    title: "Success message with description",
    description:
      "Use this example to show a short description of the previous action result when showing a success message modal component.",
  },
  {
    id: uuidv4(),
    component: SuccessMessage3,
    rawString_typeScript: SuccessMessageTS3,
    rawString_html: "HTML file is not available !",
    title: "Success message with item details",
    description:
      "Use this example of a success message component to show the details of an item that has been removed or modified including an image.",
  },
  {
    id: uuidv4(),
    component: SuccessMessage4,
    rawString_typeScript: SuccessMessageTS4,
    rawString_html: "HTML file is not available !",
    title: "Success message with list",
    description:
      "Use this example to show a list of items that have been modified or deleted when showing the success message inside a modal component.",
  },
  {
    id: uuidv4(),
    component: SuccessMessage5,
    rawString_typeScript: SuccessMessageTS5,
    rawString_html: "HTML file is not available !",
    title: "Success message with repository",
    description:
      "This example can be used to show the repository or project that has been removed or modified inside your success message modal component.",
  },
];

const SuccessMessage = () => {
  return (
    <>
      <BlockPageBreadcrumb
        title="Success Message (CRUD)"
        description="Use a collection of success message components based on Tailwind CSS to share feedback with your users based on their actions inside your application."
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

export default SuccessMessage;
