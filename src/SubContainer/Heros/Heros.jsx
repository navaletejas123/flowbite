import React from "react";

import PreviewCodeSection from "../../subComponent/PreviewCode/PreviceCodeSection";

import HeroComp1 from "../../typeScriptComp/marketing-ui/hero-sections/default";
import HeroComp2 from "../../typeScriptComp/marketing-ui/hero-sections/blog-posts";
import HeroComp3 from "../../typeScriptComp/marketing-ui/hero-sections/book-cover";
import HeroComp4 from "../../typeScriptComp/marketing-ui/hero-sections/carousel";
import HeroComp5 from "../../typeScriptComp/marketing-ui/hero-sections/cta-app-preview";
import HeroComp6 from "../../typeScriptComp/marketing-ui/hero-sections/cta-background-cover";
import HeroComp7 from "../../typeScriptComp/marketing-ui/hero-sections/cta-screenshot-download";
import HeroComp8 from "../../typeScriptComp/marketing-ui/hero-sections/datepicker";
import HeroComp9 from "../../typeScriptComp/marketing-ui/hero-sections/crypto";
import HeroComp10 from "../../typeScriptComp/marketing-ui/hero-sections/email-signup-video";
import HeroComp11 from "../../typeScriptComp/marketing-ui/hero-sections/grid-cards";
import HeroComp12 from "../../typeScriptComp/marketing-ui/hero-sections/illustration";
import HeroComp13 from "../../typeScriptComp/marketing-ui/hero-sections/image-cover";
import HeroComp14 from "../../typeScriptComp/marketing-ui/hero-sections/phone-mockup";
import HeroComp15 from "../../typeScriptComp/marketing-ui/hero-sections/search-bar";
import HeroComp16 from "../../typeScriptComp/marketing-ui/hero-sections/signup-cta";
import HeroComp17 from "../../typeScriptComp/marketing-ui/hero-sections/video-embed-cta";
import HeroComp18 from "../../typeScriptComp/marketing-ui/hero-sections/video-image-heading";

// =========================================== Typescript file as String ======================

import HeroCompTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/hero-sections/default";
import HeroCompTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/hero-sections/blog-posts";
import HeroCompTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/hero-sections/book-cover";
import HeroCompTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/hero-sections/carousel";
import HeroCompTS5 from "!!raw-loader!../../typeScriptComp/marketing-ui/hero-sections/cta-app-preview";
import HeroCompTS6 from "!!raw-loader!../../typeScriptComp/marketing-ui/hero-sections/cta-background-cover";
import HeroCompTS7 from "!!raw-loader!../../typeScriptComp/marketing-ui/hero-sections/cta-screenshot-download";
import HeroCompTS8 from "!!raw-loader!../../typeScriptComp/marketing-ui/hero-sections/datepicker";
import HeroCompTS9 from "!!raw-loader!../../typeScriptComp/marketing-ui/hero-sections/crypto";
import HeroCompTS10 from "!!raw-loader!../../typeScriptComp/marketing-ui/hero-sections/email-signup-video";
import HeroCompTS11 from "!!raw-loader!../../typeScriptComp/marketing-ui/hero-sections/grid-cards";
import HeroCompTS12 from "!!raw-loader!../../typeScriptComp/marketing-ui/hero-sections/illustration";
import HeroCompTS13 from "!!raw-loader!../../typeScriptComp/marketing-ui/hero-sections/image-cover";
import HeroCompTS14 from "!!raw-loader!../../typeScriptComp/marketing-ui/hero-sections/phone-mockup";
import HeroCompTS15 from "!!raw-loader!../../typeScriptComp/marketing-ui/hero-sections/search-bar";
import HeroCompTS16 from "!!raw-loader!../../typeScriptComp/marketing-ui/hero-sections/signup-cta";
import HeroCompTS17 from "!!raw-loader!../../typeScriptComp/marketing-ui/hero-sections/video-embed-cta";
import HeroCompTS18 from "!!raw-loader!../../typeScriptComp/marketing-ui/hero-sections/video-image-heading";

// ================================================ TypeScript File as string =========================================================

// ================================================ Html File as string =========================================================44

import HeroCompHtml1 from "!!raw-loader!../../htmlComp/marketing-ui/hero-sections/default.html"; //*

import HeroCompHtml5 from "!!raw-loader!../../htmlComp/marketing-ui/hero-sections/cta-app-preview.html"; //*

import HeroCompHtml7 from "!!raw-loader!../../htmlComp/marketing-ui/hero-sections/cta-screenshot-download.html"; // *
import HeroCompHtml8 from "!!raw-loader!../../htmlComp/marketing-ui/hero-sections/search-with-datepicker.html"; //*
import HeroCompHtml9 from "!!raw-loader!../../htmlComp/marketing-ui/hero-sections/crypto.html"; // *
import HeroCompHtml10 from "!!raw-loader!../../htmlComp/marketing-ui/hero-sections/email-signup-video.html"; //*
import HeroCompHtml11 from "!!raw-loader!../../htmlComp/marketing-ui/hero-sections/grid-cards.html"; //*
import HeroCompHtml12 from "!!raw-loader!../../htmlComp/marketing-ui/hero-sections/illustration.html"; //*
import HeroCompHtml13 from "!!raw-loader!../../htmlComp/marketing-ui/hero-sections/image-cover.html"; //*

import HeroCompHtml15 from "!!raw-loader!../../htmlComp/marketing-ui/hero-sections/search-bar.html"; //*
import HeroCompHtml16 from "!!raw-loader!../../htmlComp/marketing-ui/hero-sections/signup-cta.html"; //*
import HeroCompHtml17 from "!!raw-loader!../../htmlComp/marketing-ui/hero-sections/video-embed-cta.html"; //*
import HeroCompHtml18 from "!!raw-loader!../../htmlComp/marketing-ui/hero-sections/visual-image-heading.html"; //*

// ================================================ Html File as string =========================================================

import FinancialExchangeCryptoHeroTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/hero-sections/crypto";

import FinancialExchangeCryptoHeroHTML1 from "!!raw-loader!../../htmlComp/marketing-ui/hero-sections/crypto.html";
import { capitalizeString } from "../../common/capatalize";
import BlockPageBreadcrumb from "../../components/block-breadcrumb";

const ComponentData = [
  {
    id: 1,
    component: HeroComp1,
    rawString_typeScript: HeroCompTS1,
    rawString_html: HeroCompHtml1,
    title: "Default hero section",
    description:
      "Use this default example with an announcement badge, heading, CTA buttons, and customer logos to showcase what your website offers.",
  },
  {
    id: 2,
    component: HeroComp2,
    rawString_typeScript: HeroCompTS2,
    rawString_html: "Not have HTML code",
    title: "Blog posts with featured image",
    description:
      "This hero section can be used to feature a blog post with an image, author, title, category, and description with three other secondary blog posts.",
  },
  {
    id: 3,
    component: HeroComp3,
    rawString_typeScript: HeroCompTS3,
    rawString_html: "Not have HTML code",
    title: "Hero section with book cover",
    description:
      "This example can be used to showcase a book cover or an e-book presentation featuring a title, description, CTA buttons, and reviews from customers.",
  },
  {
    id: 4,
    component: HeroComp4,
    rawString_typeScript: HeroCompTS4,

    rawString_html: "Not have HTML code",
    title: "Hero section with carousel slider",
    description:
      "Use this example to show a hero section with a carousel slider with images together with a main heading, description, two CTA buttons and a list of company logos.",
  },
  {
    id: 5,
    component: HeroComp5,
    rawString_typeScript: HeroCompTS5,
    rawString_html: "Not have HTML code",

    title: "App screenshot with CTAs",
    description:
      "Use this example to show a screenshot of your SaaS application and a couple of CTA buttons to provide a visual demo.",
  },
  {
    id: 6,
    component: HeroComp6,
    rawString_typeScript: HeroCompTS6,
    rawString_html: "Not have HTML code",

    title: "Background image with CTAs",
    description:
      "This example can be used to show multiple CTA buttons inside a hero section that has a faded background image for a more immersive look.",
  },
  {
    id: 7,
    component: HeroComp7,
    rawString_typeScript: HeroCompTS7,
    rawString_html: HeroCompHtml7,
    title: "Informational CTA with app screenshot",
    description:
      "Get started with this hero section to use a CTA component with multiple helper descriptions and a screenshot of your application.",
  },
  {
    id: 8,
    component: HeroComp8,
    rawString_typeScript: HeroCompTS8,
    rawString_html: HeroCompHtml8,
    title: "Search bar with datepicker",
    description:
      "This example can be used to provide a search and booking functionality based on the datepicker plugin from the Flowbite library.",
  },
  {
    id: 9,
    component: HeroComp9,
    rawString_typeScript: HeroCompTS9,
    rawString_html: HeroCompHtml9,
    title: "Financial exchange (crypto)",
    description:
      "Use this example if you want to allow your website visitors to directly convert currency (crypto included) in the hero section alongside statistical numbers.",
  },
  {
    id: 10,
    component: HeroComp10,
    rawString_typeScript: HeroCompTS10,
    rawString_html: HeroCompHtml10,
    title: capitalizeString("email-signup-video"),
    description:
      "Use this website section to let website visitors sign up with their email and also showcase a video about your product to increase the conversion rate.",
  },
  {
    id: 11,
    component: HeroComp11,
    rawString_typeScript: HeroCompTS11,
    rawString_html: HeroCompHtml11,
    title: capitalizeString("grid-cards"),
    description:
      "Use this example to show cards with a faded background image for visually important products often used by carmakers such as BMW or Mercedes.",
  },
  {
    id: 12,
    component: HeroComp12,
    rawString_typeScript: HeroCompTS12,
    rawString_html: HeroCompHtml12,
    title: capitalizeString("illustration"),
    description:
      "This section can be used to allow your users to sign up for an upcoming launch of a product with a visual impact of an illustration next to it.",
  },
  {
    id: 13,
    component: HeroComp13,
    rawString_typeScript: HeroCompTS13,
    rawString_html: HeroCompHtml13,
    title: capitalizeString("image-cover"),
    description:
      "This example can be used if you want to highlight a large image and two separate CTA buttons often used for conference websites.",
  },
  {
    id: 14,
    component: HeroComp14,
    rawString_typeScript: HeroCompTS14,
    rawString_html: "Not have HTML code",
    title: capitalizeString("phone-mockup"),
    description:
      "Use this component to show a preview of a mobile application inside a frame coded with Tailwind CSS and the mobile app download buttons for AppStore and Google Play.",
  },
  {
    id: 15,
    component: HeroComp15,
    rawString_typeScript: HeroCompTS15,
    rawString_html: HeroCompHtml15,
    title: capitalizeString("search-bar"),
    description:
      "Use this example if you want to highlight the search functionality of your website and allow your users to query for page results based on the search input interaction.",
  },
  {
    id: 16,
    component: HeroComp16,
    rawString_typeScript: HeroCompTS16,
    rawString_html: HeroCompHtml16,
    title: capitalizeString("signup-cta"),
    description:
      "This example can be used to directly let your website visitors sign up or login to your platform without having to redirect them by providing a functional form directly inside the hero section.",
  },
  {
    id: 17,
    component: HeroComp17,
    rawString_typeScript: HeroCompTS17,
    rawString_html: HeroCompHtml17,
    title: capitalizeString("video-embed-cta"),
    description:
      "This website section can be used to highlight the video part of the hero section alongside a couple of CTA buttons and reviews from Trustpilot.",
  },
  {
    id: 18,
    component: HeroComp18,
    rawString_typeScript: HeroCompTS18,
    rawString_html: HeroCompHtml18,
    title: capitalizeString("video-image-heading"),
    description:
      "Use this example to show an image next to the heading and CTA buttons to improve the visual impact of the website's first visit.",
  },
];

const Heros = () => {
  return (
    <>
      <BlockPageBreadcrumb
        title="Hero Sections"
        description="Get started with a collection of hero sections coded with Tailwind CSS to showcase the most important parts of your website based on multiple styles and layouts."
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
  );
};

export default Heros;
