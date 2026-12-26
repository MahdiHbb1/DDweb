# Brand & Market Positioning Strategy: D'pur D'jadjan

Dokumen ini merangkum arah merek, positioning, dan keputusan produk di balik pembaruan etalase **D'pur D'jadjan v2.1.0**. Seluruh isi berpegang pada fakta produk di [PRODUCT.md](../PRODUCT.md) dan tidak mencantumkan angka statistik, harga, testimoni, atau klaim lokasi yang tidak terverifikasi.

---

## 1. Analisis Kebiasaan (Customer Buying Habits)

Pelanggan D'pur D'jadjan umumnya bergerak dalam dua pola pemesanan yang berbeda:

| Pola Kebiasaan | Situasi Utama | Kebutuhan di Website |
| --- | --- | --- |
| **Stok Freezer Mingguan** | Rumah tangga mengisi ulang lauk dan camilan praktis untuk sarapan cepat, bekal kerja atau sekolah, dan tamu mendadak. | Akses cepat ke daftar Frozen Food, cara olah singkat di kartu produk, dan paket siap-masuk daftar (`Paket Stok Freezer Mingguan`) agar tidak perlu klik satu per satu. |
| **Pre-Order Acara Terjadwal** | Keluarga, panitia pengajian, arisan, atau kantor merencanakan sajian H-2 hingga H-3 lewat diskusi di grup WhatsApp. | Filter kebutuhan acara, ringkasan pesanan terstruktur yang bisa langsung disalin ke grup (`Bagikan ke Grup`), dan tombol konfirmasi langsung ke WhatsApp resmi. |

Kue dan pastry tidak menjadi pemicu pencarian utama, melainkan ditambahkan belakangan ketika pelanggan sudah memilih stok frozen food atau paket acara dalam satu pengiriman.

---

## 2. Tren (Culinary & Visual Commerce Trends)

Tiga pergeseran perilaku belanja kuliner yang langsung memengaruhi desain etalase:

1. **Foto studio rapi yang tetap transparan:** Foto makanan dengan pencahayaan studio meningkatkan daya tarik awal, sementara pembeli rumahan tetap ingin melihat foto asli dapur atau kemasan berlabel PIRT sebelum memesan. Karena itu, modal detail produk menyediakan pemilih tampilan **Foto Studio** dan **Foto Asli Dapur**.
2. **Belanja sosial berbasis WhatsApp (zero-friction checkout):** Pelanggan keluarga lebih nyaman menyusun daftar item lalu mengonfirmasi jadwal kirim, stok, dan biaya secara langsung di WhatsApp dibanding membuat akun e-commerce panjang.
3. **Informasi saji ringkas di kartu produk:** Label pendek seperti `Panggang di teflon`, `Goreng atau kukus`, `Siap dibagikan`, dan `Tambahan opsional` membantu pembeli menilai kecocokan produk dalam beberapa detik.

---

## 3. Target Market

| Segmen | Prioritas | Profil & Kebutuhan Inti | Jalur Masuk Utama di Website |
| --- | --- | --- | --- |
| **Keluarga & Rumah Tangga Sibuk** | Primer | Membutuhkan stok frozen food yang bersih, rapi disimpan di freezer, mudah diolah tanpa bumbu ulang, dan jelas asal kemasannya (label PIRT pada Pastel Sambosa). | Hero stage Frozen Food, filter `Stok Freezer Harian`, `Paket Stok Freezer Mingguan`. |
| **Koordinator Acara Keluarga, Pengajian & Kantor** | Primer-Sekunder | Membutuhkan tampahan biryani atau kebuli, tumpeng, nasi box, bento, atau paket aqiqah yang siap dibagikan tepat waktu. | Filter `Acara & Pengajian`, `Hantaran & Syukuran`, fitur `Bagikan ke Grup` di panel Daftar Pesanan. |
| **Pembeli Bingkisan & Pelengkap Acara** | Tersier | Sudah memesan menu utama lalu ingin menambahkan banana strudel, chiffon, fruit cake, atau kue ulang tahun dalam satu pengiriman. | Pita tenang `Bonus Kue & Pastry` di bawah katalog utama dan layanan. |

---

## 4. Posisi Pasar (Market Positioning)

D'pur D'jadjan memosisikan diri sebagai **Dapur Rumahan Spesialis Frozen Food & Masakan Pre-Order**, dengan batas yang tegas terhadap dua kategori pembanding:

- **Berbeda dari frozen food massal pabrikan:** Menekankan cita rasa olahan rumah (kebab daging sapi, tahu bakso spesial, sambosa daging sapi, roti canai, kue lumpur) dengan kemasan higienis berlabel PIRT dan jalur komunikasi langsung ke dapur.
- **Berbeda dari toko kue konvensional:** Frozen food dan masakan pre-order menguasai hero, navigasi utama, tab katalog, dan paket pilihan. Aneka kue tampil terpisah sebagai pelengkap opsional.

Arah visual **Provisioner Studio** (espresso matte `#160F0D`, burgundy `#6B1422`, saffron gold `#E5A93B`, frost teal `#0F524B` khusus Frozen Food, dan permukaan katalog putih bersih `#FFFFFF`) memperkuat kesan dapur modern yang tertata, bersih, dan serius pada produk utama.

---

## 5. Lingkungan Pengaruh (Sphere of Influence)

Keputusan pesan biasanya dipengaruhi oleh lingkaran kepercayaan yang dekat:

1. **Grup WhatsApp keluarga, RT, pengajian, dan kantor:** Rekomendasi dari satu orang yang pernah memesan atau daftar usulan menu yang dibagikan di grup menjadi pendorong utama pesanan kolektif. Fitur `Bagikan ke Grup` menyusun daftar item dengan format rapi untuk langsung ditempel ke obrolan grup.
2. **Instagram (`@dpurdjadjan`):** Etalase visual harian untuk membangun rasa percaya lewat variasi foto hidangan studio maupun dokumentasi asli dapur.
3. **Kualitas visual kemasan & hantaran:** Stiker merek `DD`, informasi PIRT pada kemasan sambosa, dan besek rapi pada hampers membantu pengirim merasa percaya diri saat menyerahkan bingkisan kepada kerabat atau rekan.

---

## 6. Keterlacakan Strategi ke Fitur Website

| Pilar Strategi | Implementasi Nyata di Kode | File Terkait |
| --- | --- | --- |
| **Analisis Kebiasaan** | 3 paket preset 1-klik (`Paket Stok Freezer Mingguan`, `Paket Jamuan Arisan & Pengajian`, `Paket Syukuran & Hantaran Rapi`) berbasis ID produk asli tanpa harga buatan. | `src/data/products.js`, `src/components/CuratedBundles.jsx`, `src/context/OrderContext.jsx` |
| **Tren** | Pemilih tampilan **Foto Studio** dan **Foto Asli Dapur** di `QuickViewModal` serta label cara olah ringkas di setiap kartu. | `src/components/QuickViewModal.jsx`, `src/components/ProductCard.jsx` |
| **Target Market** | Filter kebutuhan (`Semua Kebutuhan`, `Stok Freezer Harian`, `Acara & Pengajian`, `Hantaran & Syukuran`) di `MenuShowcase` dan pemisahan pita `Bonus Kue`. | `src/components/MenuShowcase.jsx`, `src/components/BonusCakesBand.jsx` |
| **Posisi Pasar** | Hero stage fokus Frozen Food & Pre-Order, copy dapur rumahan yang alami (non-AI), palet Provisioner Studio terverifikasi WCAG AA/AAA. | `src/components/Hero.jsx`, `src/components/StorySplit.jsx`, `src/styles/tokens.css`, `src/styles/global.css` |
| **Lingkungan Pengaruh** | Tombol **Bagikan ke Grup** di `OrderDrawer` yang menyalin draf usulan pesanan siap tempel ke grup WhatsApp, ditambah tautan Instagram & WhatsApp resmi. | `src/components/OrderDrawer.jsx`, `src/context/OrderContext.jsx`, `src/components/ContactSection.jsx` |
