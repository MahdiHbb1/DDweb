import React, { useState } from "react";
import { CONTACT_ITEMS, buildWhatsAppUrl } from "../data/products.js";
import { useOrder } from "../context/OrderContext.jsx";
import { Icon } from "./Icons.jsx";

export function ContactSection() {
  const { showToast } = useOrder();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    category: "Frozen Food",
    message: ""
  });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (form.name.trim().length < 2) {
      nextErrors.name = "Nama lengkap wajib diisi minimal 2 huruf.";
    }
    if (form.phone.replace(/\D/g, "").length < 8) {
      nextErrors.phone = "Masukkan nomor WhatsApp yang valid (minimal 8 digit).";
    }
    if (form.message.trim().length < 5) {
      nextErrors.message = "Tuliskan detail pesanan atau pertanyaan Anda.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setResult(null);
      return;
    }

    const message = [
      "Halo D'pur D'jadjan, saya ingin berkonsultasi mengenai pesanan:",
      `Nama: ${form.name.trim()}`,
      `WhatsApp: ${form.phone.trim()}`,
      `Kategori: ${form.category}`,
      "",
      "Pesan:",
      form.message.trim()
    ].join("\n");

    setResult({ message, href: buildWhatsAppUrl(message) });
    setErrors({});
    setForm({ name: "", phone: "", category: "Frozen Food", message: "" });
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.message);
      showToast("Pesan pemesanan berhasil disalin.");
    } catch {
      showToast("Silakan klik tombol Kirim ke WhatsApp untuk melanjutkan.");
    }
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <section className="contact-section" id="kontak" aria-labelledby="kontakHeading">
      <div className="container contact-grid">
        <div>
          <h2 id="kontakHeading" className="section-title">
            Hubungi &amp; Konsultasi Pesanan
          </h2>
          <p className="section-subtitle">
            Tanyakan stok frozen food terbaru, jadwal masakan pre-order, atau permintaan jumlah banyak langsung lewat WhatsApp.
          </p>
          <span className="section-rule" aria-hidden="true" />

          <div className="contact-list">
            {CONTACT_ITEMS.map((item) => (
              <div className="contact-row" key={item.title}>
                <div className="contact-icon-box">
                  <Icon name={item.icon} size={20} />
                </div>
                <div>
                  <h3>{item.title}</h3>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p>{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="contact-form-card">
          <h3>Siapkan Pesan Konsultasi</h3>

          {hasErrors && (
            <div className="form-alert form-alert--error" role="alert">
              <Icon name="alert" size={18} />
              <span>Mohon lengkapi kolom yang ditandai sebelum mengirim pesan.</span>
            </div>
          )}

          {result && (
            <div className="form-alert form-alert--success" role="status">
              <p>
                <strong>Pesan Anda siap dikirim.</strong> Klik tombol di bawah untuk membuka WhatsApp dengan ringkasan otomatis.
              </p>
              <div className="form-success-actions">
                <a
                  href={result.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-wa btn-sm"
                >
                  <Icon name="whatsapp" size={16} />
                  <span>Kirim ke WhatsApp</span>
                </a>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={handleCopy}
                >
                  <Icon name="copy" size={16} />
                  <span>Salin Pesan</span>
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-row-2">
              <div className="form-group">
                <label htmlFor="cName">
                  Nama Lengkap <span className="req-mark" aria-hidden="true">*</span>
                </label>
                <input
                  id="cName"
                  type="text"
                  value={form.name}
                  onChange={handleChange("name")}
                  placeholder="Nama Anda"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "cNameErr" : undefined}
                />
                {errors.name && (
                  <p className="field-error" id="cNameErr">
                    <Icon name="alert" size={15} />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="cPhone">
                  Nomor WhatsApp <span className="req-mark" aria-hidden="true">*</span>
                </label>
                <input
                  id="cPhone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange("phone")}
                  placeholder="Contoh: 0812-3456-7890"
                  autoComplete="tel"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "cPhoneErr" : undefined}
                />
                {errors.phone && (
                  <p className="field-error" id="cPhoneErr">
                    <Icon name="alert" size={15} />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="cCategory">Kategori Pesanan</label>
              <select
                id="cCategory"
                value={form.category}
                onChange={handleChange("category")}
              >
                <option value="Frozen Food">Frozen Food</option>
                <option value="Masakan Pre-Order">Masakan Pre-Order &amp; Nasi Box</option>
                <option value="Tampahan & Hampers">Tampahan, Tumpeng &amp; Hampers</option>
                <option value="Bonus Kue & Pastry">Bonus Kue &amp; Pastry (Pelengkap)</option>
                <option value="Pertanyaan Umum">Pertanyaan Umum</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="cMessage">
                Detail Pesanan atau Pertanyaan <span className="req-mark" aria-hidden="true">*</span>
              </label>
              <textarea
                id="cMessage"
                value={form.message}
                onChange={handleChange("message")}
                placeholder="Sebutkan menu, jumlah porsi, dan rencana tanggal pengiriman"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "cMsgErr" : undefined}
              />
              {errors.message && (
                <p className="field-error" id="cMsgErr">
                  <Icon name="alert" size={15} />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            <button type="submit" className="btn btn-burgundy btn-block">
              Siapkan Pesan WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
