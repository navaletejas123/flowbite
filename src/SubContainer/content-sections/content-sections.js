import React from 'react'
import { v4 as uuidv4 } from 'uuid';


import ContactSection1 from "../../typeScriptComp/marketing-ui/content-sections/card-images"
import ContactSection2 from "../../typeScriptComp/marketing-ui/content-sections/feature-list"
import ContactSection3 from "../../typeScriptComp/marketing-ui/content-sections/heading-description"
import ContactSection4 from "../../typeScriptComp/marketing-ui/content-sections/heading-images"
import ContactSection5 from "../../typeScriptComp/marketing-ui/content-sections/social-proof"
import ContactSection6 from "../../typeScriptComp/marketing-ui/content-sections/table-contents"
import ContactSection7 from "../../typeScriptComp/marketing-ui/content-sections/two-columns"
import ContactSection8 from "../../typeScriptComp/marketing-ui/content-sections/video-embed"


import ContactSectionTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/content-sections/card-images"
import ContactSectionTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/content-sections/feature-list"
import ContactSectionTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/content-sections/heading-description"
import ContactSectionTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/content-sections/heading-images"
import ContactSectionTS5 from "!!raw-loader!../../typeScriptComp/marketing-ui/content-sections/social-proof"
import ContactSectionTS6 from "!!raw-loader!../../typeScriptComp/marketing-ui/content-sections/table-contents"
import ContactSectionTS7 from "!!raw-loader!../../typeScriptComp/marketing-ui/content-sections/two-columns"
import ContactSectionTS8 from "!!raw-loader!../../typeScriptComp/marketing-ui/content-sections/video-embed"



import ContactSectionHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/content-sections/card-images.html"

import ContactSectionHTML3 from "!!raw-loader!../../htmlComp/marketing-ui/content-sections/heading-description.html"
import ContactSectionHTML4 from "!!raw-loader!../../htmlComp/marketing-ui/content-sections/heading-images.html"
import ContactSectionHTML5 from "!!raw-loader!../../htmlComp/marketing-ui/content-sections/social-proof.html"

import ContactSectionHTML8 from "!!raw-loader!../../htmlComp/marketing-ui/content-sections/video-embed.html"
import PreviewCodeSection from '../../subComponent/PreviewCode/PreviceCodeSection';
import BlockPageBreadcrumb from '../../components/block-breadcrumb';



const ComponentData = [
    {
        id: uuidv4(),
        component: ContactSection1,
        rawString_typeScript: ContactSectionTS1,
        rawString_html: ContactSectionHTML1,
        title: "Content card images",
        description: "Get started with this website section to show at least three cards with images relative to the descriptive heading and paragraphs."
    },
    {
        id: uuidv4(),
        component: ContactSection2,
        rawString_typeScript: ContactSectionTS2,
        rawString_html: "HTML file is not available ",
        title: "Content section with logo, CTA links, image, and feature list",
        description: "This example can be used to show the logo, a couple of links, a featured image, text, and a feature list as a content section."
    },
    {
        id: uuidv4(),
        component: ContactSection3,
        rawString_typeScript: ContactSectionTS3,
        rawString_html: ContactSectionHTML3,
        title: "Heading with description",
        description: "Use this example to show a heading with a paragraph and a CTA link anywhere on your page relative to other sections."
    },
    {
        id: uuidv4(),
        component: ContactSection4,
        rawString_typeScript: ContactSectionTS4,
        rawString_html: ContactSectionHTML4,
        title: "Images with heading and description",
        description: "Use this example to show a couple of images next to a heading and paragraph to provide visual impact to your users."
    },
    {
        id: uuidv4(),
        component: ContactSection5,
        rawString_typeScript: ContactSectionTS5,
        rawString_html: ContactSectionHTML5,
        title: "Social proof content",
        description: "Use this example to show a set of statistical numbers that provide social proof to your users next to the heading and paragraphs."
    },
    {
        id: uuidv4(),
        component: ContactSection6,
        rawString_typeScript: ContactSectionTS6,
        rawString_html: "HTML file is not available ",
        title: "Table of contents card",
        description: "Use this example to show the table of contents of a book or online course based on chapters and description with a CTA button."
    },
    {
        id: uuidv4(),
        component: ContactSection7,
        rawString_typeScript: ContactSectionTS7,
        rawString_html: "HTML file is not available ",
        title: "Heading with description (two columns)",
        description: "This example can be used to show another block of text next to the classic heading with the paragraph and CTA link version."
    },
    {
        id: uuidv4(),
        component: ContactSection8,
        rawString_typeScript: ContactSectionTS8,
        rawString_html: ContactSectionHTML8,
        title: "Video embed content",
        description: "Use this website section to show a video embedded from YouTube (or another platform) next to the content area of the heading and paragraphs."
    },


]
const ContactSection = () => {
    return (
        <>
            <BlockPageBreadcrumb
                title="Content Sections"
                description="Choose one of these website sections to show extra content relative to the other sections on the page such as a gallery of images, description texts, and more."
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

export default ContactSection