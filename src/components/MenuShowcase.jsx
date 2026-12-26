import React, { useMemo, useRef, useState } from "react";
import { getProductsByCategory } from "../data/products.js";
import { ProductCard } from "./ProductCard.jsx";
import { Icon } from "./Icons.jsx";

const TABS = [
  { id: "frozen", label: "Frozen Food", count: getProductsByCategory("frozen").length },
  { id: "culinary", label: "Masakan Pre-Order", count: getProductsByCategory("culinary").length },
  { id: "hampers", label: "Tampahan & Hampers", count: getProductsByCategory("hampers").length },
  { id: "all-primary", label: "Semua Utama", count: getProductsByCategory("all-primary").length }
];

const OCCASIONS = [
  { id: "all", label: "Semua Kebutuhan" },
  { id: "stok-harian", label: "Stok Freezer Harian" },
  { id: "acara-keluarga", label: "Acara & Pengajian" },
  { id: "hantaran", label: "Hantaran & Syukuran" }
];

export function MenuShowcase({ activeCategory, onCategoryChange }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeOccasion, setActiveOccasion] = useState("all");
  const tabRefs = useRef([]);

  const items = useMemo(() => {
    const source = getProductsByCategory(activeCategory);
    const byOccasion =
      activeOccasion === "all"
        ? source
        : source.filter(
            (item) =>
              item.occasion === activeOccasion ||
              (Array.isArray(item.occasions) && item.occasions.includes(activeOccasion))
          );

    const q = searchQuery.trim().toLowerCase();
    if (!q) return byOccasion;
    return byOccasion.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q) ||
        item.prepNote.toLowerCase().includes(q)
    );
  }, [activeCategory, activeOccasion, searchQuery]);

  const handleTabKeyDown = (e, idx) => {
    let next = idx;
    if (e.key === "ArrowRight") next = (idx + 1) % TABS.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = TABS.length - 1;
    else return;
    e.preventDefault();
    onCategoryChange(TABS[next].id);
    setActiveOccasion("all");
    tabRefs.current[next]?.focus();
  };

  const activeLabel = TABS.find((t) => t.id === activeCategory)?.label || "Menu Utama";
  const activeOccasionLabel =
    OCCASIONS.find((o) => o.id === activeOccasion)?.label || "Semua Kebutuhan";

  return (
    <section className="menu-section" id="menu-utama" aria-labelledby="menuUtamaTitle">
      <div className="container">
        <div className="section-header-row">
          <div>
            <h2 id="menuUtamaTitle" className="section-title">
              Menu Utama: Frozen Food &amp; Pre-Order
            </h2>
            <p className="section-subtitle">
              Pilih kategori menu, filter sesuai kebutuhan rumah atau acara, lalu klik foto produk untuk membandingkan foto studio dan foto asli dapur.
            </p>
            <span className="section-rule section-rule--frost" aria-hidden="true" />
          </div>

          <div className="tab-bar" role="tablist" aria-label="Kategori menu utama">
            {TABS.map((tab, idx) => {
              const selected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  data-cat={tab.id}
                  aria-selected={selected}
                  aria-controls="menuUtamaPanel"
                  tabIndex={selected ? 0 : -1}
                  className="tab-btn"
                  onClick={() => {
                    onCategoryChange(tab.id);
                    setActiveOccasion("all");
                  }}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                >
                  <span>{tab.label}</span>
                  <span style={{ opacity: 0.85, fontVariantNumeric: "tabular-nums" }}>
                    ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="occasion-bar" role="group" aria-label="Filter sesuai kebutuhan">
          <span className="occasion-label">Kebutuhan:</span>
          {OCCASIONS.map((occ) => (
            <button
              key={occ.id}
              type="button"
              className={`occasion-pill${activeOccasion === occ.id ? " is-active" : ""}`}
              aria-pressed={activeOccasion === occ.id}
              onClick={() => {
                setActiveOccasion(occ.id);
                if (occ.id !== "all" && activeCategory !== "all-primary") {
                  onCategoryChange("all-primary");
                }
              }}
            >
              {occ.label}
            </button>
          ))}
        </div>

        <div className="catalog-toolbar">
          <div className="search-field">
            <label htmlFor="primarySearch">Cari menu utama</label>
            <div className="search-input-wrap">
              <span className="search-icon">
                <Icon name="search" size={18} />
              </span>
              <input
                type="search"
                id="primarySearch"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Contoh: kebab, tahu bakso, kebuli, tumpeng"
              />
            </div>
          </div>

          <p className="catalog-count" aria-live="polite">
            {searchQuery.trim()
              ? `Menampilkan ${items.length} hasil untuk "${searchQuery.trim()}"`
              : activeOccasion !== "all"
                ? `${items.length} produk untuk ${activeOccasionLabel}`
                : `${items.length} produk pada kategori ${activeLabel}`}
          </p>
        </div>

        <div id="menuUtamaPanel" role="tabpanel" aria-labelledby={`tab-${activeCategory}`}>
          <div className="products-grid">
            {items.length > 0 ? (
              items.map((product) => (
                <ProductCard key={product.id} product={product} variant="primary" />
              ))
            ) : (
              <div className="state-box">
                <div className="state-icon">
                  <Icon name="search" size={24} />
                </div>
                <h3>Menu tidak ditemukan</h3>
                <p>
                  Tidak ada produk yang cocok dengan filter saat ini
                  {searchQuery.trim() ? ` untuk kata kunci "${searchQuery.trim()}"` : ""}.
                </p>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveOccasion("all");
                    onCategoryChange("all-primary");
                  }}
                >
                  Tampilkan Semua Menu Utama
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
