import React, { useEffect, useRef, useState } from "react";
import { buildWhatsAppUrl } from "../data/products.js";
import { useOrder } from "../context/OrderContext.jsx";
import { Icon } from "./Icons.jsx";

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addItem } = useOrder();
  const [activeSlide, setActiveSlide] = useState(0);
  const closeRef = useRef(null);

  useEffect(() => {
    setActiveSlide(0);
  }, [quickViewProduct?.id]);

  useEffect(() => {
    if (!quickViewProduct) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") setQuickViewProduct(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [quickViewProduct, setQuickViewProduct]);

  if (!quickViewProduct) return null;

  const isSecondary = quickViewProduct.tier === "secondary";
  const tagClass =
    quickViewProduct.tone === "frost"
      ? "tag tag--frost"
      : quickViewProduct.tone === "ochre"
        ? "tag tag--ochre"
        : "tag tag--muted";

  const gallery =
    Array.isArray(quickViewProduct.gallery) && quickViewProduct.gallery.length > 0
      ? quickViewProduct.gallery
      : [
          {
            src: quickViewProduct.image,
            label: "Foto Produk",
            alt: quickViewProduct.name,
            objectPosition: quickViewProduct.objectPosition
          }
        ];

  const currentMedia = gallery[activeSlide] || gallery[0];

  const waUrl = buildWhatsAppUrl(
    `Halo D'pur D'jadjan, saya ingin memesan ${quickViewProduct.name} (${quickViewProduct.tag}).`
  );

  return (
    <div
      className="overlay-backdrop overlay-backdrop--center"
      onClick={(e) => {
        if (e.target === e.currentTarget) setQuickViewProduct(null);
      }}
    >
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quickViewTitle"
      >
        <button
          ref={closeRef}
          type="button"
          className="icon-btn modal-close-abs"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Tutup detail produk"
        >
          <Icon name="close" size={20} />
        </button>

        <div className="modal-media-wrap">
          <div className="modal-media">
            <img
              src={currentMedia.src}
              alt={currentMedia.alt || quickViewProduct.name}
              width={quickViewProduct.width}
              height={quickViewProduct.height}
              style={{
                objectPosition: currentMedia.objectPosition || quickViewProduct.objectPosition
              }}
            />
          </div>
          {gallery.length > 1 && (
            <div
              className="modal-gallery-switch"
              role="group"
              aria-label={`Pilih tampilan foto ${quickViewProduct.name}`}
            >
              {gallery.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  className={`gallery-switch-btn${activeSlide === idx ? " is-active" : ""}`}
                  aria-pressed={activeSlide === idx}
                  onClick={() => setActiveSlide(idx)}
                >
                  {slide.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="modal-body">
          <div className="product-meta">
            <span className={tagClass}>{quickViewProduct.tag}</span>
            <span className="product-prep">{quickViewProduct.prepNote}</span>
          </div>
          <h2 id="quickViewTitle" className="modal-title">
            {quickViewProduct.name}
          </h2>
          <p className="product-desc">{quickViewProduct.description}</p>
          <p className="modal-note">{quickViewProduct.detailNote}</p>

          <div className="modal-actions">
            <button
              type="button"
              className={isSecondary ? "btn btn-quiet btn-block" : "btn btn-burgundy btn-block"}
              onClick={() => {
                addItem(quickViewProduct.id);
                setQuickViewProduct(null);
              }}
            >
              <Icon name="plus" size={16} />
              <span>
                {isSecondary ? "Tambah sebagai Pelengkap" : "Tambah ke Daftar Pesanan"}
              </span>
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa btn-block"
            >
              <Icon name="whatsapp" size={18} />
              <span>Pesan Cepat via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
