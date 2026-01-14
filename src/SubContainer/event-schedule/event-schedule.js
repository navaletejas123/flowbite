import React from 'react'
import { v4 as uuidv4 } from 'uuid';

import EventSchedule1 from "../../typeScriptComp/marketing-ui/event-schedule/default"
import EventSchedule2 from "../../typeScriptComp/marketing-ui/event-schedule/speakers-sponsors"
import EventSchedule3 from "../../typeScriptComp/marketing-ui/event-schedule/tabs"
import EventSchedule4 from "../../typeScriptComp/marketing-ui/event-schedule/three-columns"




import EventScheduleTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/event-schedule/default"
import EventScheduleTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/event-schedule/speakers-sponsors"
import EventScheduleTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/event-schedule/tabs"
import EventScheduleTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/event-schedule/three-columns"
import PreviewCodeSection from '../../subComponent/PreviewCode/PreviceCodeSection';
import BlockPageBreadcrumb from '../../components/block-breadcrumb';


const ComponentData = [
    {
        id: uuidv4(),
        component: EventSchedule1,
        rawString_typeScript: EventScheduleTS1,
        rawString_html: "HTML file is not available ",
        title: "Default event schedule",
        description: "Use this free example to show a list of workshops for an event using a timeline component and featuring the time and title of the presentation."
    },
    {
        id: uuidv4(),
        component: EventSchedule2,
        rawString_typeScript: EventScheduleTS2,
        rawString_html: "HTML file is not available ",
        title: "Event schedule with speakers and sponsors",
        description: "This example can be used to show two columns of a timeline presenting the workshop title, a short description, the speakers, and even the sponsors of the event."
    },
    {
        id: uuidv4(),
        component: EventSchedule3,
        rawString_typeScript: EventScheduleTS3,
        title: "Event schedule with tabs",
        rawString_html: "HTML file is not available ",
        description: "Use this advanced example to break up the schedule of the days using the tab component and feature the timeline of the event showing the title, speakers, and sponsors."
    },
    {
        id: uuidv4(),
        component: EventSchedule4,
        rawString_typeScript: EventScheduleTS4,
        title: "Event schedule timeline three columns",
        rawString_html: "HTML file is not available ",
        description: "Use this example to show the schedule of the event based on a timeline for each day featuring the timing, title, speakers, and sponsors of the workshop."
    },


]








const EventSchedule = () => {
    return (
        <>

            <BlockPageBreadcrumb
                title="Event Schedule"
                description="Get started with a collection of website sections coded with Tailwind CSS to show the schedule of an event inside a timeline featuring a title, speaker, and description."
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

export default EventSchedule