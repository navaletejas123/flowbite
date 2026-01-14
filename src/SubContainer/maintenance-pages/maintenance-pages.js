import React from 'react'
import { v4 as uuidv4 } from 'uuid';

import MaintenancePages1 from "../../typeScriptComp/marketing-ui/maintenance-pages/default"
import MaintenancePages2 from "../../typeScriptComp/marketing-ui/maintenance-pages/branded"
import MaintenancePages3 from "../../typeScriptComp/marketing-ui/maintenance-pages/illustration"

import MaintenancePagesTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/maintenance-pages/default"
import MaintenancePagesTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/maintenance-pages/branded"
import MaintenancePagesTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/maintenance-pages/illustration"


import MaintenancePagesHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/maintenance-pages/default.html"
import MaintenancePagesHTML2 from "!!raw-loader!../../htmlComp/marketing-ui/maintenance-pages/branded.html"
import MaintenancePagesHTML3 from "!!raw-loader!../../htmlComp/marketing-ui/maintenance-pages/illustration.html"
import BlockPageBreadcrumb from '../../components/block-breadcrumb';
import PreviewCodeSection from '../../subComponent/PreviewCode/PreviceCodeSection';



const ComponentData = [
    {
        id: uuidv4(),
        component: MaintenancePages1,
        rawString_typeScript: MaintenancePagesTS1,
        rawString_html: MaintenancePagesHTML1,
        title: "Default Maintenance Page",
        description: "Use this example to let your users know that you are working on an important update and the website is down for a couple of hours."
    },
    {
        id: uuidv4(),
        component: MaintenancePages2,
        rawString_typeScript: MaintenancePagesTS2,
        rawString_html: MaintenancePagesHTML2,
        title: "Maintenance page with logo",
        description: "Use this example to also show your logo alongside the maintenance notice heading and paragraph."
    },
    {
        id: uuidv4(),
        component: MaintenancePages3,
        rawString_typeScript: MaintenancePagesTS3,
        rawString_html: MaintenancePagesHTML3,
        title: "Maintenance page with illustration",
        description: "Use this example to also show a visually impactful illustration when notifying your users that your website is being updated."
    }
]
const MaintenancePages = () => {
    return (
        <>
            <BlockPageBreadcrumb
                title="Maintenance Pages"
                description="Get started with maintenance pages coded with Tailwind CSS to show your users when you are currently working on an update and the website is not accessible."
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

export default MaintenancePages
