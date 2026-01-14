import React from "react";
import { v4 as uuidv4 } from "uuid";

import PricingTables1 from "../../typeScriptComp/marketing-ui/pricing-tables/default";
import PricingTables2 from "../../typeScriptComp/marketing-ui/pricing-tables/comparison-table";
import PricingTables3 from "../../typeScriptComp/marketing-ui/pricing-tables/feature-list";
import PricingTables4 from "../../typeScriptComp/marketing-ui/pricing-tables/highlighted-plan";
import PricingTables5 from "../../typeScriptComp/marketing-ui/pricing-tables/horizontal";
import PricingTables6 from "../../typeScriptComp/marketing-ui/pricing-tables/pricing-toggle";
import PricingTables7 from "../../typeScriptComp/marketing-ui/pricing-tables/tabs-selector";

import PricingTablesTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/pricing-tables/default";
import PricingTablesTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/pricing-tables/comparison-table";
import PricingTablesTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/pricing-tables/feature-list";
import PricingTablesTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/pricing-tables/highlighted-plan";
import PricingTablesTS5 from "!!raw-loader!../../typeScriptComp/marketing-ui/pricing-tables/horizontal";
import PricingTablesTS6 from "!!raw-loader!../../typeScriptComp/marketing-ui/pricing-tables/pricing-toggle";
import PricingTablesTS7 from "!!raw-loader!../../typeScriptComp/marketing-ui/pricing-tables/tabs-selector";

import PricingTablesHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/pricing-tables/default.html";
import PricingTablesHTML2 from "!!raw-loader!../../htmlComp/marketing-ui/pricing-tables/comparison-table.html";
import PricingTablesHTML3 from "!!raw-loader!../../htmlComp/marketing-ui/pricing-tables/feature-list.html";
import PricingTablesHTML4 from "!!raw-loader!../../htmlComp/marketing-ui/pricing-tables/highlighted-plan.html";
import PricingTablesHTML5 from "!!raw-loader!../../htmlComp/marketing-ui/pricing-tables/horizontal.html";
import PricingTablesHTML6 from "!!raw-loader!../../htmlComp/marketing-ui/pricing-tables/pricing-toggle.html";
import PricingTablesHTML7 from "!!raw-loader!../../htmlComp/marketing-ui/pricing-tables/pricing-tabs.html";
import BlockPageBreadcrumb from "../../components/block-breadcrumb";
import PreviewCodeSection from "../../subComponent/PreviewCode/PreviceCodeSection";

const ComponentData = [
  {
    id: uuidv4(),
    component: PricingTables1,
    rawString_typeScript: PricingTablesTS1,
    rawString_html: PricingTablesHTML1,
    title: "Default pricing cards",
    description:
      "Use this example of three pricing cards showcasing the pricing plan title, description, feature list, and CTA button.",
  },
  {
    id: uuidv4(),
    component: PricingTables2,
    rawString_typeScript: PricingTablesTS2,
    rawString_html: PricingTablesHTML2,
     title: "Comparison table",
    description:
      "Use this example of pricing cards to also show a comparison table when clicking on the toggle link.",
  },
  {
    id: uuidv4(),
    component: PricingTables3,
    rawString_typeScript: PricingTablesTS3,
    rawString_html: PricingTablesHTML3,
    title: "Feature list description with pricing card",
    description:
      "Use this example to show a more detailed description of features next to the pricing card from the right side.",
  },
  {
    id: uuidv4(),
    component: PricingTables4,
    rawString_typeScript: PricingTablesTS4,
    rawString_html: PricingTablesHTML4,
    title: "Highlighted pricing plan",
    description:
      "Use this example to highlight the most popular or feature pricing plan and increase the conversion rate for your potential customers.",
  },
  {
    id: uuidv4(),
    component: PricingTables5,
    rawString_typeScript: PricingTablesTS5,
    rawString_html: PricingTablesHTML5,
    title: "Horizontal pricing card",
    description:
      "Get started with this horizontally aligned pricing card with a large list of feature items and a CTA button on the right side.",
  },
  {
    id: uuidv4(),
    component: PricingTables6,
    rawString_typeScript: PricingTablesTS6,
    rawString_html: PricingTablesHTML6,
    title: "Pricing plan with toggle switch",
    description:
      "Use this example to switch the pricing plan based on a monthly or yearly plan based on the toggle switch component from the Flowbite library.",
  },

  {
    id: uuidv4(),
    component: PricingTables7,
    rawString_typeScript: PricingTablesTS7,
    rawString_html: PricingTablesHTML7,
    title: "Tabs selector pricing cards",
    description:
      "Use this advanced example to show the pricing plan based on which tab is being activated by the website visitor based on the Tabs component from the Flowbite library.",
  },
];

const PricingTables = () => {
  return (
    <>
      <BlockPageBreadcrumb
        title="Pricing Table"
        description="Get started with a collection of responsive pricing sections to show the pricing plan to your potential customers based on multiple sizes, styles, and layouts."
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

export default PricingTables;
