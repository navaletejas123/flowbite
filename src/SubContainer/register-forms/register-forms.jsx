import React from "react";
import { v4 as uuidv4 } from "uuid";

import RegisterForms1 from "../../typeScriptComp/marketing-ui/register-forms/default";
import RegisterForms2 from "../../typeScriptComp/marketing-ui/register-forms/background-image";
import RegisterForms3 from "../../typeScriptComp/marketing-ui/register-forms/description";
import RegisterForms4 from "../../typeScriptComp/marketing-ui/register-forms/illustration";
import RegisterForms5 from "../../typeScriptComp/marketing-ui/register-forms/social-media-auth";

import RegisterFormsTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/register-forms/default";
import RegisterFormsTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/register-forms/background-image";
import RegisterFormsTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/register-forms/description";
import RegisterFormsTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/register-forms/illustration";
import RegisterFormsTS5 from "!!raw-loader!../../typeScriptComp/marketing-ui/register-forms/social-media-auth";

import RegisterFormsHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/register-forms/default.html";
import RegisterFormsHTML2 from "!!raw-loader!../../htmlComp/marketing-ui/register-forms/background-image.html";
import RegisterFormsHTML3 from "!!raw-loader!../../htmlComp/marketing-ui/register-forms/description.html";
import RegisterFormsHTML4 from "!!raw-loader!../../htmlComp/marketing-ui/register-forms/illustration.html";
import RegisterFormsHTML5 from "!!raw-loader!../../htmlComp/marketing-ui/register-forms/social-media.html";
import PreviewCodeSection from "../../subComponent/PreviewCode/PreviceCodeSection";
import BlockPageBreadcrumb from "../../components/block-breadcrumb";

const ComponentData = [
  {
    id: uuidv4(),
    component: RegisterForms1,
    rawString_typeScript: RegisterFormsTS1,
    rawString_html: RegisterFormsHTML1,
    title: "Default register page",
    description:
      "This example can be used to allow users to create an account on your website using their email address and password and also a checkbox with the terms and conditions as a requirement.",
  },
  {
    id: uuidv4(),
    component: RegisterForms2,
    rawString_typeScript: RegisterFormsTS2,
    rawString_html: RegisterFormsHTML2,
    title: "Background image",
    description:
      "Use this register form example to show a background image on the whole page to create an immersive look.",
  },
  {
    id: uuidv4(),
    component: RegisterForms3,
    rawString_typeScript: RegisterFormsTS3,
    rawString_html: RegisterFormsHTML3,
    title: "Register form with description",
    description:
      "Use this registration form to also show a description of your website on the right side of the page.",
  },
  {
    id: uuidv4(),
    component: RegisterForms4,
    rawString_typeScript: RegisterFormsTS4,
    rawString_html: RegisterFormsHTML4,
    title: "Register with illustration",
    description:
      "Get started with this example of a registration form with multiple data, social media authentication, and a visually impactful 3D illustration on the right side of the page.",
  },
  {
    id: uuidv4(),
    component: RegisterForms5,
    rawString_typeScript: RegisterFormsTS5,
    rawString_html: RegisterFormsHTML5,
    title: "Social media authentication",
    description:
      "Use this example to allow users to authenticate using their social media accounts such as Google or Apple and also a list of features on the left side of the page.",
  },
];

const RegisterForms = () => {
  return (
    <>
      <BlockPageBreadcrumb
        title="Register Form"
        description="Use a collection of register pages to let your users create an account on your website based on multiple layouts, social media authentication, and more."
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

export default RegisterForms;
