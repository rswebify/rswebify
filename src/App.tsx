import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import LeadModal from "./components/LeadModal";
import MotionBackground from "./components/MotionBackground";

// Import modular pages
import Home from "./components/pages/Home";
import About from "./components/pages/About";
import Services from "./components/pages/Services";
import Industries from "./components/pages/Industries";
import Portfolio from "./components/pages/Portfolio";
import Pricing from "./components/pages/Pricing";
import Blog from "./components/pages/Blog";
import Contact from "./components/pages/Contact";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>("home");
  const [tabOrSection, setTabOrSection] = useState<string>("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<"quote" | "audit">("quote");

  const handleNavigate = (page: string, param?: string) => {
    setCurrentPage(page);
    setTabOrSection(param || "all");
    // Scroll to top on navigation change
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openQuoteModal = () => {
    setModalTab("quote");
    setIsModalOpen(true);
  };

  const openAuditModal = () => {
    setModalTab("audit");
    setIsModalOpen(true);
  };

  // Render active page based on routing state
  const renderPageContent = () => {
    switch (currentPage) {
      case "about":
        return <About />;
      case "services":
        return (
          <Services
            initialTab={tabOrSection}
            onOpenQuote={openQuoteModal}
            onOpenAudit={openAuditModal}
          />
        );
      case "industries":
        return (
          <Industries
            initialTab={tabOrSection}
            onOpenQuote={openQuoteModal}
          />
        );
      case "portfolio":
        return <Portfolio />;
      case "pricing":
        return <Pricing onOpenQuote={openQuoteModal} />;
      case "blog":
        return <Blog />;
      case "contact":
        return <Contact onOpenAudit={openAuditModal} />;
      case "home":
      default:
        return (
          <Home
            onNavigate={handleNavigate}
            onOpenQuote={openQuoteModal}
            onOpenAudit={openAuditModal}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/20 text-slate-800 font-sans flex flex-col justify-between relative" id="rs-webify-root">
      
      {/* Dynamic Animated Premium Motion Background */}
      <MotionBackground />

      {/* Sticky Navigation Header */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenQuote={openQuoteModal}
        onOpenAudit={openAuditModal}
      />

      {/* Main Page Area wrapped with smooth AnimatePresence transitions */}
      <main className="flex-grow py-6 sm:py-10 bg-transparent">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18, ease: "easeInOut" }}
            className="w-full"
          >
            {renderPageContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Block */}
      <Footer
        onNavigate={handleNavigate}
        onOpenQuote={openQuoteModal}
        onOpenAudit={openAuditModal}
      />

      {/* Shared Lead Forms Modal */}
      <LeadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialTab={modalTab}
      />

    </div>
  );
}
