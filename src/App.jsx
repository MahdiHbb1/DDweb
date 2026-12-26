import React, { useState, useCallback } from "react";
import { OrderProvider } from "./context/OrderContext.jsx";
import { Header } from "./components/Header.jsx";
import { Hero } from "./components/Hero.jsx";
import { MenuShowcase } from "./components/MenuShowcase.jsx";
import { CuratedBundles } from "./components/CuratedBundles.jsx";
import { StorySplit } from "./components/StorySplit.jsx";
import { ServicesLedger } from "./components/ServicesLedger.jsx";
import { BonusCakesBand } from "./components/BonusCakesBand.jsx";
import { ContactSection } from "./components/ContactSection.jsx";
import { Footer } from "./components/Footer.jsx";
import { OrderDrawer } from "./components/OrderDrawer.jsx";
import { QuickViewModal } from "./components/QuickViewModal.jsx";
import { Toast } from "./components/Toast.jsx";

export default function App() {
  const [activeCategory, setActiveCategory] = useState("frozen");

  const handleNavigate = useCallback((sectionId, categoryId) => {
    if (categoryId) {
      setActiveCategory(categoryId);
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <OrderProvider>
      <a className="skip-link" href="#main-content">
        Langsung ke konten utama
      </a>

      <Header onNavigate={handleNavigate} />

      <main id="main-content">
        <Hero onExploreFrozen={() => setActiveCategory("frozen")} />
        <MenuShowcase
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        <CuratedBundles />
        <StorySplit />
        <ServicesLedger />
        <BonusCakesBand />
        <ContactSection />
      </main>

      <Footer onNavigate={handleNavigate} />
      <OrderDrawer />
      <QuickViewModal />
      <Toast />
    </OrderProvider>
  );
}
