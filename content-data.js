/***
 * @Author:xxx
 * @Date:2026-02-26 13:20:11
 * @LastModifiedBy:xxx
 * @Last Modified time:2026-03-03 06:35:13
 */

// ============================================
// D'pur D'jadjan - Embedded Content Data
// No fetch needed - works with file:// protocol
// ============================================

const CONTENT_DATA = {
  'id': {
    "meta": {
      "title": "D'pur D'jadjan - Spesialis Frozen Food & Kuliner Premium",
      "description": "Frozen food berkualitas premium, masakan siap masak pre-order, dan aneka kuliner terbaik dari D'pur D'jadjan"
    },
    "nav": {
      "brand": "D'pur D'jadjan",
      "links": [
        { "text": "Beranda", "href": "#home" },
        { "text": "Tentang Kami", "href": "#about" },
        { "text": "Produk", "href": "#products" },
        { "text": "Layanan", "href": "#features" },
        { "text": "Kontak", "href": "#contact" }
      ]
    },
    "hero": {
      "headline": "Kelezatan Premium di Setiap Gigitan",
      "subheadline": "Spesialis frozen food berkualitas tinggi & masakan pre-order. Nikmati kemudahan dengan cita rasa istimewa - dari freezer langsung ke meja makan Anda.",
      "cta": {
        "primary": "Lihat Produk",
        "whatsapp": "Pesan via WhatsApp"
      }
    },
    "about": {
      "title": "Kisah Kami",
      "content": "Di <strong>D'pur D'jadjan</strong>, kami menghadirkan revolusi kuliner dengan spesialisasi frozen food premium dan masakan pre-order yang siap memanjakan selera Anda. Setiap produk dibuat dengan bahan pilihan terbaik, diproses higienis, dan dikemas sempurna untuk menjaga kesegaran serta kualitas rasa. Dari frozen food praktis hingga hidangan siap masak, kami memastikan setiap produk memberikan pengalaman kuliner terbaik untuk keluarga Indonesia.",
      "features": [
        {
          "icon": "✨",
          "title": "Bahan Premium",
          "description": "Hanya bahan pilihan terbaik untuk kualitas maksimal"
        },
        {
          "icon": "❄️",
          "title": "Proses Higienis",
          "description": "Standar keamanan pangan yang ketat & modern"
        },
        {
          "icon": "👨‍🍳",
          "title": "Resep Ahli",
          "description": "Dikembangkan oleh chef berpengalaman"
        },
        {
          "icon": "💝",
          "title": "Dibuat dengan Cinta",
          "description": "Setiap produk diproduksi dengan perhatian detail"
        }
      ]
    },
    "products": {
      "title": "Produk Unggulan Kami",
      "subtitle": "Frozen Food & Kuliner Premium",
      "categoryCards": [
        {
          "id": "frozenfood",
          "icon": "❄️",
          "title": "Frozen Food",
          "description": "Makanan beku premium siap masak",
          "link": "frozenfood.html"
        },
        {
          "id": "culinary",
          "icon": "🍽️",
          "title": "Culinary",
          "description": "Masakan pre-order & katering",
          "link": "culinary.html"
        },
        {
          "id": "bakery",
          "icon": "🍞",
          "title": "Roti & Pastry",
          "description": "Kue dan roti segar berkualitas",
          "link": "bakery.html"
        },
        {
          "id": "creative",
          "icon": "✨",
          "title": "Kreatif",
          "description": "Kreasi kuliner unik & inovatif",
          "link": "creative.html"
        }
      ],
      "categories": [
        {
          "id": "frozen",
          "name": "Frozen Food Favorit",
          "subtitle": "Makanan beku premium siap masak untuk kemudahan sehari-hari",
          "items": [
            {
              "name": "Pastel Sambosa",
              "description": "Cita rasa istimewa timur tengah dengan isian daging olahan dan rempah pilihan",
              "image": "./images/pastel-sambosa.jpg",
              "tag": "Bestseller"
            },
            {
              "name": "Tahu Bakso Spesial",
              "description": "Olahan tahu pilihan dengan isi daging bermutu, gurih di luar lezat di dalam",
              "image": "./images/tahu-bakso.jpeg",
              "tag": "Favorit Keluarga"
            },
            {
              "name": "Kue Lumpur",
              "description": "Kue lumpur lembut dengan isian kentang dan taburan kismis, kelezatan klasik yang tak lekang oleh waktu",
              "image": "./images/kue-lumpur.jpeg",
              "tag": "Best Seller"
            },
            {
              "name": "Roti Canai",
              "description": "Roti canai empuk dengan cita rasa autentik, cocok untuk sarapan atau camilan",
              "image": "./images/roti-canai.jpeg",
              "tag": "100% Lezat"
            },
            {
              "name": "Kebab Daging Sapi",
              "description": "Kebab daging sapi premium dengan bumbu khas yang menggugah selera, siap untuk digoreng atau dipanggang",
              "image": "./images/kebab.jpeg",
              "tag": "Varian Baru"
            },
            {
              "name": "Sambosa Daging Sapi",
              "description": "Sambosa dengan isian daging sapi pilihan dan rempah khas, cocok untuk camilan atau hidangan pembuka",
              "image": "./images/sambosa.jpeg",
              "tag": "Favorit Pelanggan"
            }
          ]
        },
        {
          "id": "cakes",
          "name": "Kue & Pastry",
          "subtitle": "Pelengkap istimewa untuk acara spesial Anda",
          "items": [
            {
              "name": "Fruit Cake Premium",
              "description": "Kue buah premium dengan campuran buah kering pilihan dan rempah istimewa, sempurna untuk momen spesial",
              "image": "./images/kue-bolu.jpeg",
              "tag": "Fruity & Sweet"
            },
            {
              "name": "Strawberry Cake",
              "description": "Kue stroberi segar dengan lapisan krim lembut dan buah stroberi pilihan, sempurna untuk momen spesial",
              "image": "./images/kue-stroberi.jpeg",
              "tag": "Creamy & Fruity"
            },
            {
              "name": "Banana Strudel",
              "description": "Kue strudel pisang dengan lapisan pastry renyah dan isian pisang manis, cocok untuk camilan atau hidangan penutup",
              "image": "./images/banana-strudel.jpeg",
              "tag": "Crispy & Sweet"
            },
            {
              "name": "Black Forest Cake",
              "description": "Kue black forest klasik dengan lapisan cokelat lembut, krim segar, dan taburan cokelat parut, sempurna untuk perayaan",
              "image": "./images/black-forest.jpeg",
              "tag": "Chocolate Lover"
            },
            {
              "name": "Chiffon Cake",
              "description": "Kue chiffon lembut dengan tekstur ringan dan rasa yang lezat, cocok untuk berbagai acara",
              "image": "./images/chiffon-cake.jpeg",
              "tag": "Light & Fluffy"
            },
            {
              "name": "Rainbow Cake",
              "description": "Kue pelangi dengan lapisan warna-warni yang ceria dan rasa manis yang menggoda, sempurna untuk ulang tahun dan perayaan",
              "image": "./images/rainbow-cake.jpeg",
              "tag": "Colorful & Sweet"
            }
          ]
        },
          {
          "id": "culinary",
          "name": "Masakan Pre-Order",
          "subtitle": "Masakan siap masak dan katering untuk berbagai kebutuhan",
          "items": [
            {
              "name": "Bento Telur Dadar",
              "description": "Bento praktis dengan telur dadar gurih, cocok untuk sarapan atau bekal praktis",
              "image": "./images/nasi-bento.jpeg",
              "tag": "Sarapan Praktis"
            },
            {"name": "Nasi Box Kebuli Ayam",
              "description": "Nasi box kebuli ayam dengan bumbu khas dan daging ayam empuk, siap untuk dinikmati di acara atau sebagai hidangan harian",
              "image": "./images/nasi-box-kebuli.jpeg",
              "tag": "Kebuli Lezat"
            },
            {"name": "Tumpeng Ayam",
              "description": "Tumpeng ayam dengan nasi kuning harum dan lauk pauk lengkap, cocok untuk perayaan dan acara spesial",
              "image": "./images/tumpeng.jpeg",
              "tag": "Tumpeng Spesial"
            },
            {"name": "Tampahan Nasi Kebuli Kambing",
              "description": "Tampahan nasi kebuli kambing dengan porsi besar dan cita rasa autentik, ideal untuk acara keluarga atau kumpul bersama teman",
              "image": "./images/tampahan-kebuli.jpeg",
              "tag": "Kebuli Kambing Lezat"
            },
            {"name": "Tampahan Nasi Biryani",
              "description": "Tampahan nasi biryani dengan rempah khas dan daging pilihan, siap untuk dinikmati di acara spesial atau sebagai hidangan harian",
              "image": "./images/tampahan-nasi-biryani.jpeg",
              "tag": "Biryani Spesial"
            },
            {"name": "Hampers Nasi Ayam Goreng",
              "description": "Hampers nasi ayam goreng dengan porsi besar dan lauk lengkap, cocok untuk acara keluarga atau kumpul bersama teman",
              "image": "./images/hampers-ayam-goreng.jpeg",
              "tag": "Ayam Goreng Lezat"
            },
            {"name": "Nasi Kuning Ayam Goreng",
              "description": "Nasi kuning dengan ayam goreng gurih, cocok untuk sarapan atau acara spesial",
              "image": "./images/nasi-kuning-ayam-goreng.jpeg",
              "tag": "Seafood Delight"
            },
            {"name": "Paket Aqiqah Kambing Bumbu",
              "description": "Paket aqiqah kambing dengan bumbu khas dan daging kambing empuk, siap untuk dinikmati di acara aqiqah atau sebagai hidangan spesial",
              "image": "./images/paket-aqiqah-kambing-bumbu.jpeg",
              "tag": "Aqiqah Spesial"
            }
          ]
        }
      ]
    },
    "services": {
      "title": "Mengapa Memilih D'pur D'jadjan",
      "items": [
        {
          "icon": "❄️",
          "title": "Spesialis Frozen Food",
          "description": "Lebih dari 50+ produk frozen food berkualitas premium dengan proses pembekuan modern yang menjaga nutrisi dan rasa"
        },
        {
          "icon": "🍱",
          "title": "Masakan Pre-Order",
          "description": "Pesan masakan favorit Anda sesuai kebutuhan - fresh, higienis, dan siap santap untuk acara atau konsumsi harian"
        },
        {
          "icon": "📦",
          "title": "Pemesanan Bulk",
          "description": "Harga spesial untuk pembelian partai besar, cocok untuk usaha kuliner, kantin, dan katering"
        },
        {
          "icon": "🎉",
          "title": "Paket Katering Event",
          "description": "Solusi katering lengkap untuk acara pernikahan, ulang tahun, arisan, dan gathering perusahaan"
        },
        {
          "icon": "✨",
          "title": "Custom Order",
          "description": "Bisa request menu dan takaran sesuai selera - kami siap memenuhi kebutuhan kuliner khusus Anda"
        },
        {
          "icon": "🚚",
          "title": "Pengiriman Cepat",
          "description": "Pengiriman cepat aman dan terpercaya sampai tujuan",
        },
      ]
    },
    "contact": {
      "title": "Hubungi Kami",
      "subtitle": "Siap melayani pesanan dan menjawab pertanyaan Anda",
      "info": [
        {
          "icon": "📍",
          "title": "Lokasi",
          "content": "Jakarta, Indonesia"
        },
        {
          "icon": "📱",
          "title": "WhatsApp",
          "content": "+62 877-6423-0333"
        },
        {
          "icon": "📧",
          "title": "Email",
          "content": "order@dpurdjadjan.com"
        },
        {
          "icon": "🕒",
          "title": "Jam Operasional",
          "content": "Senin - Sabtu: 08:00 - 20:00 WIB<br>Minggu: 09:00 - 18:00 WIB"
        }
      ],
      "form": {
        "name": "Nama Lengkap",
        "email": "Alamat Email",
        "phone": "Nomor WhatsApp",
        "message": "Pesan Anda",
        "submit": "Kirim Pesan",
        "whatsapp": "Chat WhatsApp Langsung"
      }
    },
    "footer": {
      "about": {
        "title": "D'pur D'jadjan",
        "description": "Spesialis frozen food premium dan masakan pre-order terpercaya. Menghadirkan kelezatan praktis dengan kualitas terjamin untuk keluarga Indonesia."
      },
      "quickLinks": {
        "title": "Tautan Cepat",
        "links": [
          { "text": "Beranda", "href": "#home" },
          { "text": "Tentang Kami", "href": "#about" },
          { "text": "Produk", "href": "#products" },
          { "text": "Layanan", "href": "#features" },
          { "text": "Kontak", "href": "#contact" }
        ]
      },
      "services": {
        "title": "Layanan Kami",
        "links": [
          { "text": "Frozen Food", "href": "#products" },
          { "text": "Masakan Pre-Order", "href": "#products" },
          { "text": "Katering Event", "href": "#features" },
          { "text": "Custom Order", "href": "#features" },
          { "text": "Pembelian Bulk", "href": "#features" }
        ]
      },
      "newsletter": {
        "title": "Newsletter",
        "description": "Dapatkan info promo, produk baru, dan tips kuliner langsung ke email Anda.",
        "placeholder": "Email Anda",
        "button": "Berlangganan"
      },
      "social": {
        "title": "Ikuti Kami"
      },
      "copyright": "© 2026 D'pur D'jadjan. Semua hak dilindungi."
    },
    "whatsapp": {
      "message": "Halo D'pur D'jadjan! Saya ingin memesan produk frozen food dan kuliner."
    }
  }
};
