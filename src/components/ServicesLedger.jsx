import React from "react";
import { BRAND, SERVICES, buildWhatsAppUrl } from "../data/products.js";
import { useOrder } from "../context/OrderContext.jsx";
import { Icon } from "./Icons.jsx";

export function ServicesLedger() {
  const { setIsDrawerOpen } = useOrder();

  return (
    <section className="dark-surface" id="layanan" aria-labelledby="layananTitle">
      <div className="container services-layout">
        <div>
          <h2 id="layananTitle" className="section-title">
            Layanan dari Stok Harian sampai Acara Besar
          </h2>
          <p className="section-subtitle">
            Seluruh pesanan frozen food, nasi box, tampahan acara, maupun kue pelengkap bisa diatur lewat satu percakapan WhatsApp.
          </p>
          <span className="section-rule section-rule--gold" aria-hidden="true" />
          <div className="services-cta">
            <button
              type="button"
              className="btn btn-gold"
              onClick={() => setIsDrawerOpen(true)}
            >
              <Icon name="bag" size={18} />
              <span>Buka Daftar Pesanan</span>
            </button>
            <a
              href={buildWhatsAppUrl(BRAND.defaultWaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-dark"
            >
              <Icon name="whatsapp" size={18} />
              <span>Tanya CS WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="services-ledger">
          {SERVICES.map((svc) => (
            <div className="service-row" key={svc.title}>
              <div className="service-icon">
                <Icon name={svc.icon} size={22} />
              </div>
              <div>
                <h3>{svc.title}</h3>
                <p>{svc.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
