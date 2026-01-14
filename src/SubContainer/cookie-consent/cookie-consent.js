import React from 'react'
import { v4 as uuidv4 } from 'uuid';

import CookieConsent1 from "../../typeScriptComp/marketing-ui/cookie-consent/banner"
import CookieConsent2 from "../../typeScriptComp/marketing-ui/cookie-consent/gdpr-notice"
import CookieConsent3 from "../../typeScriptComp/marketing-ui/cookie-consent/modal"
import CookieConsent4 from "../../typeScriptComp/marketing-ui/cookie-consent/popup"

import CookieConsentTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/cookie-consent/banner"
import CookieConsentTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/cookie-consent/gdpr-notice"
import CookieConsentTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/cookie-consent/modal"
import CookieConsentTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/cookie-consent/popup"



import CookieConsentHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/cookie-consent/banner.html"
import CookieConsentHTML2 from "!!raw-loader!../../htmlComp/marketing-ui/cookie-consent/gdpr.html"
import CookieConsentHTML3 from "!!raw-loader!../../htmlComp/marketing-ui/cookie-consent/modal.html"
import CookieConsentHTML4 from "!!raw-loader!../../htmlComp/marketing-ui/cookie-consent/popup.html"
import PreviewCodeSection from '../../subComponent/PreviewCode/PreviceCodeSection'
import BlockPageBreadcrumb from '../../components/block-breadcrumb';




const ComponentData = [
    {
        id: uuidv4(),
        component: CookieConsent1,
        rawString_typeScript: CookieConsentTS1,
        rawString_html: CookieConsentHTML1,
        title: "Cookie banner",
        description : "his banner positioned at the bottom of the page can be used as an example to quickly ask for permission to store third-party cookies and collect personal information from your website visitors."
    },
    {
        id: uuidv4(),
        component: CookieConsent2,
        rawString_typeScript: CookieConsentTS2,
        rawString_html: CookieConsentHTML2,
        title: "GDPR notice",
        description : "Use this modal to show extended data about the cookies used on your website and allow your users to choose which privacy data to share for GDPR compliance."
    },
    {
        id: uuidv4(),
        component: CookieConsent3,
        rawString_typeScript: CookieConsentTS3,
        rawString_html: CookieConsentHTML3,
        title: "Cookie consent modal",
        description : "This modal can be used to show more information about the privacy and cookie policy before you ask the website visitors to allow the storage of third-party cookies."
    },
    {
        id: uuidv4(),
        component: CookieConsent4,
        rawString_typeScript: CookieConsentTS4,
        rawString_html: CookieConsentHTML4,
        title: "Cookie popup",
        description : "Use this simple cookie consent popup component on the bottom right part of your website to ask for permission to apply third-party cookies and collect personal information about your visitor."
    },


]

const CookieConsent = () => {
    return (
        <>

            <BlockPageBreadcrumb
                title="Cookie Consent"
                description="Get started with the cookie banner component to interact with the website visitor and enable them to decide whether you can collect their personal data or not."
            />
            <div className='flex flex-col gap-4'>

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
            </div>
        </>
    )
}

export default CookieConsent