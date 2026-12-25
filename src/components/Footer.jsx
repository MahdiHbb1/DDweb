import React from "react";
import { BRAND, buildWhatsAppUrl } from "../data/products.js";
import { Icon } from "./Icons.jsx";

export function Footer({ onNavigate }) {
  const go = (sectionId, catId) => (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(sectionId, catId);
    }
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#top" className="footer-logo" onClick={go("top")}>
              {BRAND.name}
            </a>
            <p className="footer-desc">
              Dapur penyedia frozen food siap olah dan masakan pre-order untuk kebutuhan rumah tangga maupun acara. Aneka kue dan pastry tersedia sebagai pelengkap pesanan.
            </p>
            <div className="footer-chips">
              <a
                href={buildWhatsAppUrl(BRAND.defaultWaMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-chip"
              >
                <Icon name="whatsapp" size={16} />
                <span>{BRAND.whatsappDisplay}</span>
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-chip"
              >
                <Icon name="instagram" size={16} />
                <span>{BRAND.instagramHandle}</span>
              </a>
            </div>
          </div>

          <div>
            <h2 className="footer-heading">Menu &amp; Kategori</h2>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={go("menu-utama", "frozen")}>
                  Frozen Food
                </button>
              </li>
              <li>
                <button type="button" onClick={go("menu-utama", "culinary")}>
                  Masakan Pre-Order
                </button>
              </li>
              <li>
                <button type="button" onClick={go("menu-utama", "hampers")}>
                  Tampahan &amp; Hampers
                </button>
              </li>
              <li>
                <a href="#bonus-kue" onClick={go("bonus-kue")}>
                  Bonus Kue &amp; Pastry
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Pemesanan &amp; Info</h2>
            <ul className="footer-links">
              <li>
                <a href="#tentang" onClick={go("tentang")}>
                  Tentang Dapur
                </a>
              </li>
              <li>
                <a href="#layanan" onClick={go("layanan")}>
                  Layanan
                </a>
              </li>
              <li>
                <a href="#kontak" onClick={go("kontak")}>
                  Kontak &amp; Jam Buka
                </a>
              </li>
              <li>
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              </li>
            </ul>
            <p className="footer-hours">
              {BRAND.hoursWeekday}
              <br />
              {BRAND.hoursWeekend}
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 {BRAND.name}. Seluruh hak cipta dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}
