import React from 'react'
import { v4 as uuidv4 } from 'uuid';

import Headers1 from "../../typeScriptComp/marketing-ui/headers/default"
import Headers2 from "../../typeScriptComp/marketing-ui/headers/centered"
import Headers3 from "../../typeScriptComp/marketing-ui/headers/dropdown"
import Headers4 from "../../typeScriptComp/marketing-ui/headers/mega-dropdown"
import Headers5 from "../../typeScriptComp/marketing-ui/headers/mega-menu"
import Headers6 from "../../typeScriptComp/marketing-ui/headers/search"
import Headers7 from "../../typeScriptComp/marketing-ui/headers/sub-navbar"
import Headers8 from "../../typeScriptComp/marketing-ui/headers/user-dropdown"


import HeadersTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/headers/default"
import HeadersTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/headers/centered"
import HeadersTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/headers/dropdown"
import HeadersTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/headers/mega-dropdown"
import HeadersTS5 from "!!raw-loader!../../typeScriptComp/marketing-ui/headers/mega-menu"
import HeadersTS6 from "!!raw-loader!../../typeScriptComp/marketing-ui/headers/search"
import HeadersTS7 from "!!raw-loader!../../typeScriptComp/marketing-ui/headers/sub-navbar"
import HeadersTS8 from "!!raw-loader!../../typeScriptComp/marketing-ui/headers/user-dropdown"


import HeadersHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/headers/default.html"
import HeadersHTML2 from "!!raw-loader!../../htmlComp/marketing-ui/headers/centered.html"
import HeadersHTML3 from "!!raw-loader!../../htmlComp/marketing-ui/headers/dropdown.html"
import HeadersHTML4 from "!!raw-loader!../../htmlComp/marketing-ui/headers/mega-dropdown.html"
import HeadersHTML5 from "!!raw-loader!../../htmlComp/marketing-ui/headers/mega-menu.html"
import HeadersHTML6 from "!!raw-loader!../../htmlComp/marketing-ui/headers/search.html"
import HeadersHTML7 from "!!raw-loader!../../htmlComp/marketing-ui/headers/sub-navbar.html"
import HeadersHTML8 from "!!raw-loader!../../htmlComp/marketing-ui/headers/user-dropdown.html"
import BlockPageBreadcrumb from '../../components/block-breadcrumb'
import PreviewCodeSection from '../../subComponent/PreviewCode/PreviceCodeSection'



const ComponentData = [
    {
        id: uuidv4(),
        component: Headers1,
        rawString_typeScript: HeadersTS1,
        rawString_html: HeadersHTML1,
        title: "Default header navigation",
        description: "Use this example of a responsive navigation bar for your website by showing multiple menu items, a few CTA buttons, and a hamburger icon to toggle the mobile view."
    },
    {
        id: uuidv4(),
        component: Headers2,
        rawString_typeScript: HeadersTS2,
        rawString_html: HeadersHTML2,
        title: "Header with centered logo",

        description: "This example can be often used if you want to highlight the branding of your company by placing the logo in the center of the navbar and the menu on the left side."
    },
    {
        id: uuidv4(),
        component: Headers3,
        rawString_typeScript: HeadersTS3,
        rawString_html: HeadersHTML3,
        title: "Header with dropdown menu",

        description: "Use this example if you want to create a multi-level dropdown element inside the header component based on the collapse feature from the core library."
    },
    {
        id: uuidv4(),
        component: Headers4,
        rawString_typeScript: HeadersTS4,
        rawString_html: HeadersHTML4,
        title: "Header with mega-dropdown",

        description: "You may want to use a more complex dropdown component for a menu item to showcase multiple categories and actions instead of a list of sub-menu items."
    },
    {
        id: uuidv4(),
        component: Headers5,
        rawString_typeScript: HeadersTS5,
        rawString_html: HeadersHTML5,
        title: "Header with mega menu",

        description: "This advanced example of a mega-menu navbar can be used to showcase multiple layers of menu items and website page categories."
    },
    {
        id: uuidv4(),
        component: Headers6,
        rawString_typeScript: HeadersTS6,
        rawString_html: HeadersHTML6,
        title: "Header with search bar",

        description: "Use this example if you want to enable a responsive search bar feature for your website visitors to submit a query search and return a list of page results."
    },

    {
        id: uuidv4(),
        component: Headers7,
        rawString_typeScript: HeadersTS7,
        rawString_html: HeadersHTML7,
        title: "Header with sub navbar",

        description: "Get started with this example of a double navbar where the sub-navbar can be used for the menu items and the right side of the component can highlight the CTA's of your website."
    },
    {
        id: uuidv4(),
        component: Headers8,
        rawString_typeScript: HeadersTS8,
        rawString_html: HeadersHTML8,
        title: "Header with user dropdown",

        description: "This is a great example if you want to show the avatar of a logged-in website visitor and a choice of pages relevant to the administration of their account."
    },



]




const Headers = () => {
    return (
        <>
            <BlockPageBreadcrumb
                title="Header"
                description="Get started with the header component for the navigation of a website featuring multi-level dropdowns, mega-menus, search bars, language selectors, and more."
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

export default Headers