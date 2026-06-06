import React, { Suspense, lazy } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from "./components/ui/sonner";

// Core components (keep synchronous as they are shared or critical)
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ScrollTopButton from "./components/ScrollTopButton";
import FloatingBar from "./components/FloatingBar/FloatingBar";
import SEO from './components/SEO';

import Hero from "./components/Hero";
// Lazy load all page components (Performance win: ~500KB+ reduction in initial JS)
// const Hero = lazy(() => import("./components/Hero"));
const About = lazy(() => import("./components/About"));
const Services = lazy(() => import("./components/Services"));
const Portfolio = lazy(() => import("./components/Portfolio"));
const Testimonials = lazy(() => import("./components/Testimonials"));
const Process = lazy(() => import("./components/Process"));
const Technologies = lazy(() => import("./components/Technologies"));
const FAQ = lazy(() => import("./components/FAQ"));
const Blog = lazy(() => import("./components/Blog"));
const Contact = lazy(() => import("./components/Contact"));
const DomainRegistration = lazy(() => import("./pages/DomainRegistration"));
const ProfessionalEmail = lazy(() => import("./components/ProfessionalEmail"));
const WebsiteDevelopment = lazy(() => import("./components/WebsiteDevelopment"));
const MobileAppDevelopment = lazy(() => import("./components/MobileAppDevelopment/MobileAppDevelopment"));
const Aboutuspage = lazy(() => import("./components/Aboutuspage/Aboutuspage"));
const Blogpage = lazy(() => import("./components/Blogpage/Blogpage"));
const Contactpage = lazy(() => import("./components/Contactpage/Contactpage"));
const PortfolioPage = lazy(() => import("./components/PortfolioPage/PortfolioPage"));
const WebHosting = lazy(() => import("./components/WebHosting"));
const DigitalMarketingPage = lazy(() => import("./components/DigitalMarketingPage/DigitalMarketingPage"));
const SocialMediaMarketingPage = lazy(() => import("./components/SocialMediaMarketingPage/SocialMediaMarketingPage"));
const SecurityPage = lazy(() => import("./components/SecurityPage/SecurityPage"));
const NotFound = lazy(() => import("./components/NotFound/NotFound"));

// Initial loading state
const PageLoader = () => (
  <div className="h-screen w-screen flex items-center justify-center bg-white">
    <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

const Home = () => {
  return (
    <div className="min-h-screen">
      <SEO
        title="Home"
        description="MBW Techimpex - Leading Digital Solutions Provider. We offer Web Development, Mobile Apps, Digital Marketing, and Security Services to grow your business."
        keywords="web development, mobile apps, digital marketing, seo, web security, chennai, india"
      />
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Testimonials />
        <Process />
        <Technologies />
        <FAQ />
        <Blog />
        <Contact />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <HelmetProvider>
        <BrowserRouter>
          <ScrollToTop /> {/* ✅ This triggers scroll on route changes */}
          <FloatingBar />
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />

              <Route path="/domain-registration" element={
                <>
                  <SEO
                    title="Domain Registration"
                    description="Secure your perfect domain name today. Fast, easy, and affordable domain registration services with MBW Techimpex."
                  />
                  <DomainRegistration />
                </>
              } />

              <Route path="/website-development" element={
                <>
                  <SEO
                    title="Website Development"
                    description="Custom website development services. We build responsive, high-performance, and SEO-friendly websites tailored to your business."
                  />
                  <Header />
                  <WebsiteDevelopment />
                  <Footer />
                  <Toaster />
                </>
              } />

              <Route path="/professional-email" element={
                <>
                  <SEO
                    title="Professional Email"
                    description="Get professional business email addresses for your team. Secure, reliable, and branded email solutions."
                  />
                  <Header />
                  <ProfessionalEmail />
                  <Footer />
                  <Toaster />
                </>
              } />

              <Route path="/mobile-app-development" element={
                <>
                  <SEO
                    title="Mobile App Development"
                    description="Expert mobile app development for iOS and Android. Transform your ideas into powerful mobile experiences."
                  />
                  <MobileAppDevelopment />
                </>
              } />

              <Route path="/web-hosting" element={
                <>
                  <SEO
                    title="Web Hosting"
                    description="Reliable and secure web hosting services. 99.9% uptime, fast servers, and 24/7 support for your website."
                  />
                  <Header />
                  <WebHosting />
                  <Footer />
                  <Toaster />
                </>
              } />

              <Route path="/about" element={
                <>
                  <SEO
                    title="About Us"
                    description="Learn about MBW Techimpex, our journey, mission, and the team driving digital innovation since 2004."
                  />
                  <Aboutuspage />
                </>
              } />

              <Route path="/blog" element={
                <>
                  <SEO
                    title="Blog"
                    description="Insights, trends, and updates from the world of technology, digital marketing, and web development."
                  />
                  <Blogpage />
                </>
              } />

              <Route path="/contact" element={
                <>
                  <SEO
                    title="Contact Us"
                    description="Get in touch with MBW Techimpex. We are here to help you with your digital needs. Contact us today!"
                  />
                  <Contactpage />
                </>
              } />

              <Route path="/portfolio" element={
                <>
                  <SEO
                    title="Portfolio"
                    description="Explore our portfolio of successful projects. See how we've helped businesses achieve their digital goals."
                  />
                  <PortfolioPage />
                </>
              } />

              <Route path="/digital-marketing" element={
                <>
                  <SEO
                    title="Digital Marketing"
                    description="Data-driven digital marketing services to grow your brand. SEO, PPC, Content Marketing, and more."
                  />
                  <DigitalMarketingPage />
                </>
              } />

              <Route path="/social-media" element={
                <>
                  <SEO
                    title="Social Media Marketing"
                    description="Engage your audience and build brand loyalty with our expert social media marketing strategies."
                  />
                  <SocialMediaMarketingPage />
                </>
              } />

              <Route path="/security" element={
                <>
                  <SEO
                    title="Web Security"
                    description="Protect your business with our comprehensive web security solutions. Malware scanning, SSL, and more."
                  />
                  <SecurityPage />
                </>
              } />

              {/* 404 Route */}
              <Route path="*" element={
                <>
                  <SEO
                    title="Page Not Found"
                    description="The page you are looking for does not exist."
                  />
                  <NotFound />
                </>
              } />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </HelmetProvider>
    </div>
  );
}

export default App;
