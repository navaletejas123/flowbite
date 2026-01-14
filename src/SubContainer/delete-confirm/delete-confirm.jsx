import React from "react";
import { v4 as uuidv4 } from "uuid";

import DeleteConfirm1 from "../../typeScriptComp/application-ui/delete-confirm/default";
import DeleteConfirm2 from "../../typeScriptComp/application-ui/delete-confirm/alert";
import DeleteConfirm3 from "../../typeScriptComp/application-ui/delete-confirm/checkbox";
import DeleteConfirm4 from "../../typeScriptComp/application-ui/delete-confirm/icon";
import DeleteConfirm5 from "../../typeScriptComp/application-ui/delete-confirm/input-field";
import DeleteConfirm6 from "../../typeScriptComp/application-ui/delete-confirm/items-list";

import DeleteConfirmTS1 from "!!raw-loader!../../typeScriptComp/application-ui/delete-confirm/default";
import DeleteConfirmTS2 from "!!raw-loader!../../typeScriptComp/application-ui/delete-confirm/alert";
import DeleteConfirmTS3 from "!!raw-loader!../../typeScriptComp/application-ui/delete-confirm/checkbox";
import DeleteConfirmTS4 from "!!raw-loader!../../typeScriptComp/application-ui/delete-confirm/icon";
import DeleteConfirmTS5 from "!!raw-loader!../../typeScriptComp/application-ui/delete-confirm/input-field";
import DeleteConfirmTS6 from "!!raw-loader!../../typeScriptComp/application-ui/delete-confirm/items-list";

import BlockPageBreadcrumb from "../../components/block-breadcrumb";
import PreviewCodeSection from "../../subComponent/PreviewCode/PreviceCodeSection";

const ComponentData = [
  {
    id: uuidv4(),
    component: DeleteConfirm1,
    rawString_typeScript: DeleteConfirmTS1,
    rawString_html: "HTML file is not available !",
    title: "Default delete confirmation modal",
    description: "Use this free example of a modal component coded with Tailwind CSS to confirm with the user before deleting an item from the database."
  },
  {
    id: uuidv4(),
    component: DeleteConfirm2,
    rawString_typeScript: DeleteConfirmTS2,
    rawString_html: "HTML file is not available !",
    title: "Confirm delete with alert",
    description: "Use this example to show an alert message inside the delete confirmation modal component to reveal the consequences of removing an item from the database."
  },
  {
    id: uuidv4(),
    component: DeleteConfirm3,
    rawString_typeScript: DeleteConfirmTS3,
    rawString_html: "HTML file is not available !",
    title: "Confirm delete with checkbox",
    description: "Use this example to require a checkbox selection from the user before proceeding with the deletion of an item from the database."
  },
  {
    id: uuidv4(),
    component: DeleteConfirm4,
    rawString_typeScript: DeleteConfirmTS4,
    rawString_html: "HTML file is not available !",
    title: "Delete confirmation with icon",
    description: "This example of a modal component can be used to show a descriptive icon and a warning message before proceeding with an item removal from the database."
  },
  {
    id: uuidv4(),
    component: DeleteConfirm5,
    rawString_typeScript: DeleteConfirmTS5,
    rawString_html: "HTML file is not available !",
    title: "Delete confirmation with input field",
    description: "Use this example to double check a delete action by typing the name of the item inside a text input field."
  },
  {
    id: uuidv4(),
    component: DeleteConfirm6,
    rawString_typeScript: DeleteConfirmTS6,
    rawString_html: "HTML file is not available !",
    title: "Delete confirmation with items list",
    description: "This example can be used to show the list of items that you are about to delete from the database inside a modal component."
  },
];



const DeleteConfirm = () => {
  return (
    <>
      <BlockPageBreadcrumb
        title="Delete Confirm (CRUD)"
        description="Get started with a collection of delete confirmation modal components based on the CRUD layout to make sure the user is ready to remove a selected item."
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

export default DeleteConfirm;
