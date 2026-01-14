import React from 'react'
// 6:35

import NotFound1 from "../../typeScriptComp/marketing-ui/404-pages/default"
import NotFound2 from "../../typeScriptComp/marketing-ui/404-pages/illustration-links"
import NotFound3 from "../../typeScriptComp/marketing-ui/404-pages/search-bar-card-links"

import NotFoundTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/404-pages/default"
import NotFoundTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/404-pages/illustration-links"
import NotFoundTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/404-pages/search-bar-card-links"

import NotFoundHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/404-pages/default.html"
import NotFoundHTML2 from "!!raw-loader!../../htmlComp/marketing-ui/404-pages/illustration.html"
import NotFoundHTML3 from "!!raw-loader!../../htmlComp/marketing-ui/404-pages/search-bar.html"
import PreviewCodeSection from '../../subComponent/PreviewCode/PreviceCodeSection'
import BlockPageBreadcrumb from '../../components/block-breadcrumb'



const ComponentData = [
  {
    id: 1,
    component: NotFound1,
    rawString_typeScript: NotFoundTS1,
    rawString_html: NotFoundHTML1,
    title: "Default 404 page",
    description: "Use this free example of a 404 'not found' page coded with Tailwind CSS and Flowbite when a user visits a page that doesn't exist with a button back to the homepage."
  },
  {
    id: 1,
    component: NotFound2,
    rawString_typeScript: NotFoundTS2,
    rawString_html: NotFoundHTML2,
    title: "Search bar with card links",
    description: "This example of a 404 page can be used to attempt to convince the user that couldn't find a page to keep searching for other resources before leaving your website."

  },
  {
    id: 1,
    component: NotFound3,
    rawString_typeScript: NotFoundTS3,
    rawString_html: NotFoundHTML3,
    title: "Search bar with card links",
    description: "This example of a 404 page can be used to attempt to convince the user that couldn't find a page to keep searching for other resources before leaving your website."
  },

]

const NotFound = () => {
  return (
    <>
      <BlockPageBreadcrumb
        title="404 Pages"
        description={`Choose from a collection of 404 "not found" landing pages coded with Tailwind CSS to show your website visitors when a page is unavailable or doesn't exist.`}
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

export default NotFound