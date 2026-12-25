import React, { useEffect, useState } from "react";
import { BRAND } from "../data/products.js";
import { useOrder } from "../context/OrderContext.jsx";
import { Icon } from "./Icons.jsx";

export function Header({ onNavigate }) {
  const { totalCount, setIsDrawerOpen } = useOrder();
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleNavClick = (sectionId, categoryId) => {
    setMenuOpen(false);
    if (onNavigate) onNavigate(sectionId, categoryId);
  };

  return (
    <header className={`site-header${isScrolled ? " is-scrolled" : ""}`}>
      <div className="container header-inner">
        <a
          href="#top"
          className="brand-mark"
          onClick={() => handleNavClick("top")}
        >
          <span className="brand-crest" aria-hidden="true">DD</span>
          <span>{BRAND.name}</span>
        </a>

        <nav
          id="primaryNav"
          className={`site-nav${menuOpen ? " is-open" : ""}`}
          aria-label="Navigasi utama"
        >
          <ul className="nav-list">
            <li>
              <a
                href="#menu-utama"
                className="nav-link"
                onClick={() => handleNavClick("menu-utama", "frozen")}
              >
                Frozen Food
              </a>
            </li>
            <li>
              <a
                href="#menu-utama"
                className="nav-link"
                onClick={() => handleNavClick("menu-utama", "culinary")}
              >
                Masakan Pre-Order
              </a>
            </li>
            <li>
              <a
                href="#bonus-kue"
                className="nav-link"
                onClick={() => handleNavClick("bonus-kue")}
              >
                Bonus Kue
              </a>
            </li>
            <li>
              <a
                href="#layanan"
                className="nav-link"
                onClick={() => handleNavClick("layanan")}
              >
                Layanan
              </a>
            </li>
            <li>
              <a
                href="#kontak"
                className="nav-link"
                onClick={() => handleNavClick("kontak")}
              >
                Kontak
              </a>
            </li>
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="cart-btn"
            onClick={() => setIsDrawerOpen(true)}
            aria-haspopup="dialog"
            aria-label={`Buka Daftar Pesanan, ${totalCount} item`}
          >
            <Icon name="bag" size={18} />
            <span className="cart-label">Pesanan</span>
            <span className="cart-count" aria-live="polite">{totalCount}</span>
          </button>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="primaryNav"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <Icon name={menuOpen ? "close" : "menu"} size={20} />
            <span>{menuOpen ? "Tutup" : "Menu"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
