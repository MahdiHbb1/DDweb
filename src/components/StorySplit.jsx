import React from "react";
import { KITCHEN_PILLARS } from "../data/products.js";
import { Icon } from "./Icons.jsx";

export function StorySplit() {
  return (
    <section className="story-section" id="tentang" aria-labelledby="storyHeading">
      <div className="container story-grid">
        <div className="story-media">
          <img
            src="/images/studio/kitchen-spread-studio.jpg"
            alt="Suasana meja dapur studio D'pur D'jadjan dengan rempah utuh, wadah keramik, sambosa, dan tahu bakso hangat"
            width={864}
            height={1152}
            loading="lazy"
          />
        </div>

        <div>
          <h2 id="storyHeading" className="section-title">
            Dapur Rumahan yang Fokus pada Kesiapan Sajian
          </h2>
          <span className="section-rule" aria-hidden="true" />
          <div className="story-prose">
            <p>
              Berbeda dari produk beku pabrikan massal maupun toko kue konvensional, D'pur D'jadjan memfokuskan dapur pada dua lini utama: frozen food siap simpan untuk kebutuhan harian rumah tangga, serta masakan pre-order seperti nasi kebuli, nasi biryani, tumpeng, dan paket aqiqah untuk acara keluarga maupun kantor.
            </p>
            <p>
              Setiap pesanan dikemas rapi agar aman disimpan dan pantas saat dikirimkan sebagai bingkisan. Jika Anda membutuhkan hidangan penutup untuk melengkapi meja acara atau hantaran, pilihan kue dan bolu tersedia terpisah di bagian Bonus Kue.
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
