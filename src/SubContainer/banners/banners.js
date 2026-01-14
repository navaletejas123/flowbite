import React from 'react'

import Banners1 from "../../typeScriptComp/marketing-ui/banners/default"
import Banners2 from "../../typeScriptComp/marketing-ui/banners/announcement"
import Banners3 from "../../typeScriptComp/marketing-ui/banners/cta"
import Banners4 from "../../typeScriptComp/marketing-ui/banners/informational"
import Banners5 from "../../typeScriptComp/marketing-ui/banners/launch"

import BannersTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/banners/default"
import BannersTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/banners/announcement"
import BannersTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/banners/cta"
import BannersTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/banners/informational"
import BannersTS5 from "!!raw-loader!../../typeScriptComp/marketing-ui/banners/launch"


import BannersHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/banners/default.html"
import BannersHTML2 from "!!raw-loader!../../htmlComp/marketing-ui/banners/announcement.html"
import BannersHTML3 from "!!raw-loader!../../htmlComp/marketing-ui/banners/cta-banner.html"
import BannersHTML4 from "!!raw-loader!../../htmlComp/marketing-ui/banners/informational.html"
import BannersHTML5 from "!!raw-loader!../../htmlComp/marketing-ui/banners/launch-banner.html"
import PreviewCodeSection from '../../subComponent/PreviewCode/PreviceCodeSection'
import BlockPageBreadcrumb from '../../components/block-breadcrumb'

const ComponentData = [
    {
        id: 1,
        component: Banners1,
        rawString_typeScript: BannersTS1,
        rawString_html: BannersHTML1,
        title: "Default banner",
        description: "Use this example of a discussable banner component to show extra information relative to the main content area of the page based on a sticky positition."
    },
    {
        id: 2,
        component: Banners2,
        rawString_typeScript: BannersTS2,
        rawString_html: BannersHTML2,
        title: "Announcement banner",
        description: "Use this example of a banner component to announce new features or changes to the website including a badge, description text and CTA link."
    },
    {
        id: 3,
        component: Banners3,
        rawString_typeScript: BannersTS3,
        rawString_html: BannersHTML3,
        title: "CTA banner",
        description: "Get started with this example of a banner component to also show a CTA button such as booking a call or signing up for a demo of a product."
    },
    {
        id: 4,
        component: Banners4,
        rawString_typeScript: BannersTS4,
        rawString_html: BannersHTML4,
        title: "Informational banner",
        description: "This example can be used to show informational context such as upcoming maintenance of the website positioned to the top side of the page."
    },
    {
        id: 5,
        component: Banners5,
        rawString_typeScript: BannersTS5,
        rawString_html: BannersHTML5,
        title: "Launch banner",
        description: "This example can be used if you launched a new feature or product on your website by providing the logo and a CTA link."
    },


]


const Banners = () => {
    return (
        <>
            <BlockPageBreadcrumb
                title="Banner"
                description="The banner component can be used to show extra information or enable interactions with the user without affecting the main content area of the website."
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

export default Banners