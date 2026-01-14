import React from 'react'

import ErrorPages1 from "../../typeScriptComp/marketing-ui/500-pages/default"
import ErrorPages2 from "../../typeScriptComp/marketing-ui/500-pages/background-image"
import ErrorPages3 from "../../typeScriptComp/marketing-ui/500-pages/illustration"


import ErrorPagesTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/500-pages/default"
import ErrorPagesTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/500-pages/background-image"
import ErrorPagesTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/500-pages/illustration"

import ErrorPagesHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/500-pages/default.html"
import ErrorPagesHTML2 from "!!raw-loader!../../htmlComp/marketing-ui/500-pages/background-image.html"
import ErrorPagesHTML3 from "!!raw-loader!../../htmlComp/marketing-ui/500-pages/illustration.html"
import PreviewCodeSection from '../../subComponent/PreviewCode/PreviceCodeSection'
import BlockPageBreadcrumb from '../../components/block-breadcrumb'


const ComponentData = [
    {
        id: 1,
        component: ErrorPages1,
        rawString_typeScript: ErrorPagesTS1,
        rawString_html: ErrorPagesHTML1,
        title: "Default 500 page",
        description: "Use this example of a page to show when an internal server error has happened and a 500 status code has to be shown."
    },
    {
        id: 2,
        component: ErrorPages2,
        rawString_typeScript: ErrorPagesTS2,
        rawString_html: ErrorPagesHTML2,
        title: "Background image",
        description: "Use this example of a 500 server error page with a background image to show more visually impactful content."
    },
    {
        id: 3,
        component: ErrorPages3,
        rawString_typeScript: ErrorPagesTS3,
        rawString_html: ErrorPagesHTML3,
        title: "Illustration 500 page",
        description: "Use this example of a 500 status code page together with a descriptive illustration."
    },

]
const ErrorPages = () => {
    return (
        <>
            <BlockPageBreadcrumb
                title="500 Pages"
                description="Get started with a collection of 500 status code pages coded with Tailwind CSS to show when a server error is being triggered."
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

export default ErrorPages