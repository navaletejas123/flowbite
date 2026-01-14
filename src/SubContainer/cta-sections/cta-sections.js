import React from 'react'
import { v4 as uuidv4 } from 'uuid';

import CTASection1 from "../../typeScriptComp/marketing-ui/cta-sections/cards-icons"
import CTASection2 from "../../typeScriptComp/marketing-ui/cta-sections/default"
import CTASection3 from "../../typeScriptComp/marketing-ui/cta-sections/email-signup"
import CTASection4 from "../../typeScriptComp/marketing-ui/cta-sections/finance-trading"
import CTASection5 from "../../typeScriptComp/marketing-ui/cta-sections/heading-cta"
import CTASection6 from "../../typeScriptComp/marketing-ui/cta-sections/image-cta-button"
import CTASection7 from "../../typeScriptComp/marketing-ui/cta-sections/two-cards"
import CTASection8 from "../../typeScriptComp/marketing-ui/cta-sections/mobile-app"
import CTASection9 from "../../typeScriptComp/marketing-ui/cta-sections/qr-code"
import CTASection10 from "../../typeScriptComp/marketing-ui/cta-sections/tabs"



import CTASectionTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/cta-sections/cards-icons"
import CTASectionTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/cta-sections/default"
import CTASectionTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/cta-sections/email-signup"
import CTASectionTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/cta-sections/finance-trading"
import CTASectionTS5 from "!!raw-loader!../../typeScriptComp/marketing-ui/cta-sections/heading-cta"
import CTASectionTS6 from "!!raw-loader!../../typeScriptComp/marketing-ui/cta-sections/image-cta-button"
import CTASectionTS7 from "!!raw-loader!../../typeScriptComp/marketing-ui/cta-sections/two-cards"

import CTASectionTS8 from "!!raw-loader!../../typeScriptComp/marketing-ui/cta-sections/mobile-app"
import CTASectionTS9 from "!!raw-loader!../../typeScriptComp/marketing-ui/cta-sections/qr-code"
import CTASectionTS10 from "!!raw-loader!../../typeScriptComp/marketing-ui/cta-sections/tabs"



import CTASectionHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/cta-sections/cards-icons.html"
import CTASectionHTML2 from "!!raw-loader!../../htmlComp/marketing-ui/cta-sections/default.html"
import CTASectionHTML3 from "!!raw-loader!../../htmlComp/marketing-ui/cta-sections/email-signup.html"
import CTASectionHTML4 from "!!raw-loader!../../htmlComp/marketing-ui/cta-sections/finance-trading.html"
import CTASectionHTML5 from "!!raw-loader!../../htmlComp/marketing-ui/cta-sections/heading-cta.html"
import CTASectionHTML6 from "!!raw-loader!../../htmlComp/marketing-ui/cta-sections/image-cta-button.html"

import CTASectionHTML7 from "!!raw-loader!../../htmlComp/marketing-ui/cta-sections/mobile-app.html"
import CTASectionHTML8 from "!!raw-loader!../../htmlComp/marketing-ui/cta-sections/qr-code.html"
import BlockPageBreadcrumb from '../../components/block-breadcrumb';
import PreviewCodeSection from '../../subComponent/PreviewCode/PreviceCodeSection';
import BlockSection from '../../components/block-section';
import { capitalizeString } from '../../common/capatalize';




const ComponentData = [
    {
        id: uuidv4(),
        component: CTASection1,
        rawString_typeScript: CTASectionTS1,
        rawString_html: CTASectionHTML1,
        title: "Card CTAs with icons",
        description: "Use this website section to show multiple cards CTA elements with icons alongside a heading and paragraphs."
    },
    {
        id: uuidv4(),
        component: CTASection2,
        rawString_typeScript: CTASectionTS2,
        rawString_html: CTASectionHTML2,
        title: "Default CTA section",
        description: "Use this example to show a simple heading, paragraph, and a couple of CTA buttons to encourage users to take action."
    },
    {
        id: uuidv4(),
        component: CTASection3,
        rawString_typeScript: CTASectionTS3,
        rawString_html: CTASectionHTML3,
        title: "Email sign-up CTA",
        description: "Use this example to let users sign up for your newsletter or application by providing their email using the sign-up form and privacy notice."
    },
    {
        id: uuidv4(),
        component: CTASection4,
        rawString_typeScript: CTASectionTS4,
        rawString_html: CTASectionHTML4,
        title: "Financial trading CTA",
        description: "Use this data-rich section with financial information for stock or crypto exchanges and encourage users to sign up for a trading account."
    },
    {
        id: uuidv4(),
        component: CTASection5,
        rawString_typeScript: CTASectionTS5,
        rawString_html: CTASectionHTML5,
        title: "Heading with CTA button",
        description: "Use this simple yet effective CTA section with a heading, short paragraph, and a button to encourage users to start a free trial."
    },
    {
        id: uuidv4(),
        component: CTASection6,
        rawString_typeScript: CTASectionTS6,
        rawString_html: CTASectionHTML6,
        title: "Image with CTA button",
        description: "Use this example to show an image or app screenshot next to the CTA button to provide additional visual impact."
    },
    {
        id: uuidv4(),
        component: CTASection7,
        rawString_typeScript: CTASectionTS7,
        rawString_html: CTASectionHTML7,
        title: "CTA with two cards and images",
        description: "This example can be used to show a couple of cards with an image, description, progress bar, and CTA button for detailed information."
    },
    {
        id: uuidv4(),
        component: CTASection8,
        rawString_typeScript: CTASectionTS8,
        rawString_html: CTASectionHTML8,
        title: "Mobile app download",
        description: "Use this section to encourage users to download your mobile application by providing two CTA buttons for App Store and Google Play."
    },
    {
        id: uuidv4(),
        component: CTASection9,
        rawString_typeScript: CTASectionTS9,
        rawString_html: "HTML file is not available ",
        title: "QR code CTA",
        description: "Use this example to show a QR (quick response) code that your users can scan with their device and interact with another page or application."
    },
    {
        id: uuidv4(),
        component: CTASection10,
        rawString_typeScript: CTASectionTS10,
        rawString_html: "HTML file is not available ",
        title: "CTA section with tabs and mobile app",
        description: "Use this component to show a CTA section with tabs and a preview of the mobile application inside a phone mockup frame."
    },


]


const CTASection = () => {
    return (
        <>
            <BlockPageBreadcrumb
                title="CTA Sections"
                description="The CTA (call to action) website sections can be used anywhere on your website to encourage your users to take any action, such as creating a new account."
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
                            description={obj?.description}
                        />

                    );
                })}
            </div>

        </>
    )
}

export default CTASection