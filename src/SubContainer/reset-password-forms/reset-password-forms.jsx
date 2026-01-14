import React from "react";
import { v4 as uuidv4 } from "uuid";

import ResetPasswordForms1 from "../../typeScriptComp/marketing-ui/reset-password-forms/default";
import ResetPasswordForms2 from "../../typeScriptComp/marketing-ui/reset-password-forms/background-image";
import ResetPasswordForms3 from "../../typeScriptComp/marketing-ui/reset-password-forms/description";
import ResetPasswordForms4 from "../../typeScriptComp/marketing-ui/reset-password-forms/features-list";
import ResetPasswordForms5 from "../../typeScriptComp/marketing-ui/reset-password-forms/illustration";

import ResetPasswordFormsTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/reset-password-forms/default";
import ResetPasswordFormsTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/reset-password-forms/background-image";
import ResetPasswordFormsTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/reset-password-forms/description";
import ResetPasswordFormsTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/reset-password-forms/features-list";
import ResetPasswordFormsTS5 from "!!raw-loader!../../typeScriptComp/marketing-ui/reset-password-forms/illustration";

import ResetPasswordFormsHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/reset-password-forms/default.html";
import ResetPasswordFormsHTML2 from "!!raw-loader!../../htmlComp/marketing-ui/reset-password-forms/background-image.html";
import ResetPasswordFormsHTML3 from "!!raw-loader!../../htmlComp/marketing-ui/reset-password-forms/description.html";
import ResetPasswordFormsHTML4 from "!!raw-loader!../../htmlComp/marketing-ui/reset-password-forms/features.html";
import ResetPasswordFormsHTML5 from "!!raw-loader!../../htmlComp/marketing-ui/reset-password-forms/illustration.html";
import BlockPageBreadcrumb from "../../components/block-breadcrumb";
import PreviewCodeSection from "../../subComponent/PreviewCode/PreviceCodeSection";

const ComponentData = [
  {
    id: uuidv4(),
    component: ResetPasswordForms1,
    rawString_typeScript: ResetPasswordFormsTS1,
    rawString_html: ResetPasswordFormsHTML1,
    title: "Default reset password page",
    description:
      "Use this example with an email input and two password input fields to let the user change their password after receiving the account recovery email.",
  },
  {
    id: uuidv4(),
    component: ResetPasswordForms2,
    rawString_typeScript: ResetPasswordFormsTS2,
    rawString_html: ResetPasswordFormsHTML2,
    title: "Reset password page with background image",
    description:
      "This example can be used to apply a background image to the whole page and position the forgot password form in the center of it.",
  },
  {
    id: uuidv4(),
    component: ResetPasswordForms3,
    rawString_typeScript: ResetPasswordFormsTS3,
    rawString_html: ResetPasswordFormsHTML3,
    title: "Reset password page with description",
    description:
      "Use this example to also show a heading with description next to the reset password form.",
  },
  {
    id: uuidv4(),
    component: ResetPasswordForms4,
    rawString_typeScript: ResetPasswordFormsTS4,
    rawString_html: ResetPasswordFormsHTML4,
    title: "Reset password form with features list",
    description:
      "Use this example to also show a list of features about your website next to the reset password form.",
  },
  {
    id: uuidv4(),
    component: ResetPasswordForms5,
    rawString_typeScript: ResetPasswordFormsTS5,
    rawString_html: ResetPasswordFormsHTML5,
    title: "Reset password page with illustration",
    description:
      "Use this example to also show a visually impactful illustration image next to the reset password form.",
  },
];


const ResetPasswordForms = () => {
  return (
    <>
      <BlockPageBreadcrumb
        title="Header"
        description="Get started with the header component for the navigation of a website featuring multi-level dropdowns, mega-menus, search bars, language selectors, and more."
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

export default ResetPasswordForms;
