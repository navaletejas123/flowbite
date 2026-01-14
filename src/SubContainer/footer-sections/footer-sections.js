import React from 'react'
import { v4 as uuidv4 } from 'uuid';

import FooterSections1 from "../../typeScriptComp/marketing-ui/footer-sections/default"
import FooterSections2 from "../../typeScriptComp/marketing-ui/footer-sections/flowbite-footer"
import FooterSections3 from "../../typeScriptComp/marketing-ui/footer-sections/newsletter-footer"
import FooterSections4 from "../../typeScriptComp/marketing-ui/footer-sections/pre-footer"
import FooterSections5 from "../../typeScriptComp/marketing-ui/footer-sections/sitemap-links"
import FooterSections6 from "../../typeScriptComp/marketing-ui/footer-sections/sitemap-logo"
import FooterSections7 from "../../typeScriptComp/marketing-ui/footer-sections/social-media"


import FooterSectionsTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/footer-sections/default"
import FooterSectionsTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/footer-sections/flowbite-footer"
import FooterSectionsTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/footer-sections/newsletter-footer"
import FooterSectionsTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/footer-sections/pre-footer"
import FooterSectionsTS5 from "!!raw-loader!../../typeScriptComp/marketing-ui/footer-sections/sitemap-links"
import FooterSectionsTS6 from "!!raw-loader!../../typeScriptComp/marketing-ui/footer-sections/sitemap-logo"
import FooterSectionsTS7 from "!!raw-loader!../../typeScriptComp/marketing-ui/footer-sections/social-media"



import FooterSectionsHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/footer-sections/default.html"
import FooterSectionsHTML2 from "!!raw-loader!../../htmlComp/marketing-ui/footer-sections/flowbite-footer.html"
import FooterSectionsHTML3 from "!!raw-loader!../../htmlComp/marketing-ui/footer-sections/newsletter-footer.html"
import FooterSectionsHTML4 from "!!raw-loader!../../htmlComp/marketing-ui/footer-sections/pre-footer.html"
import FooterSectionsHTML5 from "!!raw-loader!../../htmlComp/marketing-ui/footer-sections/sitemap-links.html"
import FooterSectionsHTML6 from "!!raw-loader!../../htmlComp/marketing-ui/footer-sections/sitemap-logo.html"
import FooterSectionsHTML7 from "!!raw-loader!../../htmlComp/marketing-ui/footer-sections/social-media.html"
import BlockPageBreadcrumb from '../../components/block-breadcrumb'
import PreviewCodeSection from '../../subComponent/PreviewCode/PreviceCodeSection'




const ComponentData = [
    {
        id: uuidv4(),
        component: FooterSections1,
        rawString_typeScript: FooterSectionsTS1,
        rawString_html: FooterSectionsHTML1,
        title: "Default footer section",
        description: "Use this example of a footer section to show the logo of your brand, a description, links, and the copyright notice."
    },
    {
        id: uuidv4(),
        component: FooterSections2,
        rawString_typeScript: FooterSectionsTS2,
        rawString_html: FooterSectionsHTML2,
        title: "Original footer of Flowbite",
        description: "Use this website section to replicate the footer that we also use on Flowbite's website."
    },
    {
        id: uuidv4(),
        component: FooterSections3,
        rawString_typeScript: FooterSectionsTS3,
        rawString_html: FooterSectionsHTML3,
        title: "Newsletter sign-up and address location",
        description: "Use this example to first show multiple address locations of your company, a newsletter sign-up form, the logo of your brand, language selector, and copyright notice."
    },
    {
        id: uuidv4(),
        component: FooterSections4,
        rawString_typeScript: FooterSectionsTS4,
        rawString_html: FooterSectionsHTML4,
        title: "Pre-footer CTA",
        description: "Get started with this example with a CTA section before the footer, a sitemap, the logo of your brand, a language selector, and the copyright notice."
    },
    {
        id: uuidv4(),
        component: FooterSections5,
        rawString_typeScript: FooterSectionsTS5,
        rawString_html: FooterSectionsHTML5,
        title: "Sitemap links",
        description: "Use this example to show a large sitemap link area with a centered logo, copyright notice, and social media profiles."
    },
    {
        id: uuidv4(),
        component: FooterSections6,
        rawString_typeScript: FooterSectionsTS6,
        rawString_html: FooterSectionsHTML6,
        title: "Sitemap with logo and social media",
        description: "Use this footer section to show the logo of your brand, the sitemap, social media accounts, and the copyright notice."
    },
    {
        id: uuidv4(),
        component: FooterSections7,
        rawString_typeScript: FooterSectionsTS7,
        rawString_html: FooterSectionsHTML7,
        title: "Social media icons",
        description: "Use this example to feature your social media accounts, the logo of your brand, a small newsletter sign-up form, links, and the copyright notice."
    },
]


const FooterSections = () => {
    return (
        <>
            <BlockPageBreadcrumb
                title="Footer Sections"
                description="Get started with footer sections coded in Tailwind CSS to use at the bottom of every page of your website and showcase your logo, sitemap links, and more."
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

export default FooterSections