import React from "react";
import { buildWhatsAppUrl } from "../data/products.js";
import { useOrder } from "../context/OrderContext.jsx";
import { Icon } from "./Icons.jsx";

export function ProductCard({ product, variant = "primary" }) {
  const { addItem, setQuickViewProduct } = useOrder();
  const isSecondary = variant === "secondary" || product.tier === "secondary";

  const tagClass =
    product.tone === "frost"
      ? "tag tag--frost"
      : product.tone === "ochre"
        ? "tag tag--ochre"
        : "tag tag--muted";

  const quickWaMsg = isSecondary
    ? `Halo D'pur D'jadjan, saya ingin menambahkan kue pelengkap ${product.name} pada pesanan saya.`
    : `Halo D'pur D'jadjan, saya ingin memesan ${product.name} (${product.tag}).`;

  return (
    <article
      className={`product-card ${isSecondary ? "product-card--secondary" : "product-card--primary"}`}
    >
      <button
        type="button"
        className="product-media-btn"
        onClick={() => setQuickViewProduct(product)}
        aria-label={`Perbesar foto dan detail ${product.name}`}
      >
        <img
          src={product.image}
          alt={product.name}
          width={product.width}
          height={product.height}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: product.objectPosition }}
        />
        <span className="media-zoom-hint" aria-hidden="true">
          <Icon name="expand" size={16} />
        </span>
      </button>

      <div className="product-body">
        <div className="product-meta">
          <span className={tagClass}>{product.tag}</span>
          <span className="product-prep">{product.prepNote}</span>
        </div>

        <h3 className="product-title">
          <button
            type="button"
            className="product-title-btn"
            onClick={() => setQuickViewProduct(product)}
          >
            {product.name}
          </button>
        </h3>

        <p className="product-desc">{product.description}</p>

        {isSecondary ? (
          <div className="product-actions product-actions--single">
            <button
              type="button"
              className="btn btn-quiet"
              onClick={() => addItem(product.id)}
            >
              <Icon name="plus" size={16} />
              <span>Tambah sebagai Pelengkap</span>
            </button>
          </div>
        ) : (
          <div className="product-actions">
            <button
              type="button"
              className="btn btn-burgundy"
              onClick={() => addItem(product.id)}
            >
              <Icon name="plus" size={16} />
              <span>Tambah ke Pesanan</span>
            </button>
            <a
              href={buildWhatsAppUrl(quickWaMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa-outline"
              aria-label={`Pesan cepat ${product.name} via WhatsApp`}
            >
              <Icon name="whatsapp" size={16} />
              <span>Chat WA</span>
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
