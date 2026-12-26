import { Suspense, lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "@/components/ui/toaster";
import Layout from "@/components/Layout";
import { CHURCH_PATH, citySlugs, serviceSlugs } from "@/lib/routes";
import HomePage from "@/pages/HomePage";
import ServicesPage from "@/pages/ServicesPage";
import ServiceLandingPage from "@/pages/ServiceLandingPage";
import CityLandingPage from "@/pages/CityLandingPage";
import ChurchWebsitePage from "@/pages/ChurchWebsitePage";
import PricingPage from "@/pages/PricingPage";
import PortfolioPage from "@/pages/PortfolioPage";
import AboutPage from "@/pages/AboutPage";
import ContactPage from "@/pages/ContactPage";
import OrderPage from "@/pages/OrderPage";
import BookAppointmentPage from "@/pages/BookAppointmentPage";
import FaqPage from "@/pages/FaqPage";
import BlogPage from "@/pages/BlogPage";
import BlogPostPage from "@/pages/BlogPostPage";
import PrivacyPage from "@/pages/PrivacyPage";
import NotFound from "@/pages/NotFound";

// Admin is private and blocked in robots.txt, so it is the only part that is
// not prerendered. Every public page must render fully on the server: do not
// lazy-load them.
const AdminPage = lazy(() => import("@/pages/AdminPage"));
const AdminAppointmentsPage = lazy(() => import("@/pages/AdminAppointmentsPage"));

const basename = import.meta.env.BASE_URL === "/" ? undefined : import.meta.env.BASE_URL.replace(/\/$/, "");

export function AppShell() {
  return (
    <>
      <Toaster />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/order" element={<OrderPage />} />
          <Route path="/book-appointment" element={<BookAppointmentPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path={CHURCH_PATH} element={<ChurchWebsitePage />} />
          <Route path="/knowledge-bank" element={<Navigate to={CHURCH_PATH} replace />} />
          {serviceSlugs.map((slug) => <Route key={slug} path={`/${slug}`} element={<ServiceLandingPage slug={slug} />} />)}
          {citySlugs.map((slug) => <Route key={slug} path={`/${slug}`} element={<CityLandingPage slug={slug} />} />)}
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="/admin" element={<Suspense fallback={null}><AdminPage /></Suspense>} />
        <Route path="/admin/appointments" element={<Suspense fallback={null}><AdminAppointmentsPage /></Suspense>} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter basename={basename}>
        <AppShell />
      </BrowserRouter>
    </HelmetProvider>
  );
}
