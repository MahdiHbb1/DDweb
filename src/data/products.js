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
      "Lauk dan camilan beku buatan rumah yang tinggal digoreng atau dipanggang untuk stok freezer maupun jamuan cepat."
  },
  {
    id: "culinary",
    slug: "masakan-pre-order",
    label: "Masakan Pre-Order",
    shortLabel: "Pre-Order",
    tier: "primary",
    tone: "ochre",
    description:
      "Nasi box, bento, tumpeng, tampahan kebuli, biryani, hampers, dan paket aqiqah yang dimasak mengikuti jadwal acara."
  },
  {
    id: "hampers",
    slug: "tampahan-hampers",
    label: "Tampahan & Hampers",
    shortLabel: "Tampahan",
    tier: "primary",
    tone: "ochre",
    description:
      "Sajian tampahan porsi besar dan bingkisan rapi untuk arisan, pengajian, syukuran, aqiqah, dan kegiatan kantor."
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
    occasion: "stok-harian",
    occasions: ["stok-harian", "acara-keluarga"],
    tier: "primary",
    tone: "frost",
    name: "Kebab Daging Sapi",
    tag: "Frozen Food",
    prepNote: "Panggang di teflon",
    description:
      "Gulungan tortilla isi daging sapi berbumbu yang dikemas rapat untuk freezer, tinggal dipanggang sebentar saat ingin disantap.",
    detailNote:
      "Simpan di freezer. Biarkan sebentar di suhu ruang, lalu panggang di wajan datar tanpa banyak minyak sampai permukaannya keemasan.",
    image: "/images/studio/kebab-studio.jpg",
    width: 1152,
    height: 864,
    objectPosition: "center center",
    gallery: [
      {
        src: "/images/studio/kebab-studio.jpg",
        label: "Foto Studio",
        alt: "Kebab Daging Sapi D'pur D'jadjan versi foto studio di atas papan batu gelap",
        objectPosition: "center center"
      },
      {
        src: "/images/kebab.jpeg",
        label: "Foto Asli Dapur",
        alt: "Kebab Daging Sapi D'pur D'jadjan dalam kemasan wadah asli dapur",
        objectPosition: "center center"
      }
    ],
    featured: true
  },
  {
    id: "frozen-tahu-bakso",
    categoryId: "frozen",
    occasion: "stok-harian",
    occasions: ["stok-harian", "acara-keluarga"],
    tier: "primary",
    tone: "frost",
    name: "Tahu Bakso Spesial",
    tag: "Frozen Food",
    prepNote: "Goreng atau kukus",
    description:
      "Tahu goreng berisi adonan bakso daging sapi gurih, lengkap dengan cabai rawit hijau untuk lauk harian atau teman minum teh sore.",
    detailNote:
      "Dapat disimpan di freezer lalu digoreng garing maupun dikukus hangat sesuai selera keluarga.",
    image: "/images/studio/tahu-bakso-studio.jpg",
    width: 1152,
    height: 864,
    objectPosition: "center center",
    gallery: [
      {
        src: "/images/studio/tahu-bakso-studio.jpg",
        label: "Foto Studio",
        alt: "Tahu Bakso Spesial D'pur D'jadjan versi foto studio dengan belahan isian bakso",
        objectPosition: "center center"
      },
      {
        src: "/images/tahu-bakso.jpeg",
        label: "Foto Asli Dapur",
        alt: "Tahu Bakso Spesial D'pur D'jadjan versi foto asli dapur",
        objectPosition: "center 46%"
      }
    ],
    featured: true
  },
  {
    id: "frozen-pastel-sambosa",
    categoryId: "frozen",
    occasion: "stok-harian",
    occasions: ["stok-harian", "acara-keluarga"],
    tier: "primary",
    tone: "frost",
    name: "Pastel Sambosa",
    tag: "Berlabel PIRT",
    prepNote: "Goreng api sedang",
    description:
      "Pastel sambosa berkulit renyah dengan pilinan rapi dan isian daging berbumbu. Foto asli dapur menampilkan kemasan satuan berlabel PIRT.",
    detailNote:
      "Pilih tab Foto Asli Dapur untuk melihat kemasan bermerek D'pur D'jadjan beserta informasi PIRT pada plastik pembungkusnya.",
    image: "/images/studio/pastel-sambosa-studio.jpg",
    width: 1152,
    height: 864,
    objectPosition: "center center",
    gallery: [
      {
        src: "/images/studio/pastel-sambosa-studio.jpg",
        label: "Foto Studio",
        alt: "Pastel Sambosa D'pur D'jadjan versi foto studio di piring keramik gelap",
        objectPosition: "center center"
      },
      {
        src: "/images/pastel-sambosa.jpg",
        label: "Foto Asli Dapur",
        alt: "Pastel Sambosa D'pur D'jadjan dalam kemasan satuan berlabel PIRT asli",
        objectPosition: "center 48%"
      }
    ],
    featured: true
  },
  {
    id: "frozen-sambosa",
    categoryId: "frozen",
    occasion: "stok-harian",
    occasions: ["stok-harian", "acara-keluarga"],
    tier: "primary",
    tone: "frost",
    name: "Sambosa Daging Sapi",
    tag: "Isi Daging Sapi",
    prepNote: "Goreng api sedang",
    description:
      "Sambosa segitiga isi daging sapi cacah berbumbu rempah hangat, berkulit garing untuk suguhan tamu atau stok camilan sore.",
    detailNote:
      "Goreng dengan minyak panas api sedang sampai kulit renyah keemasan, lalu sajikan hangat bersama saus sambal.",
    image: "/images/studio/sambosa-studio.jpg",
    width: 1152,
    height: 864,
    objectPosition: "center center",
    gallery: [
      {
        src: "/images/studio/sambosa-studio.jpg",
        label: "Foto Studio",
        alt: "Sambosa Daging Sapi D'pur D'jadjan versi foto studio dengan isian daging terlihat",
        objectPosition: "center center"
      },
      {
        src: "/images/sambosa.jpeg",
        label: "Foto Asli Dapur",
        alt: "Sambosa Daging Sapi D'pur D'jadjan versi foto asli dapur",
        objectPosition: "center 45%"
      }
    ]
  },
  {
    id: "frozen-roti-canai",
    categoryId: "frozen",
    occasion: "stok-harian",
    occasions: ["stok-harian"],
    tier: "primary",
    tone: "frost",
    name: "Roti Canai",
    tag: "Menu Sarapan",
    prepNote: "Panaskan di teflon",
    description:
      "Roti pipih berlapis yang tetap empuk di dalam dan sedikit garing di tepinya, pas untuk sarapan pagi atau teman teh hangat.",
    detailNote:
      "Langsung panaskan di wajan datar tanpa banyak minyak. Enak disantap polos, dengan taburan gula, maupun pendamping kari.",
    image: "/images/studio/roti-canai-studio.jpg",
    width: 1152,
    height: 864,
    objectPosition: "center center",
    gallery: [
      {
        src: "/images/studio/roti-canai-studio.jpg",
        label: "Foto Studio",
        alt: "Roti Canai D'pur D'jadjan versi foto studio dengan kuah kari pendamping",
        objectPosition: "center center"
      },
      {
        src: "/images/roti-canai.jpeg",
        label: "Foto Asli Dapur",
        alt: "Roti Canai D'pur D'jadjan versi foto asli dapur",
        objectPosition: "center center"
      }
    ]
  },
  {
    id: "frozen-kue-lumpur",
    categoryId: "frozen",
    occasion: "stok-harian",
    occasions: ["stok-harian", "acara-keluarga"],
    tier: "primary",
    tone: "frost",
    name: "Kue Lumpur",
    tag: "Camilan Klasik",
    prepNote: "Cek stok harian",
    description:
      "Kue lumpur lembut berbahan kentang dengan taburan kismis untuk sajian santai keluarga di rumah.",
    detailNote:
      "Tanyakan ketersediaan batch terbaru melalui WhatsApp sebelum menjadwalkan pengiriman.",
    image: "/images/studio/kue-lumpur-studio.jpg",
    width: 1152,
    height: 864,
    objectPosition: "center center",
    gallery: [
      {
        src: "/images/studio/kue-lumpur-studio.jpg",
        label: "Foto Studio",
        alt: "Kue Lumpur D'pur D'jadjan versi foto studio di atas piring keramik krem",
        objectPosition: "center center"
      },
      {
        src: "/images/kue-lumpur.jpeg",
        label: "Foto Asli Dapur",
        alt: "Kue Lumpur D'pur D'jadjan versi foto asli dapur",
        objectPosition: "center 52%"
      }
    ]
  },

  // ---- PRIMARY: MASAKAN PRE-ORDER (8 items) ----
  {
    id: "culinary-tampahan-biryani",
    categoryId: "culinary",
    alsoIn: ["hampers"],
    occasion: "acara-keluarga",
    occasions: ["acara-keluarga", "hantaran"],
    tier: "primary",
    tone: "ochre",
    name: "Tampahan Nasi Biryani",
    tag: "Porsi Tampahan",
    prepNote: "Pre-order acara",
    description:
      "Nasi biryani berbumbu rempah hangat dalam tampah beralas daun pisang, lengkap dengan lauk, acar segar, dan sambal.",
    detailNote:
      "Sampaikan rencana tanggal acara dan jumlah porsi melalui WhatsApp agar penyiapan sesuai jadwal.",
    image: "/images/studio/tampahan-biryani-studio.jpg",
    width: 1152,
    height: 864,
    objectPosition: "center center",
    gallery: [
      {
        src: "/images/studio/tampahan-biryani-studio.jpg",
        label: "Foto Studio",
        alt: "Tampahan Nasi Biryani D'pur D'jadjan versi foto studio di atas meja kayu",
        objectPosition: "center center"
      },
      {
        src: "/images/tampahan-nasi-biryani.jpeg",
        label: "Foto Asli Dapur",
        alt: "Tampahan Nasi Biryani D'pur D'jadjan versi foto asli dapur",
        objectPosition: "center center"
      }
    ],
    featured: true
  },
  {
    id: "culinary-tampahan-kebuli",
    categoryId: "culinary",
    alsoIn: ["hampers"],
    occasion: "acara-keluarga",
    occasions: ["acara-keluarga", "hantaran"],
    tier: "primary",
    tone: "ochre",
    name: "Tampahan Nasi Kebuli Kambing",
    tag: "Kebuli Kambing",
    prepNote: "Pre-order acara",
    description:
      "Tampahan nasi kebuli kambing porsi besar dengan taburan bawang goreng, kismis, acar, dan lauk pendamping untuk jamuan bersama.",
    detailNote:
      "Banyak dipilih untuk kumpul keluarga besar, pengajian, atau syukuran di rumah.",
    image: "/images/studio/tampahan-kebuli-studio.jpg",
    width: 1152,
    height: 864,
    objectPosition: "center center",
    gallery: [
      {
        src: "/images/studio/tampahan-kebuli-studio.jpg",
        label: "Foto Studio",
        alt: "Tampahan Nasi Kebuli Kambing D'pur D'jadjan versi foto studio",
        objectPosition: "center center"
      },
      {
        src: "/images/tampahan-kebuli.jpeg",
        label: "Foto Asli Dapur",
        alt: "Tampahan Nasi Kebuli Kambing D'pur D'jadjan versi foto asli dapur",
        objectPosition: "center center"
      }
    ]
  },
  {
    id: "culinary-tumpeng-ayam",
    categoryId: "culinary",
    alsoIn: ["hampers"],
    occasion: "hantaran",
    occasions: ["acara-keluarga", "hantaran"],
    tier: "primary",
    tone: "ochre",
    name: "Tumpeng Ayam",
    tag: "Acara Syukuran",
    prepNote: "Pre-order acara",
    description:
      "Nasi kuning tumpeng lengkap dengan ayam bumbu, urap, mie goreng, orek tempe, telur iris, dan sambal goreng kentang.",
    detailNote:
      "Cocok untuk syukuran rumah, perayaan ulang tahun, atau acara kantor yang butuh penyajian rapi.",
    image: "/images/studio/tumpeng-studio.jpg",
    width: 1152,
    height: 864,
    objectPosition: "center center",
    gallery: [
      {
        src: "/images/studio/tumpeng-studio.jpg",
        label: "Foto Studio",
        alt: "Tumpeng Ayam D'pur D'jadjan versi foto studio di atas meja kayu gelap",
        objectPosition: "center center"
      },
      {
        src: "/images/tumpeng.jpeg",
        label: "Foto Asli Dapur",
        alt: "Tumpeng Ayam D'pur D'jadjan versi foto asli dapur",
        objectPosition: "center 42%"
      }
    ]
  },
  {
    id: "culinary-box-kebuli",
    categoryId: "culinary",
    alsoIn: ["hampers"],
    occasion: "acara-keluarga",
    occasions: ["acara-keluarga", "hantaran"],
    tier: "primary",
    tone: "ochre",
    name: "Nasi Box Kebuli Ayam",
    tag: "Nasi Box",
    prepNote: "Siap dibagikan",
    description:
      "Nasi kebuli berbumbu dalam kotak rapi berisi ayam goreng kremes, sambal goreng kentang, dan acar segar siap dibagikan.",
    detailNote:
      "Praktis untuk konsumsi rapat, pengajian, atau kegiatan komunitas tanpa repot menata piring.",
    image: "/images/studio/nasi-box-kebuli-studio.jpg",
    width: 1152,
    height: 864,
    objectPosition: "center center",
    gallery: [
      {
        src: "/images/studio/nasi-box-kebuli-studio.jpg",
        label: "Foto Studio",
        alt: "Nasi Box Kebuli Ayam D'pur D'jadjan versi foto studio dalam kotak kraft rapi",
        objectPosition: "center center"
      },
      {
        src: "/images/nasi-box-kebuli.jpeg",
        label: "Foto Asli Dapur",
        alt: "Nasi Box Kebuli Ayam D'pur D'jadjan versi foto asli dapur",
        objectPosition: "center center"
      }
    ]
  },
  {
    id: "culinary-hampers-ayam",
    categoryId: "culinary",
    alsoIn: ["hampers"],
    occasion: "hantaran",
    occasions: ["hantaran", "acara-keluarga"],
    tier: "primary",
    tone: "ochre",
    name: "Hampers Nasi Ayam Goreng",
    tag: "Bingkisan Besek",
    prepNote: "Pre-order paket",
    description:
      "Bingkisan nasi ayam goreng kremes dengan sambal dan lalapan segar dalam besek anyam bertali pita rapi untuk kiriman kerabat.",
    detailNote:
      "Tampil pantas saat dikirimkan sebagai ucapan syukur, hantaran keluarga, atau bingkisan acara kantor.",
    image: "/images/studio/hampers-ayam-studio.jpg",
    width: 1152,
    height: 864,
    objectPosition: "center center",
    gallery: [
      {
        src: "/images/studio/hampers-ayam-studio.jpg",
        label: "Foto Studio",
        alt: "Hampers Nasi Ayam Goreng besek anyam dengan pita burgundy versi foto studio",
        objectPosition: "center center"
      },
      {
        src: "/images/hampers-ayam-goreng.jpeg",
        label: "Foto Asli Dapur",
        alt: "Hampers Nasi Ayam Goreng D'pur D'jadjan versi foto asli dapur",
        objectPosition: "center 48%"
      }
    ]
  },
  {
    id: "culinary-aqiqah",
    categoryId: "culinary",
    alsoIn: ["hampers"],
    occasion: "hantaran",
    occasions: ["acara-keluarga", "hantaran"],
    tier: "primary",
    tone: "ochre",
    name: "Paket Aqiqah Kambing Bumbu",
    tag: "Paket Aqiqah",
    prepNote: "Konsultasi porsi",
    description:
      "Olahan daging kambing empuk berkuah bumbu rempah kental untuk kebutuhan aqiqah dan syukuran keluarga.",
    detailNote:
      "Diskusikan kebutuhan jumlah paket, jenis kemasan, dan tanggal acara langsung lewat WhatsApp.",
    image: "/images/studio/aqiqah-studio.jpg",
    width: 1152,
    height: 864,
    objectPosition: "center center",
    gallery: [
      {
        src: "/images/studio/aqiqah-studio.jpg",
        label: "Foto Studio",
        alt: "Paket Aqiqah Kambing Bumbu D'pur D'jadjan versi foto studio dalam mangkuk tanah liat",
        objectPosition: "center center"
      },
      {
        src: "/images/paket-aqiqah-kambing-bumbu.jpeg",
        label: "Foto Asli Dapur",
        alt: "Paket Aqiqah Kambing Bumbu D'pur D'jadjan versi foto asli dapur",
        objectPosition: "center 45%"
      }
    ]
  },
  {
    id: "culinary-nasi-kuning",
    categoryId: "culinary",
    occasion: "acara-keluarga",
    occasions: ["acara-keluarga", "stok-harian"],
    tier: "primary",
    tone: "ochre",
    name: "Nasi Kuning Ayam Goreng",
    tag: "Menu Tradisional",
    prepNote: "Pre-order harian",
    description:
      "Nasi kuning gurih dengan ayam goreng berbumbu klasik untuk sarapan bersama atau konsumsi acara keluarga.",
    detailNote:
      "Dimasak segar sesuai jadwal pesanan masuk.",
    image: "/images/studio/nasi-kuning-studio.jpg",
    width: 1152,
    height: 864,
    objectPosition: "center center",
    gallery: [
      {
        src: "/images/studio/nasi-kuning-studio.jpg",
        label: "Foto Studio",
        alt: "Nasi Kuning Ayam Goreng D'pur D'jadjan versi foto studio di atas piring batu krem",
        objectPosition: "center center"
      },
      {
        src: "/images/nasi-kuning-ayam-goreng.jpeg",
        label: "Foto Asli Dapur",
        alt: "Nasi Kuning Ayam Goreng D'pur D'jadjan versi foto asli dapur",
        objectPosition: "center 45%"
      }
    ]
  },
  {
    id: "culinary-bento-telur",
    categoryId: "culinary",
    occasion: "stok-harian",
    occasions: ["stok-harian", "acara-keluarga"],
    tier: "primary",
    tone: "ochre",
    name: "Bento Telur Dadar",
    tag: "Bekal Praktis",
    prepNote: "Pre-order kotak",
    description:
      "Nasi bento ringkas dengan lauk telur dadar untuk bekal sekolah, kantor, atau acara anak.",
    detailNote:
      "Mendukung pemesanan per kotak maupun jumlah banyak untuk kegiatan grup.",
    image: "/images/studio/nasi-bento-studio.jpg",
    width: 1152,
    height: 864,
    objectPosition: "center center",
    gallery: [
      {
        src: "/images/studio/nasi-bento-studio.jpg",
        label: "Foto Studio",
        alt: "Bento Telur Dadar D'pur D'jadjan versi foto studio dalam kotak kraft rapi",
        objectPosition: "center center"
      },
      {
        src: "/images/nasi-bento.jpeg",
        label: "Foto Asli Dapur",
        alt: "Bento Telur Dadar D'pur D'jadjan versi foto asli dapur",
        objectPosition: "center center"
      }
    ]
  },

  // ---- SECONDARY: BONUS KUE & PASTRY (6 items) ----
  {
    id: "cake-banana-strudel",
    categoryId: "cakes",
    occasion: "pelengkap",
    tier: "secondary",
    tone: "muted",
    name: "Banana Strudel",
    tag: "Pelengkap Manis",
    prepNote: "Tambahan opsional",
    description:
      "Pastry berlapis renyah dengan isian pisang manis dan keju panggang untuk teman teh atau tambahan hantaran.",
    detailNote:
      "Dapat digabung bersama pesanan frozen food atau masakan pre-order dalam satu pengiriman.",
    image: "/images/studio/banana-strudel-studio.jpg",
    width: 1152,
    height: 864,
    objectPosition: "center center",
    gallery: [
      {
        src: "/images/studio/banana-strudel-studio.jpg",
        label: "Foto Studio",
        alt: "Banana Strudel D'pur D'jadjan versi foto studio di atas papan travertine",
        objectPosition: "center center"
      },
      {
        src: "/images/banana-strudel.jpeg",
        label: "Foto Asli Dapur",
        alt: "Banana Strudel D'pur D'jadjan versi foto asli dapur",
        objectPosition: "center 50%"
      }
    ]
  },
  {
    id: "cake-chiffon",
    categoryId: "cakes",
    occasion: "pelengkap",
    tier: "secondary",
    tone: "muted",
    name: "Chiffon Cake",
    tag: "Pelengkap Manis",
    prepNote: "Tambahan opsional",
    description:
      "Bolu chiffon ringan dan lembut sebagai hidangan penutup keluarga setelah makan bersama.",
    detailNote:
      "Tanyakan varian rasa yang tersedia lewat WhatsApp saat mengonfirmasi pesanan utama.",
    image: "/images/studio/chiffon-cake-studio.jpg",
    width: 1152,
    height: 864,
    objectPosition: "center center",
    gallery: [
      {
        src: "/images/studio/chiffon-cake-studio.jpg",
        label: "Foto Studio",
        alt: "Chiffon Cake D'pur D'jadjan versi foto studio di atas cake stand keramik putih",
        objectPosition: "center center"
      },
      {
        src: "/images/chiffon-cake.jpeg",
        label: "Foto Asli Dapur",
        alt: "Chiffon Cake D'pur D'jadjan versi foto asli dapur",
        objectPosition: "center center"
      }
    ]
  },
  {
    id: "cake-fruit",
    categoryId: "cakes",
    occasion: "pelengkap",
    tier: "secondary",
    tone: "muted",
    name: "Fruit Cake Premium",
    tag: "Pelengkap Manis",
    prepNote: "Tambahan opsional",
    description:
      "Bolu buah panggang dengan campuran buah kering dan irisan almond untuk tambahan bingkisan.",
    detailNote:
      "Dipanggang sesuai pesanan untuk melengkapi paket hantaran atau meja tamu.",
    image: "/images/studio/fruit-cake-studio.jpg",
    width: 1152,
    height: 864,
    objectPosition: "center center",
    gallery: [
      {
        src: "/images/studio/fruit-cake-studio.jpg",
        label: "Foto Studio",
        alt: "Fruit Cake Premium D'pur D'jadjan versi foto studio bertabur almond dan buah kering",
        objectPosition: "center center"
      },
      {
        src: "/images/kue-bolu.jpeg",
        label: "Foto Asli Dapur",
        alt: "Fruit Cake Premium D'pur D'jadjan versi foto asli dapur",
        objectPosition: "center center"
      }
    ]
  },
  {
    id: "cake-black-forest",
    categoryId: "cakes",
    occasion: "pelengkap",
    tier: "secondary",
    tone: "muted",
    name: "Black Forest Cake",
    tag: "Pelengkap Acara",
    prepNote: "Pre-order tambahan",
    description:
      "Kue cokelat berlapis krim dengan serutan cokelat gelap dan ceri sebagai pelengkap perayaan ulang tahun.",
    detailNote:
      "Bisa dipesan bersamaan dengan tumpeng atau nasi box acara.",
    image: "/images/studio/black-forest-studio.jpg",
    width: 1152,
    height: 864,
    objectPosition: "center center",
    gallery: [
      {
        src: "/images/studio/black-forest-studio.jpg",
        label: "Foto Studio",
        alt: "Black Forest Cake D'pur D'jadjan versi foto studio di atas piring batu gelap",
        objectPosition: "center center"
      },
      {
        src: "/images/black-forest.jpeg",
        label: "Foto Asli Dapur",
        alt: "Black Forest Cake D'pur D'jadjan versi foto asli dapur",
        objectPosition: "center 45%"
      }
    ]
  },
  {
    id: "cake-strawberry",
    categoryId: "cakes",
    occasion: "pelengkap",
    tier: "secondary",
    tone: "muted",
    name: "Strawberry Cake",
    tag: "Pelengkap Acara",
    prepNote: "Pre-order tambahan",
    description:
      "Kue berlapis krim ringan dengan topping stroberi sebagai penutup manis acara keluarga.",
    detailNote:
      "Tambahkan ke Daftar Pesanan jika membutuhkan sajian penutup pelengkap.",
    image: "/images/studio/strawberry-cake-studio.jpg",
    width: 1152,
    height: 864,
    objectPosition: "center center",
    gallery: [
      {
        src: "/images/studio/strawberry-cake-studio.jpg",
        label: "Foto Studio",
        alt: "Strawberry Cake D'pur D'jadjan versi foto studio di atas piring porselen putih",
        objectPosition: "center center"
      },
      {
        src: "/images/kue-stroberi.jpeg",
        label: "Foto Asli Dapur",
        alt: "Strawberry Cake D'pur D'jadjan versi foto asli dapur",
        objectPosition: "center center"
      }
    ]
  },
  {
    id: "cake-rainbow",
    categoryId: "cakes",
    occasion: "pelengkap",
    tier: "secondary",
    tone: "muted",
    name: "Rainbow Cake",
    tag: "Pelengkap Acara",
    prepNote: "Pre-order tambahan",
    description:
      "Bolu lapis warna-warni lembut untuk pelengkap ulang tahun anak atau kumpul keluarga.",
    detailNote:
      "Hubungi kami melalui WhatsApp untuk konfirmasi ukuran loyang dan jadwal pengiriman.",
    image: "/images/studio/rainbow-cake-studio.jpg",
    width: 1152,
    height: 864,
    objectPosition: "center center",
    gallery: [
      {
        src: "/images/studio/rainbow-cake-studio.jpg",
        label: "Foto Studio",
        alt: "Rainbow Cake D'pur D'jadjan versi foto studio dengan potongan enam lapis warna",
        objectPosition: "center center"
      },
      {
        src: "/images/rainbow-cake.jpeg",
        label: "Foto Asli Dapur",
        alt: "Rainbow Cake D'pur D'jadjan versi foto asli dapur",
        objectPosition: "center center"
      }
    ]
  }
];

export const CURATED_BUNDLES = [
  {
    id: "bundle-stok-mingguan",
    badge: "Stok Mingguan",
    audience: "Keluarga sibuk",
    tone: "frost",
    title: "Paket Stok Freezer Mingguan",
    description:
      "Empat pilihan frozen food favorit untuk sarapan cepat, bekal sekolah atau kantor, dan camilan sore tanpa ribet.",
    productIds: [
      "frozen-kebab",
      "frozen-tahu-bakso",
      "frozen-pastel-sambosa",
      "frozen-roti-canai"
    ]
  },
  {
    id: "bundle-arisan-pengajian",
    badge: "Acara & Jamuan",
    audience: "Koordinator acara",
    tone: "ochre",
    title: "Paket Jamuan Arisan & Pengajian",
    description:
      "Paduan tampahan nasi biryani, camilan gurih tahu bakso, dan satu pelengkap manis dalam satu pengiriman terjadwal.",
    productIds: [
      "culinary-tampahan-biryani",
      "frozen-tahu-bakso",
      "cake-banana-strudel"
    ]
  },
  {
    id: "bundle-syukuran-hantaran",
    badge: "Hantaran Rapi",
    audience: "Keluarga & kantor",
    tone: "ochre",
    title: "Paket Syukuran & Hantaran",
    description:
      "Kombinasi tumpeng ayam, hampers besek ayam goreng bertali pita, dan bolu chiffon untuk kiriman penuh perhatian.",
    productIds: [
      "culinary-tumpeng-ayam",
      "culinary-hampers-ayam",
      "cake-chiffon"
    ]
  }
];

export const KITCHEN_PILLARS = [
  {
    icon: "snowflake",
    title: "Kemasan Rapi untuk Freezer",
    description:
      "Produk frozen food dikemas tertutup dan siap simpan supaya praktis diambil kapan saja saat dibutuhkan di rumah."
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
    title: "Satu Daftar untuk Grup & Rumah",
    description:
      "Susun menu utama dan kue pelengkap dalam satu daftar, bagikan ke grup untuk disepakati, lalu kirim lewat WhatsApp."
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
    title: "Pilih Menu atau Paket",
    description: "Tentukan frozen food, masakan pre-order, atau paket siap pesan yang sesuai."
  },
  {
    step: "2",
    title: "Atur Daftar Pesanan",
    description: "Sesuaikan jumlah porsi di panel samping dan tambahkan Bonus Kue bila perlu."
  },
  {
    step: "3",
    title: "Bagikan atau Beri Catatan",
    description: "Salin usulan ke grup keluarga/kantor atau tulis jadwal kirim dan catatan khusus."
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
