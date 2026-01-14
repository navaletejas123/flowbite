import React from 'react'

import LoginForm1 from "../../typeScriptComp/marketing-ui/login-forms/default"
import LoginForm2 from "../../typeScriptComp/marketing-ui/login-forms/background-image"
import LoginForm3 from "../../typeScriptComp/marketing-ui/login-forms/description"
import LoginForm4 from "../../typeScriptComp/marketing-ui/login-forms/illustration"
import LoginForm5 from "../../typeScriptComp/marketing-ui/login-forms/social-media"

import LoginFormTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/login-forms/default"
import LoginFormTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/login-forms/background-image"
import LoginFormTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/login-forms/description"
import LoginFormTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/login-forms/illustration"
import LoginFormTS5 from "!!raw-loader!../../typeScriptComp/marketing-ui/login-forms/social-media"


import LoginFormHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/login-forms/default.html"
import LoginFormHTML2 from "!!raw-loader!../../htmlComp/marketing-ui/login-forms/background-image.html"
import LoginFormHTML3 from "!!raw-loader!../../htmlComp/marketing-ui/login-forms/description.html"
import LoginFormHTML4 from "!!raw-loader!../../htmlComp/marketing-ui/login-forms/illustration.html"
import LoginFormHTML5 from "!!raw-loader!../../htmlComp/marketing-ui/login-forms/social-media.html"
import PreviewCodeSection from '../../subComponent/PreviewCode/PreviceCodeSection'
import BlockPageBreadcrumb from '../../components/block-breadcrumb'



const ComponentData = [
  {
    id: 1,
    component: LoginForm1,
    rawString_typeScript: LoginFormTS1,
    rawString_html: LoginFormHTML1,
    title: "Default login page",
    description: "This example includes a form with an email and password input accompanied by the logo and other helper texts and links to other authentication pages."

  },
  {
    id: 2,
    component: LoginForm2,
    rawString_typeScript: LoginFormTS2,
    rawString_html: LoginFormHTML2,
    title: "Background image",
    description: "Use this example to show a background image on the whole page with the login form in the center of it."
  },
  {
    id: 3,
    component: LoginForm3,
    rawString_typeScript: LoginFormTS3,
    rawString_html: LoginFormHTML3,
    title: "Login form with description",
    description: "Use this example of a page layout with two columns where on one side there is a login form and the other side a description of the website."
  },
  {
    id: 4,
    component: LoginForm4,
    rawString_typeScript: LoginFormTS4,
    rawString_html: LoginFormHTML4,
    title: "Login form with illustration",
    description: "Use this example to complement the login form with a visually impactful 3D illustration."
  },
  {
    id: 5,
    component: LoginForm5,
    rawString_typeScript: LoginFormTS5,
    title: "Social media login",
    description: "Use this example to alternatively allow users to authenticate using their social media accounts such as with Google, Apple, GitHub or Twitter."
  },
]


const Loginforms = () => {
  return (
    <>
      <BlockPageBreadcrumb
        title="Login Form"
        description="The login page can be used to allow users to authenticate inside your application based on a collection of templates from Flowbite and coded with Tailwind CSS."
      />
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
    </>


  )
}

export default Loginforms