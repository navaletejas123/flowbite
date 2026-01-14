import React from "react";

import { v4 as uuidv4 } from "uuid";

import SocialProof1 from "../../typeScriptComp/marketing-ui/social-proof/default";
import SocialProof2 from "../../typeScriptComp/marketing-ui/social-proof/card-statistics";
import SocialProof3 from "../../typeScriptComp/marketing-ui/social-proof/carousel-slider";
import SocialProof4 from "../../typeScriptComp/marketing-ui/social-proof/heading-statistics";
import SocialProof5 from "../../typeScriptComp/marketing-ui/social-proof/icon-statistics";
import SocialProof6 from "../../typeScriptComp/marketing-ui/social-proof/illustration";

import SocialProofTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/social-proof/default";
import SocialProofTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/social-proof/card-statistics";
import SocialProofTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/social-proof/carousel-slider";
import SocialProofTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/social-proof/heading-statistics";
import SocialProofTS5 from "!!raw-loader!../../typeScriptComp/marketing-ui/social-proof/icon-statistics";
import SocialProofTS6 from "!!raw-loader!../../typeScriptComp/marketing-ui/social-proof/illustration";

import SocialProofHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/social-proof/default.html";
import SocialProofHTML2 from "!!raw-loader!../../htmlComp/marketing-ui/social-proof/card-statistics.html";
import SocialProofHTML3 from "!!raw-loader!../../htmlComp/marketing-ui/social-proof/carousel-slider.html";
import SocialProofHTML4 from "!!raw-loader!../../htmlComp/marketing-ui/social-proof/heading-statistics.html";
import SocialProofHTML5 from "!!raw-loader!../../htmlComp/marketing-ui/social-proof/icon-statistics.html";
import SocialProofHTML6 from "!!raw-loader!../../htmlComp/marketing-ui/social-proof/illustration.html";
import PreviewCodeSection from "../../subComponent/PreviewCode/PreviceCodeSection";
import BlockPageBreadcrumb from "../../components/block-breadcrumb";

const ComponentData = [
  {
    id: uuidv4(),
    component: SocialProof1,
    rawString_typeScript: SocialProofTS1,
    rawString_html: SocialProofHTML1,
    title: "Default example",
    description:
      "Use this example of statistical numbers that you can use to showcase the adoption rate of your product by the community.",
  },
  {
    id: uuidv4(),
    component: SocialProof2,
    rawString_typeScript: SocialProofTS2,
    rawString_html: SocialProofHTML2,
    title: "Cards with statistics",
    description:
      "Use this example to show statistics inside cards as social proof with a secondary helper description text.",
  },
  {
    id: uuidv4(),
    component: SocialProof3,
    rawString_typeScript: SocialProofTS3,
    rawString_html: SocialProofHTML3,
    title: "Carousel Slider",
    description:
      "Use this carousel slider component from the Flowbite library next to the statistical numbers below to provide a visual impact.",
  },
  {
    id: uuidv4(),
    component: SocialProof4,
    rawString_typeScript: SocialProofTS4,
    rawString_html: SocialProofHTML4,
    title: "Heading with Statistics",
    description:
      "Use this section to show a heading with a description complementary to the statistical information that you can use up to four items per row.",
  },
  {
    id: uuidv4(),
    component: SocialProof5,
    rawString_typeScript: SocialProofTS5,
    rawString_html: SocialProofHTML5,
    title: "Statistics with icons and CTA",
    description:
      "Get started with this advanced example where you show icons with the statistical numbers and CTAs below the heading element.",
  },
  {
    id: uuidv4(),
    component: SocialProof6,
    rawString_typeScript: SocialProofTS6,
    rawString_html: SocialProofHTML6,
    title: "Illustration with statistics",
    description:
      "Showcase a visual illustration next to the statistical numbers that provide social proof to the visitors browsing your website.",
  },
];

const SocialProof = () => {
  return (
    <>
      <BlockPageBreadcrumb
        title="Social Proof"
        description="Get started with this website section to offer social proof to your website visitors by providing statistical numbers about your product's usage worldwide."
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

export default SocialProof;
