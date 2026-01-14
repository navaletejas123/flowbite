import React from 'react'

import { v4 as uuidv4 } from 'uuid';

import NewsletterSections1 from "../../typeScriptComp/marketing-ui/newsletter-sections/default"
import NewsletterSections2 from "../../typeScriptComp/marketing-ui/newsletter-sections/banner"
import NewsletterSections3 from "../../typeScriptComp/marketing-ui/newsletter-sections/email-signup-card"
import NewsletterSections4 from "../../typeScriptComp/marketing-ui/newsletter-sections/modal-signup"
import NewsletterSections5 from "../../typeScriptComp/marketing-ui/newsletter-sections/popup-email"


import NewsletterSectionsTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/newsletter-sections/default"
import NewsletterSectionsTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/newsletter-sections/banner"
import NewsletterSectionsTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/newsletter-sections/email-signup-card"
import NewsletterSectionsTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/newsletter-sections/modal-signup"
import NewsletterSectionsTS5 from "!!raw-loader!../../typeScriptComp/marketing-ui/newsletter-sections/popup-email"


import NewsletterSectionsHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/newsletter-sections/default.html"
import NewsletterSectionsHTML2 from "!!raw-loader!../../htmlComp/marketing-ui/newsletter-sections/banner-email.html"
import NewsletterSectionsHTML3 from "!!raw-loader!../../htmlComp/marketing-ui/newsletter-sections/email-signup-card.html"
import NewsletterSectionsHTML4 from "!!raw-loader!../../htmlComp/marketing-ui/newsletter-sections/modal-signup.html"
import NewsletterSectionsHTML5 from "!!raw-loader!../../htmlComp/marketing-ui/newsletter-sections/popup-email.html"
import BlockPageBreadcrumb from '../../components/block-breadcrumb';
import PreviewCodeSection from '../../subComponent/PreviewCode/PreviceCodeSection';


const ComponentData = [
    {
        id: uuidv4(),
        component: NewsletterSections1,
        rawString_typeScript: NewsletterSectionsTS1,
        rawString_html: NewsletterSectionsHTML1,
        title: "Default News latter",
        description: "Use this example as a website section to allow website visitors to sign up for your newsletter program featuring an input field and privacy notice."
    },
    {
        id: uuidv4(),
        component: NewsletterSections2,
        rawString_typeScript: NewsletterSectionsTS2,
        rawString_html: NewsletterSectionsHTML2,
        title: "Banner with email sign-up",
        description: "Show a dismissable banner component to enable a website visitor to sign up to your newsletter without affecting the main content area of the page."
    },
    {
        id: uuidv4(),
        component: NewsletterSections3,
        rawString_typeScript: NewsletterSectionsTS3,
        rawString_html: NewsletterSectionsHTML3,
        title: "Email sign-up card",
        description: "Use this example of an email sign-up input element inside a card component with a privacy notice to convince users to subscribe to your newsletter."
    },
    {
        id: uuidv4(),
        component: NewsletterSections4,
        rawString_typeScript: NewsletterSectionsTS4,
        rawString_html: NewsletterSectionsHTML4,
        title: "Modal with email sign-up",
        description: "Use this example of a modal component with an email sign-up element inside and show it when the website visitors have read an article or scrolled to the bottom of the page."
    },
    {
        id: uuidv4(),
        component: NewsletterSections5,
        rawString_typeScript: NewsletterSectionsTS5,
        rawString_html: NewsletterSectionsHTML5,
        title: "Popup with email sign-up",
        description: "Show this bottom-right positioned popup component to allow users to sign up to your newsletter without affecting the main content area of the page."
}]

const NewsletterSections = () => {
    return (
        <>
            <BlockPageBreadcrumb
                title="Newsletter"
                description="The newsletter component is an important marketing method that you can use to convince website visitors to sign up for additional news from your organization."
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


export default NewsletterSections