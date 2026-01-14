import React from 'react'

import UserOnboarding1 from "../../typeScriptComp/marketing-ui/user-onboarding/account-details"
import UserOnboarding2 from "../../typeScriptComp/marketing-ui/user-onboarding/account-type"
import UserOnboarding3 from "../../typeScriptComp/marketing-ui/user-onboarding/email-verification"
import UserOnboarding4 from "../../typeScriptComp/marketing-ui/user-onboarding/success-message"

import UserOnboardingTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/user-onboarding/account-details"
import UserOnboardingTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/user-onboarding/account-type"
import UserOnboardingTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/user-onboarding/email-verification"
import UserOnboardingTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/user-onboarding/success-message"



import UserOnboardingHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/user-onboarding/account-details.html"
import UserOnboardingHTML2 from "!!raw-loader!../../htmlComp/marketing-ui/user-onboarding/account-type.html"
import UserOnboardingHTML3 from "!!raw-loader!../../htmlComp/marketing-ui/user-onboarding/email-verification.html"
import UserOnboardingHTML4 from "!!raw-loader!../../htmlComp/marketing-ui/user-onboarding/success-message.html"
import PreviewCodeSection from '../../subComponent/PreviewCode/PreviceCodeSection'
import BlockPageBreadcrumb from '../../components/block-breadcrumb'



const ComponentData = [
    {
        id: 1,
        component: UserOnboarding1,
        rawString_typeScript: UserOnboardingTS1,
        rawString_html: UserOnboardingHTML1,
        title: "Account details",
        description: "Use this step from the user onboarding process to ask for details such as the email address, full name, password, country and phone number."
    },
    {
        id: 2,
        component: UserOnboarding2,
        rawString_typeScript: UserOnboardingTS2,
        rawString_html: UserOnboardingHTML2,
        title: "Choose account type",
        description: "Use this example as the first step of the user onboarding process to ask what type of account would your user like to create (ie. business or individual)."
    },
    {
        id: 3,
        component: UserOnboarding3,
        rawString_typeScript: UserOnboardingTS3,
        rawString_html: UserOnboardingHTML3,
        title: "Email verification with 6-digit code",
        description: "Use this page to verify the email address of the user by sending a 6-digit code that has to be applied to this page before the account can be activated"
    },
    {
        id: 4,
        component: UserOnboarding4,
        rawString_typeScript: UserOnboardingTS4,
        rawString_html: UserOnboardingHTML4,
        title: "Success message",
        description: "Use the success message page as the last step of the onboarding process before the user can access their application dashboard interface and log into their account."
    },
]
const UserOnboarding = () => {
    return (
        <>
            <BlockPageBreadcrumb
                title="User Onboarding"
                description="Use a collection of user onboarding pages to increase the chances of the adoption of your software by improving the introduction phase of your product."
            />
            {ComponentData.map((obj) => {
                return (
                    <PreviewCodeSection
                        title={obj?.title}
                        key={obj?.id}
                        Component={obj?.component}
                        rawString_typeScript={obj?.rawString_typeScript}
                        rawString_HTML={obj?.rawString_html}
                    />
                );
            })}
        </>
    )
}

export default UserOnboarding