import React from "react";
import { KITCHEN_PILLARS } from "../data/products.js";
import { Icon } from "./Icons.jsx";

export function StorySplit() {
  return (
    <section className="story-section" id="tentang" aria-labelledby="storyHeading">
      <div className="container story-grid">
        <div className="story-media">
          <img
            src="/images/about-bg.png"
            alt="Ilustrasi suasana dapur D'pur D'jadjan saat menyiapkan bahan dan bumbu"
            width={768}
            height={998}
            loading="lazy"
          />
        </div>

        <div>
          <h2 id="storyHeading" className="section-title">
            Dapur yang Fokus pada Kesiapan Sajian
          </h2>
          <span className="section-rule" aria-hidden="true" />
          <div className="story-prose">
            <p>
              D'pur D'jadjan menyiapkan dua lini utama: frozen food yang dapat langsung disimpan di freezer untuk kebutuhan harian, serta masakan pre-order seperti nasi kebuli, nasi biryani, tumpeng, dan paket aqiqah untuk acara keluarga maupun kantor.
            </p>
            <p>
              Produk dikemas rapi agar aman saat disimpan maupun dikirim. Jika Anda membutuhkan hidangan penutup untuk melengkapi bingkisan atau meja acara, pilihan kue dan bolu tersedia di bagian Bonus Kue.
            </p>
          </div>

          <div className="pillars-grid">
            {KITCHEN_PILLARS.map((pillar) => (
              <div className="pillar-item" key={pillar.title}>
                <div className="pillar-head">
                  <Icon name={pillar.icon} size={18} />
                  <h3>{pillar.title}</h3>
                </div>
                <p>{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
