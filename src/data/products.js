// ============================================
// D'pur D'jadjan - Centralized Brand & Product Data
// Zero location/city mentions, zero fabricated prices/counts/testimonials
// ============================================

export const BRAND = {
  name: "D'pur D'jadjan",
  tagline: "Frozen Food & Masakan Pre-Order",
  whatsappNumber: "6287764230333",
  whatsappDisplay: "+62 877-6423-0333",
  email: "order@dpurdjadjan.com",
  instagramHandle: "@dpurdjadjan",
  instagramUrl: "https://instagram.com/dpurdjadjan",
  hoursWeekday: "Senin - Sabtu: 08:00 - 20:00 WIB",
  hoursWeekend: "Minggu: 09:00 - 18:00 WIB",
  defaultWaMessage:
    "Halo D'pur D'jadjan, saya ingin memesan produk frozen food dan masakan pre-order."
};

export const CATEGORIES = [
  {
    id: "frozen",
    slug: "frozen-food",
    label: "Frozen Food",
    shortLabel: "Frozen Food",
    tier: "primary",
    tone: "frost",
    description:
      "Makanan beku siap goreng atau panggang untuk stok harian di freezer rumah maupun sajian cepat saat tamu datang."
  },
  {
    id: "culinary",
    slug: "masakan-pre-order",
    label: "Masakan Pre-Order",
    shortLabel: "Pre-Order",
    tier: "primary",
    tone: "ochre",
    description:
      "Nasi box, bento, tumpeng, tampahan kebuli, biryani, hampers, dan paket aqiqah yang dimasak sesuai jadwal acara."
  },
  {
    id: "hampers",
    slug: "tampahan-hampers",
    label: "Tampahan & Hampers",
    shortLabel: "Tampahan",
    tier: "primary",
    tone: "ochre",
    description:
      "Paket porsi besar dan bingkisan rapi untuk syukuran, arisan, aqiqah, dan acara kantor."
  },
  {
    id: "cakes",
    slug: "bonus-kue",
    label: "Bonus Kue & Pastry",
    shortLabel: "Bonus Kue",
    tier: "secondary",
    tone: "muted",
    description:
      "Pilihan bolu, strudel, dan kue ulang tahun sebagai tambahan opsional setelah Anda memilih frozen food atau masakan utama."
  }
];

export const PRODUCTS = [
  // ---- PRIMARY: FROZEN FOOD (6 items) ----
  {
    id: "frozen-kebab",
    categoryId: "frozen",
    tier: "primary",
    tone: "frost",
    name: "Kebab Daging Sapi",
    tag: "Frozen Food",
    prepNote: "Panggang di teflon",
    description:
      "Tortilla isi daging sapi berbumbu yang dikemas rapat untuk freezer, praktis dipanggang sebelum disajikan.",
    detailNote:
      "Simpan di freezer. Biarkan sebentar di suhu ruang lalu panggang di wajan datar hingga permukaannya keemasan.",
    image: "/images/kebab.jpeg",
    width: 1902,
    height: 1792,
    objectPosition: "center center",
    featured: true
  },
  {
    id: "frozen-tahu-bakso",
    categoryId: "frozen",
    tier: "primary",
    tone: "frost",
    name: "Tahu Bakso Spesial",
    tag: "Frozen Food",
    prepNote: "Goreng atau kukus",
    description:
      "Tahu isi adonan bakso daging sapi gurih, lengkap dengan cabai rawit dalam wadah terpisah.",
    detailNote:
      "Cocok disimpan sebagai stok lauk pendamping atau camilan sore hangat untuk keluarga.",
    image: "/images/tahu-bakso.jpeg",
    width: 1126,
    height: 2048,
    objectPosition: "center 46%",
    featured: true
  },
  {
    id: "frozen-pastel-sambosa",
    categoryId: "frozen",
    tier: "primary",
    tone: "frost",
    name: "Pastel Sambosa",
    tag: "Berlabel PIRT",
    prepNote: "Goreng api sedang",
    description:
      "Sambosa dan pastel kemasan higienis berlabel D'pur D'jadjan dengan isian daging olahan berbumbu rempah.",
    detailNote:
      "Dikemas satuan rapi dengan merek dan informasi PIRT pada plastik pembungkus untuk penyimpanan lebih aman.",
    image: "/images/pastel-sambosa.jpg",
    width: 679,
    height: 1545,
    objectPosition: "center 48%",
    featured: true
  },
  {
    id: "frozen-sambosa",
    categoryId: "frozen",
    tier: "primary",
    tone: "frost",
    name: "Sambosa Daging Sapi",
    tag: "Isi Daging Sapi",
    prepNote: "Goreng api sedang",
    description:
      "Isian daging sapi cacah berbumbu rempah hangat, renyah di luar untuk camilan atau hidangan pembuka.",
    detailNote:
      "Paling nikmat disantap hangat bersama saus sambal atau acar segar.",
    image: "/images/sambosa.jpeg",
    width: 679,
    height: 1545,
    objectPosition: "center 45%"
  },
  {
    id: "frozen-roti-canai",
    categoryId: "frozen",
    tier: "primary",
    tone: "frost",
    name: "Roti Canai",
    tag: "Menu Sarapan",
    prepNote: "Panaskan di teflon",
    description:
      "Roti pipih berlapis dengan tekstur empuk saat dipanaskan, pas untuk sarapan atau teman minum teh.",
    detailNote:
      "Panaskan langsung di wajan datar tanpa banyak minyak hingga harum dan sedikit garing di tepinya.",
    image: "/images/roti-canai.jpeg",
    width: 650,
    height: 732,
    objectPosition: "center center"
  },
  {
    id: "frozen-kue-lumpur",
    categoryId: "frozen",
    tier: "primary",
    tone: "frost",
    name: "Kue Lumpur",
    tag: "Camilan Klasik",
    prepNote: "Cek stok harian",
    description:
      "Kue lumpur lembut berbahan kentang dengan taburan kismis untuk sajian santai keluarga di rumah.",
    detailNote:
      "Tanyakan ketersediaan batch terbaru melalui WhatsApp sebelum pengiriman.",
    image: "/images/kue-lumpur.jpeg",
    width: 1038,
    height: 2048,
    objectPosition: "center 52%"
  },

  // ---- PRIMARY: MASAKAN PRE-ORDER (8 items) ----
  {
    id: "culinary-tampahan-biryani",
    categoryId: "culinary",
    alsoIn: ["hampers"],
    tier: "primary",
    tone: "ochre",
    name: "Tampahan Nasi Biryani",
    tag: "Porsi Tampahan",
    prepNote: "Pre-order acara",
    description:
      "Nasi biryani berbumbu rempah dalam sajian tampah lengkap dengan lauk, acar, dan sambal.",
    detailNote:
      "Konfirmasi jadwal acara dan jumlah porsi melalui WhatsApp agar penyiapan tepat waktu.",
    image: "/images/tampahan-nasi-biryani.jpeg",
    width: 1600,
    height: 1420,
    objectPosition: "center center",
    featured: true
  },
  {
    id: "culinary-tampahan-kebuli",
    categoryId: "culinary",
    alsoIn: ["hampers"],
    tier: "primary",
    tone: "ochre",
    name: "Tampahan Nasi Kebuli Kambing",
    tag: "Kebuli Kambing",
    prepNote: "Pre-order acara",
    description:
      "Nasi kebuli kambing porsi besar dengan rempah khas, acar segar, dan lauk pendamping.",
    detailNote:
      "Ideal untuk kumpul keluarga besar, pengajian, atau jamuan bersama.",
    image: "/images/tampahan-kebuli.jpeg",
    width: 1600,
    height: 1149,
    objectPosition: "center center"
  },
  {
    id: "culinary-tumpeng-ayam",
    categoryId: "culinary",
    alsoIn: ["hampers"],
    tier: "primary",
    tone: "ochre",
    name: "Tumpeng Ayam",
    tag: "Acara Syukuran",
    prepNote: "Pre-order acara",
    description:
      "Nasi kuning tumpeng lengkap dengan ayam bumbu, urap, mie, orek tempe, dan sambal goreng kentang.",
    detailNote:
      "Dapat disesuaikan untuk syukuran rumah, ulang tahun, atau acara kantor.",
    image: "/images/tumpeng.jpeg",
    width: 1199,
    height: 1600,
    objectPosition: "center 42%"
  },
  {
    id: "culinary-box-kebuli",
    categoryId: "culinary",
    alsoIn: ["hampers"],
    tier: "primary",
    tone: "ochre",
    name: "Nasi Box Kebuli Ayam",
    tag: "Nasi Box",
    prepNote: "Siap dibagikan",
    description:
      "Nasi kebuli berbumbu dengan ayam goreng kremes, sambal goreng kentang, dan acar dalam kotak rapi.",
    detailNote:
      "Praktis untuk rapat, pengajian, atau konsumsi kegiatan komunitas.",
    image: "/images/nasi-box-kebuli.jpeg",
    width: 1370,
    height: 1600,
    objectPosition: "center center"
  },
  {
    id: "culinary-hampers-ayam",
    categoryId: "culinary",
    alsoIn: ["hampers"],
    tier: "primary",
    tone: "ochre",
    name: "Hampers Nasi Ayam Goreng",
    tag: "Bingkisan Besek",
    prepNote: "Pre-order paket",
    description:
      "Bingkisan nasi ayam goreng dengan sambal dan hiasan segar dalam kemasan besek anyam rapi.",
    detailNote:
      "Cocok untuk kiriman keluarga, bingkisan hari spesial, atau hampers acara.",
    image: "/images/hampers-ayam-goreng.jpeg",
    width: 713,
    height: 1470,
    objectPosition: "center 48%"
  },
  {
    id: "culinary-aqiqah",
    categoryId: "culinary",
    alsoIn: ["hampers"],
    tier: "primary",
    tone: "ochre",
    name: "Paket Aqiqah Kambing Bumbu",
    tag: "Paket Aqiqah",
    prepNote: "Konsultasi porsi",
    description:
      "Olahan daging kambing berbumbu rempah yang empuk untuk kebutuhan aqiqah dan syukuran keluarga.",
    detailNote:
      "Sampaikan kebutuhan jumlah paket dan tanggal acara lewat WhatsApp.",
    image: "/images/paket-aqiqah-kambing-bumbu.jpeg",
    width: 702,
    height: 1600,
    objectPosition: "center 45%"
  },
  {
    id: "culinary-nasi-kuning",
    categoryId: "culinary",
    tier: "primary",
    tone: "ochre",
    name: "Nasi Kuning Ayam Goreng",
    tag: "Menu Tradisional",
    prepNote: "Pre-order harian",
    description:
      "Nasi kuning gurih dengan ayam goreng berbumbu klasik untuk sarapan bersama atau acara keluarga.",
    detailNote:
      "Dimasak segar sesuai jadwal pesanan masuk.",
    image: "/images/nasi-kuning-ayam-goreng.jpeg",
    width: 1143,
    height: 1453,
    objectPosition: "center 45%"
  },
  {
    id: "culinary-bento-telur",
    categoryId: "culinary",
    tier: "primary",
    tone: "ochre",
    name: "Bento Telur Dadar",
    tag: "Bekal Praktis",
    prepNote: "Pre-order kotak",
    description:
      "Nasi bento ringkas dengan lauk telur dadar untuk bekal sekolah, kantor, atau acara anak.",
    detailNote:
      "Mendukung pemesanan per kotak maupun jumlah banyak untuk kegiatan grup.",
    image: "/images/nasi-bento.jpeg",
    width: 896,
    height: 697,
    objectPosition: "center center"
  },

  // ---- SECONDARY: BONUS KUE & PASTRY (6 items) ----
  {
    id: "cake-banana-strudel",
    categoryId: "cakes",
    tier: "secondary",
    tone: "muted",
    name: "Banana Strudel",
    tag: "Pelengkap Manis",
    prepNote: "Tambahan opsional",
    description:
      "Pastry berlapis renyah dengan isian pisang manis dan keju panggang untuk teman teh atau hantaran.",
    detailNote:
      "Dapat ditambahkan bersama pesanan frozen food atau masakan pre-order dalam satu pengiriman.",
    image: "/images/banana-strudel.jpeg",
    width: 720,
    height: 1066,
    objectPosition: "center 50%"
  },
  {
    id: "cake-chiffon",
    categoryId: "cakes",
    tier: "secondary",
    tone: "muted",
    name: "Chiffon Cake",
    tag: "Pelengkap Manis",
    prepNote: "Tambahan opsional",
    description:
      "Bolu chiffon ringan dan lembut sebagai hidangan penutup keluarga setelah makan bersama.",
    detailNote:
      "Tanyakan varian rasa yang tersedia lewat WhatsApp saat mengonfirmasi pesanan utama.",
    image: "/images/chiffon-cake.jpeg",
    width: 960,
    height: 1280,
    objectPosition: "center center"
  },
  {
    id: "cake-fruit",
    categoryId: "cakes",
    tier: "secondary",
    tone: "muted",
    name: "Fruit Cake Premium",
    tag: "Pelengkap Manis",
    prepNote: "Tambahan opsional",
    description:
      "Bolu buah panggang dengan campuran buah kering dan irisan almond untuk tambahan bingkisan.",
    detailNote:
      "Dipanggang sesuai pesanan untuk melengkapi paket hantaran atau meja tamu.",
    image: "/images/kue-bolu.jpeg",
    width: 1600,
    height: 1187,
    objectPosition: "center center"
  },
  {
    id: "cake-black-forest",
    categoryId: "cakes",
    tier: "secondary",
    tone: "muted",
    name: "Black Forest Cake",
    tag: "Pelengkap Acara",
    prepNote: "Pre-order tambahan",
    description:
      "Kue cokelat berlapis krim dengan serutan cokelat gelap dan ceri untuk tambahan ulang tahun.",
    detailNote:
      "Bisa dipesan bersamaan dengan tumpeng atau nasi box acara.",
    image: "/images/black-forest.jpeg",
    width: 960,
    height: 1280,
    objectPosition: "center 45%"
  },
  {
    id: "cake-strawberry",
    categoryId: "cakes",
    tier: "secondary",
    tone: "muted",
    name: "Strawberry Cake",
    tag: "Pelengkap Acara",
    prepNote: "Pre-order tambahan",
    description:
      "Kue berlapis krim ringan dengan topping stroberi sebagai penutup manis acara keluarga.",
    detailNote:
      "Tambahkan ke Daftar Pesanan jika membutuhkan sajian penutup pelengkap.",
    image: "/images/kue-stroberi.jpeg",
    width: 720,
    height: 756,
    objectPosition: "center center"
  },
  {
    id: "cake-rainbow",
    categoryId: "cakes",
    tier: "secondary",
    tone: "muted",
    name: "Rainbow Cake",
    tag: "Pelengkap Acara",
    prepNote: "Pre-order tambahan",
    description:
      "Bolu lapis warna-warni lembut untuk pelengkap perayaan ulang tahun anak atau keluarga.",
    detailNote:
      "Hubungi kami melalui WhatsApp untuk konfirmasi ukuran loyang dan jadwal pengiriman.",
    image: "/images/rainbow-cake.jpeg",
    width: 777,
    height: 809,
    objectPosition: "center center"
  }
];

export const KITCHEN_PILLARS = [
  {
    icon: "snowflake",
    title: "Kemasan Rapi untuk Freezer",
    description:
      "Produk frozen food dikemas tertutup dan siap simpan agar praktis diambil kapan saja saat dibutuhkan di rumah."
  },
  {
    icon: "utensils",
    title: "Porsi Harian sampai Acara",
    description:
      "Tersedia dari camilan beku satuan, bento dan nasi box, hingga tampahan porsi besar untuk kumpul keluarga."
  },
  {
    icon: "calendar",
    title: "Dimasak Sesuai Jadwal",
    description:
      "Masakan pre-order disiapkan mengikuti tanggal acara sehingga kondisi sajian tetap terjaga saat diterima."
  },
  {
    icon: "box",
    title: "Gabung Pesanan dalam Satu Chat",
    description:
      "Frozen food, masakan pre-order, dan kue pelengkap bisa dimasukkan bersama ke satu ringkasan WhatsApp."
  }
];

export const SERVICES = [
  {
    icon: "snowflake",
    title: "Stok Frozen Food Rumah Tangga",
    description:
      "Kebab daging sapi, tahu bakso, pastel sambosa berlabel PIRT, sambosa, roti canai, dan kue lumpur siap olah."
  },
  {
    icon: "utensils",
    title: "Masakan Pre-Order & Nasi Box",
    description:
      "Bento telur dadar, nasi box kebuli ayam, dan nasi kuning ayam goreng untuk rapat, arisan, atau bekal harian."
  },
  {
    icon: "gift",
    title: "Tampahan, Tumpeng & Hampers",
    description:
      "Tampahan biryani, tampahan kebuli kambing, tumpeng ayam, hampers besek ayam goreng, dan paket aqiqah."
  },
  {
    icon: "box",
    title: "Pesanan Partai Besar",
    description:
      "Melayani pemesanan jumlah banyak untuk kebutuhan kantor, pengajian, komunitas, dan syukuran keluarga."
  },
  {
    icon: "truck",
    title: "Koordinasi Pengiriman Terjadwal",
    description:
      "Waktu kirim dan pengemasan didiskusikan langsung melalui WhatsApp menyesuaikan kebutuhan acara Anda."
  },
  {
    icon: "cake",
    title: "Bonus Kue & Pastry Pelengkap",
    description:
      "Banana strudel, chiffon, fruit cake, black forest, strawberry cake, dan rainbow cake sebagai opsi tambahan."
  }
];

export const ORDERING_STEPS = [
  {
    step: "1",
    title: "Pilih Menu Utama",
    description: "Tentukan produk Frozen Food atau Masakan Pre-Order yang Anda butuhkan."
  },
  {
    step: "2",
    title: "Tambah ke Pesanan",
    description: "Atur jumlah porsi di Daftar Pesanan, tambahkan Bonus Kue bila diperlukan."
  },
  {
    step: "3",
    title: "Tulis Jadwal & Catatan",
    description: "Isi nama pemesan, rencana tanggal kirim, serta catatan khusus di panel samping."
  },
  {
    step: "4",
    title: "Konfirmasi WhatsApp",
    description: "Kirim ringkasan otomatis untuk konfirmasi stok, harga, dan opsi pengiriman."
  }
];

export const CONTACT_ITEMS = [
  {
    icon: "phone",
    title: "WhatsApp Pemesanan",
    value: "+62 877-6423-0333",
    href: "https://wa.me/6287764230333",
    external: true
  },
  {
    icon: "instagram",
    title: "Instagram",
    value: "@dpurdjadjan",
    href: "https://instagram.com/dpurdjadjan",
    external: true
  },
  {
    icon: "mail",
    title: "Email",
    value: "order@dpurdjadjan.com",
    href: "mailto:order@dpurdjadjan.com",
    external: false
  },
  {
    icon: "clock",
    title: "Jam Operasional",
    value: "Senin - Sabtu: 08:00 - 20:00 WIB\nMinggu: 09:00 - 18:00 WIB",
    href: null,
    external: false
  }
];

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getProductsByCategory(categoryId) {
  if (categoryId === "all-primary") {
    return PRODUCTS.filter((p) => p.tier === "primary");
  }
  return PRODUCTS.filter(
    (p) => p.categoryId === categoryId || (Array.isArray(p.alsoIn) && p.alsoIn.includes(categoryId))
  );
}
