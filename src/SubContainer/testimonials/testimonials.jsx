import React from "react";
import { v4 as uuidv4 } from "uuid";

import Testimonials1 from "../../typeScriptComp/marketing-ui/testimonials/blockquote";
import Testimonials2 from "../../typeScriptComp/marketing-ui/testimonials/carousel-slider";
import Testimonials3 from "../../typeScriptComp/marketing-ui/testimonials/grid-layout-cards";
import Testimonials4 from "../../typeScriptComp/marketing-ui/testimonials/testimonial-cards";
import Testimonials5 from "../../typeScriptComp/marketing-ui/testimonials/testimonial-tabs";

import TestimonialsTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/testimonials/blockquote";
import TestimonialsTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/testimonials/carousel-slider";
import TestimonialsTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/testimonials/grid-layout-cards";
import TestimonialsTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/testimonials/testimonial-cards";
import TestimonialsTS5 from "!!raw-loader!../../typeScriptComp/marketing-ui/testimonials/testimonial-tabs";

import TestimonialsHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/testimonial-sections/blockquote.html";
import TestimonialsHTML2 from "!!raw-loader!../../htmlComp/marketing-ui/testimonial-sections/carousel-slider.html";
import TestimonialsHTML3 from "!!raw-loader!../../htmlComp/marketing-ui/testimonial-sections/grid-layout.html";
import TestimonialsHTML4 from "!!raw-loader!../../htmlComp/marketing-ui/testimonial-sections/cards.html";
import TestimonialsHTML5 from "!!raw-loader!../../htmlComp/marketing-ui/testimonial-sections/testimonial-tabs.html";
import BlockPageBreadcrumb from "../../components/block-breadcrumb";
import PreviewCodeSection from "../../subComponent/PreviewCode/PreviceCodeSection";

const ComponentData = [
  {
    id: uuidv4(),
    component: Testimonials1,
    rawString_typeScript: TestimonialsTS1,
    rawString_html: TestimonialsHTML1,
    title: "Blockquote example",
    description:
      "Use this simple example of a testimonial based on a blockquote element and show the text, customer avatar, name, and occupation.",
  },
  {
    id: uuidv4(),
    component: Testimonials2,
    rawString_typeScript: TestimonialsTS2,
    rawString_html: TestimonialsHTML2,
    title: "Carousel Slider",
    description:
      "Show more testimonial items inside a carousel slider component from the Flowbite library and showcase a text, avatar, name, and occupation.",
  },
  {
    id: uuidv4(),
    component: Testimonials3,
    rawString_typeScript: TestimonialsTS3,
    rawString_html: TestimonialsHTML3,
    title: "Grid layout testimonial cards",
    description:
      "Showcase up to three testimonial cards for every row and show a title, description, avatar, name, and occupation of the customer making the statement.",
  },
  {
    id: uuidv4(),
    component: Testimonials4,
    rawString_typeScript: TestimonialsTS4,
    rawString_html: TestimonialsHTML4,
    title: "Testimonial Cards",
    description:
      "You can use this example of testimonial cards up to two items on a row and show the title, description, avatar, name, and occupation.",
  },
  {
    id: uuidv4(),
    component: Testimonials5,
    rawString_typeScript: TestimonialsTS5,
    rawString_html: TestimonialsHTML5,
    title: "Testimonial Tabs",
    description:
      "Get started with an interactive section of testimonials where you can click on the tabs on the left side and show the testimonial text on the right side.",
  },
];

const Testimonials = () => {
  return (
    <>
      <BlockPageBreadcrumb
        title="Testimonials"
        description="Get started with a collection of testimonial sections built with Tailwind CSS to show a statement from a customer as an endorsement to other potential clients."
      />

      <div className="flex flex-col gap-4">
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
  );
};

export default Testimonials;
