import React from "react";
import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import "./App.css";

import CreateFormWithAccordion from "./typeScriptComp/application-ui/create-forms/accordion";
import Navbar from "./subComponent/Navbar/navbar";
import Home from "./SubContainer/Home/home";
import Heros from "./SubContainer/Heros/Heros";
import Loginforms from "./SubContainer/login-forms/loginforms";
import UserOnboarding from "./SubContainer/UserUnboarding/userUnboarding";
import Banners from "./SubContainer/banners/banners";
import AccountRecovery from "./SubContainer/account-recovery/account-recovery";
import ErrorPages from "./SubContainer/505-pages/ErrorPages";
import BlogSection from "./SubContainer/blog-sections/blog-sections";
import NotFound from "./SubContainer/404-pages/NotFound";
import ContactForm from "./SubContainer/contact-forms/contact-forms";
import ContactSection from "./SubContainer/content-sections/content-sections";
import CookieConsent from "./SubContainer/cookie-consent/cookie-consent";
import CTASection from "./SubContainer/cta-sections/cta-sections";
import CustomerLogos from "./SubContainer/customer-logos/customer-logos";
import EventSchedule from "./SubContainer/event-schedule/event-schedule";
import FaqSection from "./SubContainer/faq-sections/faq-sections";
import FeatureSection from "./SubContainer/feature-sections/feature-sections";
import FooterSections from "./SubContainer/footer-sections/footer-sections";
import Headers from "./SubContainer/headers/headers";
import MaintenancePages from "./SubContainer/maintenance-pages/maintenance-pages";
import NewsletterSections from "./SubContainer/newsletter-sections/newsletter-sections";
import Popups from "./SubContainer/popups/popups";
import PricingTables from "./SubContainer/pricing-tables/pricing-tables";
import ProjectPortfolio from "./SubContainer/project-portfolio/project-portfolio";
import RegisterForms from "./SubContainer/register-forms/register-forms";
import ResetPasswordForms from "./SubContainer/reset-password-forms/reset-password-forms";
import SocialProof from "./SubContainer/social-proof/social-proof";
import TeamSections from "./SubContainer/team-sections/team-sections";
import Testimonials from "./SubContainer/testimonials/testimonials";
import CreateForms from "./SubContainer/create-forms/create-forms";
import DeleteConfirm from "./SubContainer/delete-confirm/delete-confirm";
import SuccessMessage from "./SubContainer/success-message/success-message";
function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/components/marketing/heroes" element={<Heros />} />
          <Route
            path="/components/marketing/login-forms"
            element={<Loginforms />}
          />
          <Route
            path="/components/marketing/user-onboarding"
            element={<UserOnboarding />}
          />
          <Route path="/components/marketing/banners" element={<Banners />} />
          <Route
            path="/components/marketing/AccountRecovery"
            element={<AccountRecovery />}
          />
          <Route
            path="/components/marketing/505-ErrorPages"
            element={<ErrorPages />}
          />
          <Route
            path="/components/marketing/BlogSection"
            element={<BlogSection />}
          />
          <Route
            path="/components/marketing/404-NotFound"
            element={<NotFound />}
          />
          <Route
            path="/components/marketing/contact-form"
            element={<ContactForm />}
          />
          <Route
            path="/components/marketing/contact-section"
            element={<ContactSection />}
          />
          <Route
            path="/components/marketing/cookie-consent"
            element={<CookieConsent />}
          />
          <Route
            path="/components/marketing/cta-section"
            element={<CTASection />}
          />
          <Route
            path="/components/marketing/customer-logs"
            element={<CustomerLogos />}
          />
          <Route
            path="/components/marketing/event-schedule"
            element={<EventSchedule />}
          />
          <Route
            path="/components/marketing/faq-section"
            element={<FaqSection />}
          />
          <Route
            path="/components/marketing/feature-section"
            element={<FeatureSection />}
          />
          <Route
            path="/components/marketing/footer-section"
            element={<FooterSections />}
          />

          <Route
            path="/components/marketing/header"
            element={<Headers />}
          />
          <Route
            path="/components/marketing/maintenance_pages"
            element={<MaintenancePages />}
          />
          <Route
            path="/components/marketing/newsletter_sections"
            element={<NewsletterSections />}
          />
          <Route
            path="/components/marketing/popup"
            element={<Popups />}
          />
          <Route
            path="/components/marketing/pricing-tables"
            element={<PricingTables />}
          />
          <Route
            path="/components/marketing/project-portfolio"
            element={<ProjectPortfolio />}
          />
          <Route
            path="/components/marketing/register-forms"
            element={<RegisterForms />}
          />
          <Route
            path="/components/marketing/reset-password-forms"
            element={<ResetPasswordForms />}
          />
          <Route
            path="/components/marketing/social-proof"
            element={<SocialProof />}
          />
          <Route
            path="/components/marketing/team-sections"
            element={<TeamSections />}
          />
          <Route
            path="/components/marketing/testimonials"
            element={<Testimonials />}
          />
          
          {/* ========================= application UI  ========================*/}
          <Route
            path="/components/application_ui/create_form"
            element={<CreateForms />}
          />
          <Route
            path="/components/application_ui/delete_confirm"
            element={<DeleteConfirm />}
          />
          <Route
            path="/components/application_ui/success_message"
            element={<SuccessMessage />}
          />

          <Route path="*" element={<h1>Page not found</h1>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
