import React from 'react'
import { v4 as uuidv4 } from 'uuid';

import ContactForm1 from "../../typeScriptComp/marketing-ui/contact-forms/default"
import ContactForm2 from "../../typeScriptComp/marketing-ui/contact-forms/address-location"
import ContactForm3 from "../../typeScriptComp/marketing-ui/contact-forms/background-image"
import ContactForm4 from "../../typeScriptComp/marketing-ui/contact-forms/company-information"
import ContactForm5 from "../../typeScriptComp/marketing-ui/contact-forms/help-center"
import ContactForm6 from "../../typeScriptComp/marketing-ui/contact-forms/links"


import ContactFormTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/contact-forms/default"
import ContactFormTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/contact-forms/address-location"
import ContactFormTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/contact-forms/background-image"
import ContactFormTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/contact-forms/company-information"
import ContactFormTS5 from "!!raw-loader!../../typeScriptComp/marketing-ui/contact-forms/help-center"
import ContactFormTS6 from "!!raw-loader!../../typeScriptComp/marketing-ui/contact-forms/links"


import ContactFormHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/contact-forms/default.html"
import ContactFormHTML2 from "!!raw-loader!../../htmlComp/marketing-ui/contact-forms/address.html"
import ContactFormHTML3 from "!!raw-loader!../../htmlComp/marketing-ui/contact-forms/background-image.html"

import ContactFormHTML5 from "!!raw-loader!../../htmlComp/marketing-ui/contact-forms/help-center.html"
import ContactFormHTML6 from "!!raw-loader!../../htmlComp/marketing-ui/contact-forms/links.html"
import PreviewCodeSection from '../../subComponent/PreviewCode/PreviceCodeSection';
import BlockPageBreadcrumb from '../../components/block-breadcrumb';



const ComponentData = [
    {
        id: uuidv4(),
        component: ContactForm1,
        rawString_typeScript: ContactFormTS1,
        rawString_html: ContactFormHTML1,
        title: "Default contact form",
        description: "Use this example of a contact form coded with Tailwind CSS including the email, subject, and message that can be delivered by clicking on the form submission button."
    },
    {
        id: uuidv4(),
        component: ContactForm2,
        rawString_typeScript: ContactFormTS2,
        rawString_html: ContactFormHTML2,
        title: "Contact section with address location",
        description: "Use this example of a contact form where you can also provide information about your company's headquarters and phone number."
    },
    {
        id: uuidv4(),
        component: ContactForm3,
        rawString_typeScript: ContactFormTS3,
        rawString_html: ContactFormHTML3,
        title: "Contact section with background image",
        description: "Use this example to show a visually stunning background image complementary to the contact form and address location."
    },
    {
        id: uuidv4(),
        component: ContactForm4,
        rawString_typeScript: ContactFormTS4,
        rawString_html: "HTML file is not available !",
        title: "Contact form with company information",
        description: "Use this contact form to show information about your company such as the legal name, tax id, phone number, and also a form where your clients can get in contact."
    },
    {
        id: uuidv4(),
        component: ContactForm5,
        rawString_typeScript: ContactFormTS5,
        rawString_html: ContactFormHTML5,
        title: "Contact form with help center",
        description: "Use this advanced example of a contact form where you can also set a help center, address location information and a CTA button."
    },
    {
        id: uuidv4(),
        component: ContactForm6,
        rawString_typeScript: ContactFormTS6,
        rawString_html: ContactFormHTML6,
        title: "Contact form with links",
        description: "This contact form can be used to also show complementary links and select options based on which you can also change the content of the contact form."
    },


]
const ContactForm = () => {
    return (
        <>
            <BlockPageBreadcrumb
                title="Contact Form"
                description="The contact section is an important part of your website where the user can reach out to your team by interacting with the form elements and submitting the data."
            />
            {ComponentData.map((obj) => {
                return (
                    <PreviewCodeSection
                        title={obj?.title}
                        key={obj?.id}
                        Component={obj?.component}
                        rawString_typeScript={obj?.rawString_typeScript}
                        rawString_HTML={obj?.rawString_html}
                    />
                );
            })}
        </>
    )
}

export default ContactForm