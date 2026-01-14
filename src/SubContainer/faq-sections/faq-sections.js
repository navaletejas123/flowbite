import React from 'react'


import { v4 as uuidv4 } from 'uuid';

import FaqSection1 from "../../typeScriptComp/marketing-ui/faq-sections/default"
import FaqSection2 from "../../typeScriptComp/marketing-ui/faq-sections/accordion"
import FaqSection3 from "../../typeScriptComp/marketing-ui/faq-sections/grid-layout"
import FaqSection4 from "../../typeScriptComp/marketing-ui/faq-sections/help-center"
import FaqSection5 from "../../typeScriptComp/marketing-ui/faq-sections/help-center-search"



import FaqSectionTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/faq-sections/default"
import FaqSectionTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/faq-sections/accordion"
import FaqSectionTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/faq-sections/grid-layout"
import FaqSectionTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/faq-sections/help-center"
import FaqSectionTS5 from "!!raw-loader!../../typeScriptComp/marketing-ui/faq-sections/help-center-search"


import FaqSectionHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/faq-sections/default.html"
import FaqSectionHTML2 from "!!raw-loader!../../htmlComp/marketing-ui/faq-sections/accordion.html"
import FaqSectionHTML3 from "!!raw-loader!../../htmlComp/marketing-ui/faq-sections/grid-layout.html"
import FaqSectionHTML4 from "!!raw-loader!../../htmlComp/marketing-ui/faq-sections/help-center.html"
import FaqSectionHTML5 from "!!raw-loader!../../htmlComp/marketing-ui/faq-sections/help-center-search.html"

import BlockPageBreadcrumb from '../../components/block-breadcrumb';
import PreviewCodeSection from '../../subComponent/PreviewCode/PreviceCodeSection';
import BlockSection from '../../components/block-section';



const ComponentData = [
    {
        id: uuidv4(),
        component: FaqSection1,
        rawString_typeScript: FaqSectionTS1,
        rawString_html: FaqSectionHTML1,
        title: "Default FAQ section",
        description: "Use this simple example of a FAQ section to show a list of questions and answers based on two columns and a question mark icon."
    },
    {
        id: uuidv4(),
        component: FaqSection2,
        rawString_typeScript: FaqSectionTS2,
        rawString_html: FaqSectionHTML2,
        title: "FAQ as accordion",
        description: "This example is based on the Accordion component from Flowbite and it can be used to only expand the answer to each question based on user interaction."
    },
    {
        id: uuidv4(),
        component: FaqSection3,
        rawString_typeScript: FaqSectionTS3,
        rawString_html: FaqSectionHTML3,
        title: "Example with three columns",
        description: "Use this example if you want to show up to three FAQ items for every row and place them below a pricing section for increased conversion rate."
    },
    {
        id: uuidv4(),
        component: FaqSection4,
        rawString_typeScript: FaqSectionTS4,
        rawString_html: FaqSectionHTML4,
        title: "Help center",
        description: "This is an advanced example that you can use to allow the user to search for questions and also show a list of helpful links inside cards."
    },
    {
        id: uuidv4(),
        component: FaqSection5,
        rawString_typeScript: FaqSectionTS5,
        rawString_html: FaqSectionHTML5,
        title: "Search bar with links",
        description: "Use this example to enable the possibility to search for questions and answers and also show a list of helpful links to commonly asked questions."
    },



]


const FaqSection = () => {
    return (
        <>
            <BlockPageBreadcrumb
                title="FAQ Sections"
                description="Get started with a collection of FAQ (frequently asked questions) sections to show a list of questions and answers to your website visitors and users."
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

export default FaqSection