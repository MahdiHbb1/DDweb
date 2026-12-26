import React, { useEffect, useRef, useState } from "react";
import { buildWhatsAppUrl } from "../data/products.js";
import { useOrder } from "../context/OrderContext.jsx";
import { Icon } from "./Icons.jsx";

export function OrderDrawer() {
  const {
    items,
    isDrawerOpen,
    setIsDrawerOpen,
    updateQty,
    removeItem,
    clearItems,
    formatOrderMessage,
    formatGroupShareMessage,
    showToast
  } = useOrder();

  const [customerName, setCustomerName] = useState("");
  const [notes, setNotes] = useState("");
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isDrawerOpen) return;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsDrawerOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isDrawerOpen, setIsDrawerOpen]);

  if (!isDrawerOpen) return null;

  const waUrl = buildWhatsAppUrl(formatOrderMessage(customerName, notes));

  const handleCopy = async () => {
    const text = formatOrderMessage(customerName, notes);
    try {
      await navigator.clipboard.writeText(text);
      showToast("Ringkasan pesanan berhasil disalin.");
    } catch {
      showToast("Silakan klik Kirim Pesanan via WhatsApp.");
    }
  };

  const handleCopyGroupShare = async () => {
    const text = formatGroupShareMessage(notes);
    try {
      await navigator.clipboard.writeText(text);
      showToast("Daftar usulan grup disalin. Siap ditempel ke grup WhatsApp.");
    } catch {
      showToast("Silakan salin ringkasan dari tombol Salin Ringkasan.");
    }
  };

  return (
    <div
      className="overlay-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) setIsDrawerOpen(false);
      }}
    >
      <aside
        className="order-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="orderDrawerTitle"
      >
        <div className="drawer-header">
          <div>
            <h2 id="orderDrawerTitle" className="drawer-title">
              Daftar Pesanan
            </h2>
            <p className="drawer-subtitle">
              Ringkasan item untuk dikirim ke WhatsApp D'pur D'jadjan atau dibagikan ke grup
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="icon-btn"
            onClick={() => setIsDrawerOpen(false)}
            aria-label="Tutup Daftar Pesanan"
          >
            <Icon name="close" size={20} />
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="drawer-empty">
              <div className="state-icon">
                <Icon name="bag" size={26} />
              </div>
              <h3>Daftar pesanan masih kosong</h3>
              <p>
                Pilih produk Frozen Food, Paket Siap Pesan, atau Masakan Pre-Order terlebih dahulu, lalu tambahkan Bonus Kue jika diperlukan.
              </p>
              <a
                href="#menu-utama"
                className="btn btn-burgundy"
                onClick={() => setIsDrawerOpen(false)}
              >
                Pilih Menu Utama
              </a>
            </div>
          ) : (
            <ul className="order-item-list">
              {items.map((item) => (
                <li className="order-item" key={item.id}>
                  <img
                    src={item.image}
                    alt={item.name}
                    width={64}
                    height={64}
                    className="order-item-thumb"
                  />
                  <div>
                    <span
                      className={`order-item-cat${
                        item.tier === "secondary" ? " order-item-cat--secondary" : ""
                      }`}
                    >
                      {item.tier === "secondary" ? "Bonus Kue (Pelengkap)" : item.tag}
                    </span>
                    <p className="order-item-name">{item.name}</p>
                    <div className="order-qty-row">
                      <div
                        className="qty-control"
                        role="group"
                        aria-label={`Atur jumlah ${item.name}`}
                      >
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => updateQty(item.id, -1)}
                          aria-label={`Kurangi ${item.name}`}
                        >
                          <Icon name="minus" size={14} />
                        </button>
                        <span className="qty-val" aria-live="polite">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => updateQty(item.id, 1)}
                          aria-label={`Tambah ${item.name}`}
                        >
                          <Icon name="plus" size={14} />
                        </button>
                      </div>
                      <button
                        type="button"
                        className="btn btn-danger-ghost btn-sm"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Hapus ${item.name}`}
                      >
                        <Icon name="trash" size={15} />
                        <span>Hapus</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            <div className="form-group">
              <label htmlFor="drawerName">Nama Pemesan (opsional)</label>
              <input
                id="drawerName"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Nama lengkap Anda"
              />
            </div>
            <div className="form-group">
              <label htmlFor="drawerNotes">Jadwal Kirim &amp; Catatan (opsional)</label>
              <textarea
                id="drawerNotes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Contoh: Kirim Sabtu pagi, tambah sambal"
              />
            </div>
            <div className="drawer-actions">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa btn-block"
              >
                <Icon name="whatsapp" size={18} />
                <span>Kirim Pesanan via WhatsApp</span>
              </a>
              <div className="drawer-secondary-grid">
                <button type="button" className="btn btn-outline btn-sm" onClick={handleCopy}>
                  <Icon name="copy" size={15} />
                  <span>Salin Ringkasan</span>
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={handleCopyGroupShare}
                >
                  <Icon name="share" size={15} />
                  <span>Bagikan ke Grup</span>
                </button>
              </div>
              <button
                type="button"
                className="btn btn-danger-ghost btn-sm btn-block"
                onClick={clearItems}
              >
                <Icon name="trash" size={15} />
                <span>Kosongkan Daftar Pesanan</span>
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
