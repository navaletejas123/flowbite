import React from 'react'
import { v4 as uuidv4 } from 'uuid';

import FeatureSection1 from "../../typeScriptComp/marketing-ui/feature-sections/default"
import FeatureSection2 from "../../typeScriptComp/marketing-ui/feature-sections/alternate"
import FeatureSection3 from "../../typeScriptComp/marketing-ui/feature-sections/card-list"
import FeatureSection4 from "../../typeScriptComp/marketing-ui/feature-sections/comparison"
import FeatureSection5 from "../../typeScriptComp/marketing-ui/feature-sections/cta-list"
import FeatureSection6 from "../../typeScriptComp/marketing-ui/feature-sections/description-icon-list"
import FeatureSection7 from "../../typeScriptComp/marketing-ui/feature-sections/icon-list-cta"
import FeatureSection8 from "../../typeScriptComp/marketing-ui/feature-sections/icons-list"
import FeatureSection9 from "../../typeScriptComp/marketing-ui/feature-sections/rounded-icons"
import FeatureSection10 from "../../typeScriptComp/marketing-ui/feature-sections/image-list"



import FeatureSectionTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/feature-sections/default"
import FeatureSectionTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/feature-sections/alternate"
import FeatureSectionTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/feature-sections/card-list"
import FeatureSectionTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/feature-sections/comparison"
import FeatureSectionTS5 from "!!raw-loader!../../typeScriptComp/marketing-ui/feature-sections/cta-list"
import FeatureSectionTS6 from "!!raw-loader!../../typeScriptComp/marketing-ui/feature-sections/description-icon-list"
import FeatureSectionTS7 from "!!raw-loader!../../typeScriptComp/marketing-ui/feature-sections/icon-list-cta"
import FeatureSectionTS8 from "!!raw-loader!../../typeScriptComp/marketing-ui/feature-sections/icons-list"
import FeatureSectionTS9 from "!!raw-loader!../../typeScriptComp/marketing-ui/feature-sections/rounded-icons"
import FeatureSectionTS10 from "!!raw-loader!../../typeScriptComp/marketing-ui/feature-sections/image-list"


import FeatureSectionHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/feature-sections/default.html"
import FeatureSectionHTML2 from "!!raw-loader!../../htmlComp/marketing-ui/feature-sections/alternate.html"
import FeatureSectionHTML3 from "!!raw-loader!../../htmlComp/marketing-ui/feature-sections/card-list.html"
import FeatureSectionHTML4 from "!!raw-loader!../../htmlComp/marketing-ui/feature-sections/comparison.html"
import FeatureSectionHTML5 from "!!raw-loader!../../htmlComp/marketing-ui/feature-sections/cta-list.html"
import FeatureSectionHTML6 from "!!raw-loader!../../htmlComp/marketing-ui/feature-sections/description-icon-list.html"
import FeatureSectionHTML7 from "!!raw-loader!../../htmlComp/marketing-ui/feature-sections/icon-list-cta.html"
import FeatureSectionHTML8 from "!!raw-loader!../../htmlComp/marketing-ui/feature-sections/icons-list.html"
import FeatureSectionHTML9 from "!!raw-loader!../../htmlComp/marketing-ui/feature-sections/icons.html"
import FeatureSectionHTML10 from "!!raw-loader!../../htmlComp/marketing-ui/feature-sections/image-list.html"

import BlockPageBreadcrumb from '../../components/block-breadcrumb';

import PreviewCodeSection from '../../subComponent/PreviewCode/PreviceCodeSection';
import BlockSection from '../../components/block-section';


const ComponentData = [
    {
        id: uuidv4(),
        component: FeatureSection1,
        rawString_typeScript: FeatureSectionTS1,
        rawString_html: FeatureSectionHTML1,
        title: "Default feature list",
        description: "Get started with this default example of feature items based on a grid layout where you can show up to three items on a row featuring an icon, title and description."
    },
    {
        id: uuidv4(),
        component: FeatureSection2,
        rawString_typeScript: FeatureSectionTS2,
        rawString_html: FeatureSectionHTML2,
        title: "Alternate image with feature list",
        description: "Get started with this example if you want to alternate an image and feature list next to each other and improve the visual attractiveness of the page."
    },
    {
        id: uuidv4(),
        component: FeatureSection3,
        rawString_typeScript: FeatureSectionTS3,
        rawString_html: FeatureSectionHTML3,
        title: "Feature list cards",
        description: "Use this example to showcase a list of features with an icon box, heading and description inside a card with up to four items on a row."
    },
    {
        id: uuidv4(),
        component: FeatureSection4,
        rawString_typeScript: FeatureSectionTS4,
        rawString_html: FeatureSectionHTML4,
        title: "Comparison cards",
        description: "Get started with this example of feature list cards where you can compare your website's features with a competitor's one."
    },
    {
        id: uuidv4(),
        component: FeatureSection5,
        rawString_typeScript: FeatureSectionTS5,
        rawString_html: FeatureSectionHTML5,
        title: "Feature list with CTAs",
        description: "Get started with this example to show a CTA link after each feature item including an icon, title and description."
    },
    {
        id: uuidv4(),
        component: FeatureSection6,
        rawString_typeScript: FeatureSectionTS6,
        rawString_html: FeatureSectionHTML6,
        title: "Description with feature list icons",
        description: "Use this example if you also want to show a heading and description next to a list of feature list items with an icon, title, and description."
    },
    {
        id: uuidv4(),
        component: FeatureSection7,
        rawString_typeScript: FeatureSectionTS7,
        rawString_html: FeatureSectionHTML7,
        title: "Feature icons and CTA",
        description: "This example can be used to show two feature items with a heading and description and a CTA link below."
    },
    {
        id: uuidv4(),
        component: FeatureSection8,
        rawString_typeScript: FeatureSectionTS8,
        rawString_html: FeatureSectionHTML8,
        title: "Feature list with icons",
        description: "Use this example if you want to create a sub-list of feature items using the check icon and increase the conversion rate of your website visitors."
    },
    {
        id: uuidv4(),
        component: FeatureSection9,
        rawString_typeScript: FeatureSectionTS9,
        rawString_html: FeatureSectionHTML9,
        title: "Feature section with rounded icons",
        description: "Use this example to show a list of features with rounded background icons, a title, a description, and a CTA button at the end of the section."
    },
    {
        id: uuidv4(),
        component: FeatureSection10,
        rawString_typeScript: FeatureSectionTS10,
        rawString_html: FeatureSectionHTML10,
        title: "Image with feature list and CTAs",
        description: "This example can be used if you also want to show a visual image and a CTA link below each feature list item."
    },


]

const FeatureSection = () => {
    return (
        <>
            <BlockPageBreadcrumb
                title="Feature Sections"
                description="Get started with a collection of responsive website sections built with Tailwind CSS to showcase a list of features that your product or company offers."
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

export default FeatureSection