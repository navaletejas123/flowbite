import React from 'react'

import AccountRecovery1 from "../../typeScriptComp/marketing-ui/account-recovery/default"
import AccountRecovery2 from "../../typeScriptComp/marketing-ui/account-recovery/background-image"
import AccountRecovery3 from "../../typeScriptComp/marketing-ui/account-recovery/description"
import AccountRecovery4 from "../../typeScriptComp/marketing-ui/account-recovery/feature-list"
import AccountRecovery5 from "../../typeScriptComp/marketing-ui/account-recovery/illustration"

import AccountRecoveryTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/account-recovery/default"
import AccountRecoveryTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/account-recovery/background-image"
import AccountRecoveryTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/account-recovery/description"
import AccountRecoveryTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/account-recovery/feature-list"
import AccountRecoveryTS5 from "!!raw-loader!../../typeScriptComp/marketing-ui/account-recovery/illustration"



import AccountRecoveryHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/account-recovery/default.html"
import AccountRecoveryHTML2 from "!!raw-loader!../../htmlComp/marketing-ui/account-recovery/background-image.html"
import AccountRecoveryHTML3 from "!!raw-loader!../../htmlComp/marketing-ui/account-recovery/description.html"
import AccountRecoveryHTML4 from "!!raw-loader!../../htmlComp/marketing-ui/account-recovery/feature-list.html"
import AccountRecoveryHTML5 from "!!raw-loader!../../htmlComp/marketing-ui/account-recovery/illustration.html"
import PreviewCodeSection from '../../subComponent/PreviewCode/PreviceCodeSection'
import BlockPageBreadcrumb from '../../components/block-breadcrumb'


const ComponentData = [
  {
    id: 1,
    component: AccountRecovery1,
    rawString_typeScript: AccountRecoveryTS1,
    rawString_html: AccountRecoveryHTML1,
    title: "Default forgot password page",
    description: "Use this example for users who forgot their password and send a recovery email to their address featuring the logo, email input, and submit button."
  },
  {
    id: 2,
    component: AccountRecovery2,
    rawString_typeScript: AccountRecoveryTS2,
    rawString_html: AccountRecoveryHTML2,
    title: "Forgot password with background image",
    description: "Use this example of a forgot password form with a background image applied to the whole page for a more immersive look."
  },
  {
    id: 3,
    component: AccountRecovery3,
    rawString_typeScript: AccountRecoveryTS3,
    rawString_html: AccountRecoveryHTML3,
    title: "Account recovery with description",
    description: "Use this example of an account recovery form with a description on the right side of the page."
  },
  {
    id: 4,
    component: AccountRecovery4,
    rawString_typeScript: AccountRecoveryTS4,
    rawString_html: AccountRecoveryHTML4,
    title: "Forgot password form with feature list",
    description: "Use this example of a forgot password page to show the account recovery form and a list of features on the left side of the page."
  },
  {
    id: 5,
    component: AccountRecovery5,
    rawString_typeScript: AccountRecoveryTS5,
    rawString_html: AccountRecoveryHTML5,
    title: "Recover account with illustration",
    description: "Use this example of an account recovery form with an illustration on the right side for a visual impact."
  },


]



const AccountRecovery = () => {
  return (
    <>
      <BlockPageBreadcrumb
        title="Account Recovery"
        description="Get started with account recovery (aka. forgot password) pages to allow users to reset their password using an email based on multiple layouts and styles."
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

export default AccountRecovery