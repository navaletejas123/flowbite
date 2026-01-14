import React from "react";

// import thumbnail from "../../Assets/demoThum.png";

const Section = () => {
  const sections = [
    {
      heading: "Flow Bite Components  ",
      description:
        "Heroes, feature sections, newsletter sign up forms — everything you need to build beautiful marketing websites.",
      subComponentsHeading: "Marketing UI ",
      id: "marketingui",
      subComponents: [
        {
          // thumbnail: thumbnail,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/hero-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/hero.svg",
          title: "Hero Section",
          route: "/components/marketing/heroes",
          noOfComponents: 18,
        },
        {
          // thumbnail: thumbnail,
          title: "Login Form",
          route: "/components/marketing/login-forms",
          noOfComponents: 5,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/login-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/login.svg",
        },
        {
          // thumbnail: thumbnail,
          title: "User OnBoarding",
          route: "/components/marketing/user-onboarding",
          noOfComponents: 4,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/user-onboarding-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/user-onboarding.svg",
        },
        {
          // thumbnail: thumbnail,
          title: "Banners ",
          route: "/components/marketing/banners",
          noOfComponents: 5,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/banner-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/banner.svg",
        },
        {
          // thumbnail: thumbnail,
          title: "Account Recovery",
          route: "/components/marketing/AccountRecovery",
          noOfComponents: 5,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/forgot-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/forgot.svg",
        },
        {
          // thumbnail: thumbnail,
          title: "500 ErrorPages",
          route: "/components/marketing/505-ErrorPages",
          noOfComponents: 3,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/500-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/500.svg",
        },
        {
          // thumbnail: thumbnail,
          title: "Blog Section",
          route: "/components/marketing/BlogSection",
          noOfComponents: 5,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/blog-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/blog.svg",
        },
        {
          // thumbnail: thumbnail,
          title: "404 NotFound",
          route: "/components/marketing/404-NotFound",
          noOfComponents: 3,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/404-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/404.svg",
        },

        {
          // thumbnail: thumbnail,
          title: "Contact Form",
          route: "/components/marketing/contact-form",
          noOfComponents: 6,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/contact-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/contact.svg",
        },

        {
          // thumbnail: thumbnail,
          title: "Contact Sections",
          route: "/components/marketing/contact-section",
          noOfComponents: 8,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/content-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/content.svg",
        },
        {
          // thumbnail: thumbnail,
          title: "Cookie Consent",
          route: "/components/marketing/cookie-consent",
          noOfComponents: 4,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/cookies-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/cookies.svg",
        },
        {
          // thumbnail: thumbnail,
          title: "CTA Sections ",
          route: "/components/marketing/cta-section",
          noOfComponents: 10,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/cta-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/cta.svg",
        },
        {
          // thumbnail: thumbnail,
          title: "Customer Logs",
          route: "/components/marketing/customer-logs",
          noOfComponents: 5,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/clients-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/clients.svg",
        },
        {
          // thumbnail: thumbnail,
          title: "Event Schedule",
          route: "/components/marketing/event-schedule",
          noOfComponents: 4,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/event-schedule-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/event-schedule.svg",
        },
        {
          // thumbnail: thumbnail,
          title: "FAQ section",
          route: "/components/marketing/faq-section",
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/faq-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/faq.svg",
          noOfComponents: 5,
        },
        {
          // thumbnail: thumbnail,
          title: "Feature Sections",
          route: "/components/marketing/feature-section",
          noOfComponents: 10,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/features-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/features.svg",
        },
        {
          // thumbnail: thumbnail,
          title: "Footer Section",
          route: "/components/marketing/footer-section",
          noOfComponents: 7,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/footer-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/footer.svg",
        },
        {
          // thumbnail: thumbnail,
          title: "Headers",
          route: "/components/marketing/header",
          noOfComponents: 8,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/navbar-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/navbar.svg",
        },

        {
          // thumbnail: thumbnail,
          title: "Maintenance Pages",
          route: "/components/marketing/maintenance_pages",
          noOfComponents: 3,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/maintenance-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/maintenance.svg",
        },
        {
          // thumbnail: thumbnail,
          title: "Newsletter Sections",
          route: "/components/marketing/newsletter_sections",
          noOfComponents: 5,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/newsletter-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/newsletter.svg",
        },
        {
          // thumbnail: thumbnail,
          title: "Popup",
          route: "/components/marketing/popup",
          noOfComponents: 5,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/popups-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/popups.svg",
        },
        {
          // thumbnail: thumbnail,
          title: "Pricing Tables",
          route: "/components/marketing/pricing-tables",
          noOfComponents: 7,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/pricing-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/pricing.svg",
        },
        {
          // thumbnail: thumbnail,
          title: "Project Portfolio",
          route: "/components/marketing/project-portfolio",
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/portfolio-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/portfolio.svg",
          noOfComponents: 5,
        },
        {
          // thumbnail: thumbnail,
          title: "Register Form",
          route: "/components/marketing/register-forms",
          noOfComponents: 5,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/register-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/register.svg",
        },
        {
          // thumbnail: thumbnail,
          title: "Reset Password Forms",
          route: "/components/marketing/reset-password-forms",
          noOfComponents: 5,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/reset-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/reset.svg",
        },
        {
          // thumbnail: thumbnail,
          title: "Social Proof",
          route: "/components/marketing/social-proof",
          noOfComponents: 6,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/social-proof-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/social-proof.svg",
        },
        {
          // thumbnail: thumbnail,
          title: "Team Sections",
          route: "/components/marketing/team-sections",
          noOfComponents: 8,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/team-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/team.svg",
        },
        {
          // thumbnail: thumbnail,
          title: "Testimonials",
          route: "/components/marketing/testimonials",
          noOfComponents: 5,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/testimonial-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/marketing/testimonial.svg",
        },
        // !=]===========================//*====
      ],
    },

    {
      heading: "Application UI",
      description:
        "Form layouts, tables, modal dialogs — everything you need to build beautiful responsive web applications.",
      subComponentsHeading: "Application Shells",
      id: "applicationui",
      subComponents: [
        {
          title: "Create Forms (CRUD)",
          route: "/components/application_ui/create_form",
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/application/create-page-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/application/create-page.svg",
          noOfComponents: 5,
        },
        {
          // thumbnail: thumbnail,
          title: "Delete Confirm (CRUD)",
          route: "/components/application_ui/delete_confirm",
          noOfComponents: 6,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/application/delete-modal-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/application/delete-modal.svg",
        },
        {
          // thumbnail: thumbnail,
          title: "Success Message (CRUD)",
          route: "/components/application_ui/success_message",
          noOfComponents: 5,
          iconDark:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/application/success-modal-dark.svg",
          iconLight:
            "https://flowbite.s3.amazonaws.com/block-thumbnails/application/success-modal.svg",
        },
      ],
    },
  ];

  return (
    <>
      <div class="relative mx-auto w-full max-w-container space-y-20 px-4 pt-20 sm:px-6 lg:px-8 pb-20">
        {sections.map((item, index) => {
          return (
            <section id="product-marketing" class="scroll-mt-28" key={index}>
              {item.heading && (
                <h2
                  class="text-xl font-bold text-slate-900"
                  id={item.id && item.id}
                >
                  {item.heading}
                </h2>
              )}
              {item.description && (
                <p class="mt-3 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>
              )}
              <div class="mt-10 divide-y divide-slate-100 border-t border-slate-100 lg:mt-12">
                <section
                  id="product-marketing-sections"
                  class="grid scroll-mt-12 grid-cols-1 gap-x-8 gap-y-10 py-10 lg:py-12 xl:grid-cols-4"
                >
                  <h3 class="text-base font-semibold text-slate-900">
                    {item.subComponentsHeading}
                  </h3>
                  <ul class="col-span-3 grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 sm:gap-y-10 md:grid-cols-3 xl:gap-x-8">
                    {item.subComponents.map((data, index2) => {
                      return (
                        <li>
                          <div class="group relative before:absolute before:-inset-2.5 before:rounded-[20px] before:bg-gray-50 before:opacity-0 hover:before:opacity-100">
                            <div class="relative aspect-[2/1] overflow-hidden rounded-lg bg-gray-100 ring-1 ring-gray-900/10">
                              <img
                                src={data?.iconDark}
                                alt=""
                                class="absolute inset-0 h-full w-full object-contain"
                              />
                            </div>
                            <h4 class="mt-4 text-sm font-medium text-slate-900 group-hover:text-indigo-600">
                              <a href={data.route}>
                                <span class="absolute -inset-2.5 z-10"></span>
                                <span class="relative">{data.title}</span>
                              </a>
                            </h4>
                            <p class="relative mt-1.5 text-xs font-medium text-slate-500">
                              {data.noOfComponents} components
                            </p>
                            {data.locked === true && (
                              <>
                                <p class="pointer-events-none absolute right-3 top-3 z-10 flex items-center justify-center rounded-full bg-gray-900 bg-opacity-30 p-1 text-white">
                                  <span class="sr-only">
                                    PNG previews only, upgrade to get the HTML.
                                  </span>
                                </p>
                              </>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
};

export default Section;
