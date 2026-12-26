import React from "react";
import { CURATED_BUNDLES, PRODUCTS } from "../data/products.js";
import { useOrder } from "../context/OrderContext.jsx";
import { Icon } from "./Icons.jsx";

export function CuratedBundles() {
  const { addBundle, setIsDrawerOpen } = useOrder();

  return (
    <section
      className="bundles-section"
      id="paket-pilihan"
      aria-labelledby="paketPilihanTitle"
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <h2 id="paketPilihanTitle" className="section-title">
              Paket Siap Pesan Sesuai Kebutuhan
            </h2>
            <p className="section-subtitle">
              Disusun dari kombinasi yang paling sering dicari untuk stok freezer mingguan, jamuan arisan, atau hantaran keluarga. Semua isi dapat diubah bebas di Daftar Pesanan.
            </p>
            <span className="section-rule" aria-hidden="true" />
          </div>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setIsDrawerOpen(true)}
          >
            <Icon name="bag" size={17} />
            <span>Buka Daftar Pesanan</span>
          </button>
        </div>

        <div className="bundles-grid">
          {CURATED_BUNDLES.map((bundle) => {
            const bundleProducts = bundle.productIds
              .map((id) => PRODUCTS.find((p) => p.id === id))
              .filter(Boolean);

            const tagClass =
              bundle.tone === "frost"
                ? "tag tag--frost"
                : bundle.tone === "ochre"
                  ? "tag tag--ochre"
                  : "tag tag--muted";

            return (
              <article className="bundle-card" key={bundle.id}>
                <div className="bundle-mosaic" aria-hidden="true">
                  {bundleProducts.slice(0, 3).map((item) => (
                    <div className="bundle-mosaic-cell" key={item.id}>
                      <img
                        src={item.image}
                        alt=""
                        width={item.width}
                        height={item.height}
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: item.objectPosition }}
                      />
                    </div>
                  ))}
                </div>

                <div className="bundle-body">
                  <div className="bundle-meta">
                    <span className={tagClass}>{bundle.badge}</span>
                    <span className="product-prep">{bundle.audience}</span>
                  </div>

                  <h3 className="bundle-title">{bundle.title}</h3>
                  <p className="bundle-desc">{bundle.description}</p>

                  <ul className="bundle-items" aria-label={`Isi ${bundle.title}`}>
                    {bundleProducts.map((item) => (
                      <li key={item.id}>
                        <Icon name="check" size={14} />
                        <span>{item.name}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="bundle-actions">
                    <button
                      type="button"
                      className={`btn ${
                        bundle.tone === "frost" ? "btn-burgundy" : "btn-outline"
                      } btn-block`}
                      onClick={() => addBundle(bundle.productIds, bundle.title)}
                    >
                      <Icon name="plus" size={16} />
                      <span>Masukkan Paket ke Daftar</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
