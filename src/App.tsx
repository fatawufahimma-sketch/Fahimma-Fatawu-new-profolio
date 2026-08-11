import { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Portfolio } from "./components/Portfolio";
import { WhyChooseMe } from "./components/WhyChooseMe";
import { HowItWorks } from "./components/HowItWorks";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { OwnerInboxModal } from "./components/OwnerInboxModal";
import { SetupGuideModal } from "./components/SetupGuideModal";

export default function App() {
  const [selectedServicePreFill, setSelectedServicePreFill] = useState<string>("Business Flyer & Social Media Design");
  const [isInboxOpen, setIsInboxOpen] = useState(false);
  const [isSetupGuideOpen, setIsSetupGuideOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(2); // Initial sample messages count

  // Fetch initial unread count
  useEffect(() => {
    fetch("/api/contact/messages")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.submissions)) {
          setUnreadCount(data.submissions.filter((m: any) => m.status === "new").length);
        }
      })
      .catch(() => {});
  }, []);

  const handleSelectService = (serviceTitle: string) => {
    setSelectedServicePreFill(serviceTitle);
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleRequestProject = (projectTitle: string, category: string) => {
    setSelectedServicePreFill(`${category}: ${projectTitle}`);
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-blue-600 selection:text-white">
      {/* Sticky Header Navigation */}
      <Navbar
        onOpenInbox={() => setIsInboxOpen(true)}
        onOpenSetupGuide={() => setIsSetupGuideOpen(true)}
        unreadCount={unreadCount}
      />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. About Me Section */}
        <About />

        {/* 3. Services Section (Exactly Three Services) */}
        <Services onSelectService={handleSelectService} />

        {/* 4. Portfolio / Sample Projects Gallery */}
        <Portfolio onRequestProject={handleRequestProject} />

        {/* 5. Why Choose Me Section (4 Reasons) */}
        <WhyChooseMe />

        {/* 6. How It Works Section (3 Steps) */}
        <HowItWorks />

        {/* 7. Working Contact Form Section */}
        <Contact
          selectedServicePreFill={selectedServicePreFill}
          onOpenInbox={() => setIsInboxOpen(true)}
          onOpenSetupGuide={() => setIsSetupGuideOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Owner Inbox Modal */}
      <OwnerInboxModal
        isOpen={isInboxOpen}
        onClose={() => setIsInboxOpen(false)}
        onUnreadChange={setUnreadCount}
      />

      {/* Owner Setup & Deployment Guide Modal */}
      <SetupGuideModal
        isOpen={isSetupGuideOpen}
        onClose={() => setIsSetupGuideOpen(false)}
      />
    </div>
  );
}
