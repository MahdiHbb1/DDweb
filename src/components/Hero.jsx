import React from "react";
import { BRAND, PRODUCTS, ORDERING_STEPS, buildWhatsAppUrl } from "../data/products.js";
import { useOrder } from "../context/OrderContext.jsx";
import { Icon } from "./Icons.jsx";

export function Hero({ onExploreFrozen }) {
  const { addItem, setQuickViewProduct } = useOrder();

  const stageItems = [
    PRODUCTS.find((p) => p.id === "frozen-tahu-bakso"),
    PRODUCTS.find((p) => p.id === "frozen-pastel-sambosa"),
    PRODUCTS.find((p) => p.id === "culinary-tampahan-biryani")
  ].filter(Boolean);

  return (
    <>
      <section className="hero-provisioner" id="top" aria-labelledby="heroHeading">
        <div className="container">
          <div className="hero-top">
            <h1 id="heroHeading" className="hero-title">
              Stok Frozen Food &amp; Masakan Pre-Order Siap Saji
            </h1>
            <div className="hero-lead-col">
              <p className="hero-subtitle">
                Dari kebab daging sapi, tahu bakso, dan sambosa berlabel PIRT untuk freezer rumah, sampai tampahan biryani dan tumpeng untuk acara keluarga. Aneka kue tersedia terpisah sebagai pelengkap.
              </p>
              <div className="hero-actions">
                <a
                  href="#menu-utama"
                  className="btn btn-gold"
                  onClick={() => onExploreFrozen && onExploreFrozen()}
                >
                  Lihat Menu Frozen
                </a>
                <a
                  href={buildWhatsAppUrl(BRAND.defaultWaMessage)}
                  className="btn btn-wa"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="whatsapp" size={18} />
                  <span>Pesan via WhatsApp</span>
                </a>
                <a href="#paket-pilihan" className="hero-secondary-link">
                  Lihat Paket Siap Pesan
                </a>
              </div>
            </div>
          </div>

          <div className="hero-stage">
            {stageItems.map((product, index) => (
              <article
                key={product.id}
                className={`stage-card${index === 0 ? " stage-card--lead" : ""}`}
              >
                <button
                  type="button"
                  className="stage-media-btn"
                  onClick={() => setQuickViewProduct(product)}
                  aria-label={`Lihat detail ${product.name}`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    width={product.width}
                    height={product.height}
                    style={{ objectPosition: product.objectPosition }}
                    fetchPriority={index === 0 ? "high" : "auto"}
                  />
                </button>
                <div className="stage-bar">
                  <div>
                    <span
                      className={`tag ${
                        product.tone === "frost" ? "tag--frost-solid" : "tag--burgundy-solid"
                      }`}
                    >
                      {product.categoryId === "frozen" ? "FROZEN FOOD" : "PRE-ORDER"}
                    </span>
                    <h2 className="stage-dish">{product.name}</h2>
                  </div>
                  <button
                    type="button"
                    className="stage-add-btn"
                    onClick={() => addItem(product.id)}
                  >
                    <Icon name="plus" size={15} />
                    <span>Pesan</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ordering-strip" aria-label="Alur pemesanan 4 langkah">
        <div className="container strip-grid">
          {ORDERING_STEPS.map((item) => (
            <div className="strip-step" key={item.step}>
              <span className="strip-num" aria-hidden="true">{item.step}</span>
              <div>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
