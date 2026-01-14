import React from 'react'
import { v4 as uuidv4 } from 'uuid';

import CustomerLogos1 from "../../typeScriptComp/marketing-ui/customer-logos/default"
import CustomerLogos2 from "../../typeScriptComp/marketing-ui/customer-logos/4-columns"
import CustomerLogos3 from "../../typeScriptComp/marketing-ui/customer-logos/cards-with-cta"
import CustomerLogos4 from "../../typeScriptComp/marketing-ui/customer-logos/cards-with-description"
import CustomerLogos5 from "../../typeScriptComp/marketing-ui/customer-logos/heading-grid-layout"


import CustomerLogosTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/customer-logos/default"
import CustomerLogosTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/customer-logos/4-columns"
import CustomerLogosTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/customer-logos/cards-with-cta"
import CustomerLogosTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/customer-logos/cards-with-description"
import CustomerLogosTS5 from "!!raw-loader!../../typeScriptComp/marketing-ui/customer-logos/heading-grid-layout"

import CustomerLogosHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/customer-logos/default.html"

import CustomerLogosHTML3 from "!!raw-loader!../../htmlComp/marketing-ui/customer-logos/cards-with-cta.html"
import CustomerLogosHTML4 from "!!raw-loader!../../htmlComp/marketing-ui/customer-logos/cards-with-description.html"
import CustomerLogosHTML5 from "!!raw-loader!../../htmlComp/marketing-ui/customer-logos/heading-grid-layout.html"
import PreviewCodeSection from '../../subComponent/PreviewCode/PreviceCodeSection';
import BlockPageBreadcrumb from '../../components/block-breadcrumb';


const ComponentData = [
    {
        id: uuidv4(),
        component: CustomerLogos1,
        rawString_typeScript: CustomerLogosTS1,
        rawString_html: CustomerLogosHTML1,
        title: "Default customer logos",
        description: "Use this example to show a list of logos of the companies that have used your product or worked with to provide strong social proof to your website visitors."
    },
    {
        id: uuidv4(),
        component: CustomerLogos2,
        rawString_typeScript: CustomerLogosTS2,
        rawString_html: "HTML file is not available",
        title: "Clients logo grid with 4 columns",
        description: "Use this example to show a list of clients in a grid layout with four columns featuring a logo, description, and link to the website of the customer."
    },
    {
        id: uuidv4(),
        component: CustomerLogos3,
        rawString_typeScript: CustomerLogosTS3,
        rawString_html: CustomerLogosHTML3,
        title: "Customer logo cards and CTAs",
        description: "Get started with this example to also show two CTA elements next to a list of customer logos inside cards with up to four items on a row."
    },
    {
        id: uuidv4(),
        component: CustomerLogos4,
        rawString_typeScript: CustomerLogosTS4,
        rawString_html: CustomerLogosHTML4,
        title: "Customer logo cards with description",
        description: "Use this example to show a short description and CTA link after the logo of each company."
    },
    {
        id: uuidv4(),
        component: CustomerLogos5,
        rawString_typeScript: CustomerLogosTS5,
        rawString_html: CustomerLogosHTML5,
        title: "Heading with grid layout logos",
        description: "This example can be used to also show a heading text next to a list of customer logos based on a responsive grid layout."
    },
]



const CustomerLogos = () => {
    return (
        <>

            <BlockPageBreadcrumb
                title="Customer Logos"
                description="This website section can be used as a social proof incentive to convince your potential clients by showcasing popular companies that you've collaborated with."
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

export default CustomerLogos