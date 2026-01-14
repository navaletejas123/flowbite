import React from "react";
import { v4 as uuidv4 } from "uuid";

import CreateForms1 from "../../typeScriptComp/application-ui/create-forms/default";
import CreateForms2 from "../../typeScriptComp/application-ui/create-forms/accordion";
import CreateForms3 from "../../typeScriptComp/application-ui/create-forms/advanced";
import CreateForms4 from "../../typeScriptComp/application-ui/create-forms/event";
import CreateForms5 from "../../typeScriptComp/application-ui/create-forms/user";

import CreateFormsTS1 from "!!raw-loader!../../typeScriptComp/application-ui/create-forms/default";
import CreateFormsTS2 from "!!raw-loader!../../typeScriptComp/application-ui/create-forms/accordion";
import CreateFormsTS3 from "!!raw-loader!../../typeScriptComp/application-ui/create-forms/advanced";
import CreateFormsTS4 from "!!raw-loader!../../typeScriptComp/application-ui/create-forms/event";
import CreateFormsTS5 from "!!raw-loader!../../typeScriptComp/application-ui/create-forms/user";
import PreviewCodeSection from "../../subComponent/PreviewCode/PreviceCodeSection";
import BlockPageBreadcrumb from "../../components/block-breadcrumb";

const ComponentData = [
  {
    id: uuidv4(),
    component: CreateForms1,
    rawString_typeScript: CreateFormsTS1,
    rawString_html: "HTML file is not available !",
    title: "Default form",
    description:
      "Use this free example of a form based on the CRUD layouts where you can create a new data entry inside your dashboard.",
  },
  {
    id: uuidv4(),
    component: CreateForms2,
    rawString_typeScript: CreateFormsTS2,
    rawString_html: "HTML file is not available !",
    title: "Create form with accordion",
    description:
      "Use this CRUD form with accordions to separate the content inside when creating new advanced data entries with multiple text input fields, date pickers, dropzone upload input fields, and more.",
  },
  {
    id: uuidv4(),
    component: CreateForms3,
    rawString_typeScript: CreateFormsTS3,
    rawString_html: "HTML file is not available !",
    title: "Advanced create user form",
    description:
      "Use this example to create a user data entry inside your dashboard based on this advanced CRUD create form layout featuring multiple text, select, email, search, and file upload input fields.",
  },
  {
    id: uuidv4(),
    component: CreateForms4,
    rawString_typeScript: CreateFormsTS4,
    rawString_html: "HTML file is not available !",
    title: "Create event form",
    description:
      "Use this example of an advanced CRUD form to create an event data entry featuring date range picker input fields, WYSIWYG editors, and more.",
  },
  {
    id: uuidv4(),
    component: CreateForms5,
    rawString_typeScript: CreateFormsTS5,
    rawString_html: "HTML file is not available !",
    title: "Create user form",
    description:
      "This example of a CRUD form can be used to create a user in the database featuring the first name, last name, password, and biography as text input fields.",
  },
];

const CreateForms = () => {
  return (
    <>
      <BlockPageBreadcrumb
        title="Create Forms (CRUD)"
        type="Application UI"
        description={`Get started with a collection of forms crafted for the "create" action from the CRUD layouts featuring form elements coded in Tailwind CSS.`}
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

export default CreateForms;
