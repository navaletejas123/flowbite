import React from 'react'
import BlogSection1 from "../../typeScriptComp/marketing-ui/blog-sections/default";
import BlogSection2 from "../../typeScriptComp/marketing-ui/blog-sections/card-with-image";
import BlogSection3 from "../../typeScriptComp/marketing-ui/blog-sections/featured-post";
import BlogSection4 from "../../typeScriptComp/marketing-ui/blog-sections/list-with-heading";
import BlogSection5 from "../../typeScriptComp/marketing-ui/blog-sections/centered-posts";



import BlogSectionTS1 from "!!raw-loader!../../typeScriptComp/marketing-ui/blog-sections/default";
import BlogSectionTS2 from "!!raw-loader!../../typeScriptComp/marketing-ui/blog-sections/card-with-image";
import BlogSectionTS3 from "!!raw-loader!../../typeScriptComp/marketing-ui/blog-sections/featured-post";
import BlogSectionTS4 from "!!raw-loader!../../typeScriptComp/marketing-ui/blog-sections/list-with-heading";
import BlogSectionTS5 from "!!raw-loader!../../typeScriptComp/marketing-ui/blog-sections/centered-posts";



import PreviewCodeSection from '../../subComponent/PreviewCode/PreviceCodeSection';
import BlockPageBreadcrumb from '../../components/block-breadcrumb';


const ComponentData = [
  {
    id: 1,
    component: BlogSection1,
    rawString_typeScript: BlogSectionTS1,
    rawString_html: "HTML file is not available",
    title: "Default blog card",
    description: "Use this example to show a preview of a blog post including the title, description, category, author, publication date, and CTA link."
  },
  {
    id: 2,
    component: BlogSection2,
    rawString_typeScript: BlogSectionTS2,
    rawString_html: "HTML file not available",
    title: "Blog card with image",
    description: "Use this example to also show a visual image next to the title, description, author, publication date, and category of the blog post."
  },
  {
    id: 3,
    component: BlogSection3,
    rawString_typeScript: BlogSectionTS3,
    rawString_html: "HTML file not available",
    title: "Featured blog post",
    description: "Use this website section to highlight one of the featured blog posts alongside the other blog post previews with CTA links."
  },
  {
    id: 4,
    component: BlogSection4,
    rawString_typeScript: BlogSectionTS4,
    rawString_html: "HTML file not available",
    title: "Blog post list with heading",
    description: "This example can be used to show a list of blog posts alongside a heading with a paragraph."
  },
  {
    id: 5,
    component: BlogSection5,
    rawString_typeScript: BlogSectionTS5,
    rawString_html: "HTML file not available",
    title: "Centered blog posts",
    description: "Use this centered style of blog posts list showing only the title, author, publication date, and the number of social media shares."
  },


]

const BlogSection = () => {
  return (
    <>
      <BlockPageBreadcrumb
        title="Blog Sections"
        description="Get started with a collection of website sections related to the blog area of your website including blog posts, article pages, comments, categories, and more."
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

export default BlogSection