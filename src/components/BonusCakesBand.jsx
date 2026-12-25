import React from "react";
import { getProductsByCategory } from "../data/products.js";
import { ProductCard } from "./ProductCard.jsx";

export function BonusCakesBand() {
  const cakes = getProductsByCategory("cakes");

  return (
    <section className="bonus-section" id="bonus-kue" aria-labelledby="bonusKueHeading">
      <div className="container">
        <div className="section-header-row">
          <div>
            <h2 id="bonusKueHeading" className="bonus-title">
              Bonus Kue &amp; Pastry (Pelengkap Opsional)
            </h2>
            <p className="bonus-subtitle">
              Bolu, banana strudel, dan kue perayaan tersedia sebagai tambahan opsional setelah Anda memilih frozen food atau masakan utama.
            </p>
            <span className="section-rule section-rule--muted" aria-hidden="true" />
          </div>
        </div>

        <div className="products-grid products-grid--compact">
          {cakes.map((cake) => (
            <ProductCard key={cake.id} product={cake} variant="secondary" />
          ))}
        </div>
      </div>
    </section>
  );
}
