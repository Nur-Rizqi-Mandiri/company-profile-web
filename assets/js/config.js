/**
 * Website Configuration
 * Centralize all static content here for easy updates.
 */

const CONFIG = {
    company: {
        name: "PT. Nur Rizqi Mandiri",
        description: "Mitra terpercaya Anda untuk layanan katering premium. Menghadirkan cita rasa nusantara dan internasional dengan kualitas terbaik.",
        short_description: "Katering Premium & Manajemen Layanan Makanan"
    },
    contact: {
        // Real contact info extracted from official PT. Nur Rizqi Mandiri company profile PDF
        phone: "+62 856 9569 7734",
        phone_display: "0856 9569 7734 / 0858 1303 3198",
        email: "nurrizqicatering@gmail.com",
        whatsapp: "6285695697734", // Number only for wa.me link
        email_target: "nurrizqicatering@gmail.com", // For form submission
        instagram: "https://www.instagram.com/nurrizqi_catering/",
        // Printable/downloadable menu catalog page
        catalog_url: "catalog.html"
    },
    // Optional analytics IDs (loaded only after user accepts cookie consent)
    analytics: {
        // Fill with Google Analytics 4 Measurement ID (e.g. "G-XXXXXXXXXX")
        ga4_id: "",
        // Fill with Meta Pixel ID (e.g. "123456789012345")
        meta_pixel_id: ""
    },
    hours: {
        text: "Sen - Jum: 09:00 - 18:00",
        saturday: "Sab: 10:00 - 16:00"
    },
    certifications: [
        // Real certificate numbers verified from COMPRO PT. NUR RIZQI MANDIRI.pdf
        { id: "halal", title: "Sertifikat Halal BPJPH", number: "ID31110000248710322", issuer: "BPJPH / MUI Indonesia", icon: "fas fa-certificate", badge: "Halal", validUntil: "Aktif & Terverifikasi", details: "114 produk terdaftar resmi berdasarkan Lampiran Ketetapan Halal MUI No. KH-131/NRM-MUI/XII/2023." },
        { id: "hygiene", title: "Laik Higiene Sanitasi (SLHS)", number: "PB-UMKU: 912040516138100000002", issuer: "OSS RI / Kemenkes RI", icon: "fas fa-shield-alt", badge: "Keamanan", validUntil: "Berlaku 3 Tahun", details: "Sertifikat Laik Higiene Sanitasi (SLHS) Jasa Boga Golongan B yang diterbitkan melalui sistem perizinan OSS RI." },
        { id: "penjamah", title: "Higiene & Penjamah Pangan", number: "Tim Dapur Tersertifikasi", issuer: "Dinas Kesehatan", icon: "fas fa-award", badge: "Profesional", validUntil: "Aktif & Terverifikasi", details: "Tenaga dapur dan penanggung jawab dilengkapi pelatihan Higiene Sanitasi Makanan dan sertifikasi Penjamah Pangan." },
        // Safe public legal entity info without exposing private NIK, bank, or address data
        { id: "legalitas", title: "Badan Hukum PT", number: "KBLI 56210", issuer: "Kemenkumham & OSS RI", icon: "fas fa-building", badge: "Legal", validUntil: "Berdiri Des 2023", details: "Berbadan hukum Perseroan Terbatas resmi (PT. Nur Rizqi Mandiri) dengan bidang usaha utama Jasa Boga untuk Event Tertentu (Event Catering) dan berstatus Non-PKP." }
    ],
    trusted_by: [
        // Local SVG/WebP logos for verified clients & institutional experience (no external hotlinks)
        { name: "Astronacci", url: "assets/img/clients/astronacci.webp" },
        { name: "Masjid Istiqlal", url: "assets/img/clients/istiqlal.webp" },
        { name: "Kementerian Perdagangan RI", url: "assets/img/clients/kemendag.svg" },
        { name: "Angkasa Pura (InJourney Airports)", url: "assets/img/clients/angkasa-pura.svg" },
        { name: "Indofood", url: "assets/img/clients/indofood.svg" },
        { name: "Astra Honda Motor", url: "assets/img/clients/ahm.svg" },
        { name: "Daihatsu", url: "assets/img/clients/daihatsu.svg" },
        { name: "Pelindo", url: "assets/img/clients/pelindo.svg" },
        { name: "TPK Koja", url: "assets/img/clients/tpk-koja.webp" },
        { name: "Metro TV", url: "assets/img/clients/metrotv.webp" }
    ],
    hero_slides: [
        // Local asset placed first so LCP hero image loads instantly without external CDN latency
        { image: "assets/img/hero/hero_carousel_1_premium_buffet.webp", alt: "Premium Buffet" },
        { image: "assets/img/hero/hero_carousel_2_chef_plating.webp", alt: "Chef Plating" },
        { image: "assets/img/hero/hero_carousel_3_corporate_lunch_box.webp", alt: "Corporate Lunch Box" },
        { image: "assets/img/stock/1546069901-ba9599a7e63c-800.webp", alt: "Hidangan Katering Segar" }
    ],
    menu_items: [
        // Added category and dietary tags for interactive menu filtering and badges
        { title: "Organic Green Bowls", desc: "Sayuran segar langsung dari kebun dengan saus vinaigrette.", category: "internasional", dietary: ["Halal", "Vegetarian", "Gluten-Free"], image: "assets/img/stock/1546069901-ba9599a7e63c-800.webp" },
        { title: "Prime Rib Platter", desc: "Daging iga panggang lambat dengan rempah pilihan.", category: "internasional", dietary: ["Halal", "Gluten-Free"], image: "assets/img/stock/1544025162-d76694265947-800.webp" },
        { title: "Artisan Desserts", desc: "Mousse dan kue-kue buatan tangan yang lezat.", category: "dessert", dietary: ["Halal", "Vegetarian"], image: "assets/img/stock/1563805042-7684c019e1cb-800.webp" },
        { title: "Nasi Bali Premium", desc: "Nasi campur Bali lengkap dengan sate lilit dan sambal matah.", category: "nusantara", dietary: ["Halal"], image: "assets/img/stock/1512058564366-18510be2db19-800.webp" },
        { title: "Salmon Steak en Croûte", desc: "Salmon segar yang dipanggang dalam kulit pastry renyah.", category: "internasional", dietary: ["Halal"], image: "assets/img/stock/1519708227418-c8fd9a32b7a2-800.webp" },
        { title: "Beef Wellington", desc: "Fillet mignon dengan duxelles jamur dalam pastry emas.", category: "internasional", dietary: ["Halal"], image: "assets/img/stock/1518133910546-b6c2fb7d79e3-800.webp" },
        { title: "Tumpeng Nusantara", desc: "Sajian tumpeng tradisional dengan lauk pauk khas Indonesia.", category: "nusantara", dietary: ["Halal"], image: "assets/img/stock/1596797038530-2c107229654b-800.webp" },
        { title: "Dim Sum Platter", desc: "Variasi dim sum artisan yang dikukus hangat.", category: "nusantara", dietary: ["Halal"], image: "assets/img/stock/1563245372-f21724e3856d-800.webp" },
        { title: "Premium Fruit Tart", desc: "Pencuci mulut buah-buahan segar dengan krim vanilla lembut.", category: "dessert", dietary: ["Halal", "Vegetarian"], image: "assets/img/stock/1519915028121-7d3463d20b13-800.webp" }
    ],
    packages: {
        wedding: [
            // Added pricePerPax and minPax for interactive budget estimator
            { name: "Silver Package", pricePerPax: 95000, minPax: 200, features: ["1 Appetizer", "1 Soup", "4 Main Course", "1 Dessert", "Air Mineral"] },
            { name: "Gold Package", badge: "Best Value", pricePerPax: 135000, minPax: 200, features: ["2 Appetizer", "1 Soup", "5 Main Course", "2 Dessert", "Food Tasting (4 Org)"] },
            { name: "Platinum Package", pricePerPax: 185000, minPax: 300, features: ["2 Appetizer", "2 Soup", "6 Main Course", "3 Dessert & Stall", "Premium Decoration"] }
        ],
        corporate: [
            // Real official pricing from PT. Nur Rizqi Mandiri menu & SPH PDFs
            { name: "Paket Harian / Nasi Box", pricePerPax: 25000, minPax: 30, features: ["Nasi Putih & Sayur", "1 Lauk Utama (Ayam/Ikan/Daging)", "1 Lauk Pendamping", "Sambal, Kerupuk & Buah", "5 Variasi Menu (Tersedia juga Rp 30K & 35K)"] },
            { name: "Prasmanan Sederhana", badge: "Popular", pricePerPax: 50000, minPax: 50, features: ["Nasi Putih & Sayur Soup", "1 Lauk Utama (Teriyaki/Kakap/Lada Hitam)", "Sambal Goreng / Mie / Kentang Mustofa", "Sambal, Kerupuk & Buah", "Termasuk 3 Macam Snack"] },
            { name: "Full-Day Executive Meeting", pricePerPax: 290000, minPax: 30, features: ["Appetizer & Asparagus Soup", "Main Course Lengkap (Western & Nusantara)", "Dessert, Sliced Fruit & Beverage", "Termasuk 2x Coffee Break & Snack", "Referensi SPH Korporat Resmi"] }
        ],
        social: [
            { name: "Kids Birthday", pricePerPax: 65000, minPax: 30, features: ["Kids Friendly Menu", "Mini Burgers/Pasta", "Chocolate Fountain", "Fruit Satay", "Cute Presentation"] },
            { name: "Family Reunion", badge: "Favorite", pricePerPax: 85000, minPax: 50, features: ["Menu Prasmanan Nusantara", "Tumpeng Mini", "Es Buah Segar", "Live Cooking (Opsional)", "Lesehan Setup Available"] },
            { name: "Private Dinner", pricePerPax: 225000, minPax: 10, features: ["Plated Service (Fine Dining)", "5 Courses Menu", "Personal Chef", "Table Decor", "Minimal 10 Pax"] }
        ]
    },
    gallery_items: [
        // Replaced flaky external hotlinks with local hero assets and WebP Unsplash URLs
        { title: "Organic Green Bowls", desc: "Sayuran segar dari kebun dengan vinaigrette khas kami.", image: "assets/img/stock/1546069901-ba9599a7e63c-800.webp" },
        { title: "Tata Letak Prasmanan Elegan", desc: "Setup yang indah untuk acara pernikahan outdoor.", image: "assets/img/hero/hero_carousel_1_premium_buffet.webp" },
        { title: "Artisan Desserts", desc: "Mousse dan kue kering buatan tangan yang memanjakan lidah.", image: "assets/img/stock/1563805042-7684c019e1cb-800.webp" },
        { title: "Suasana Acara", desc: "Kami menciptakan pengalaman bersantap yang tak terlupakan.", image: "assets/img/stock/1555244162-803834f70033-800.webp" },
        // Real wedding decoration photos extracted from official NR Wedding Package brochure
        { title: "Dekorasi Pelaminan Adat", desc: "Tata panggung ukir klasik untuk resepsi pernikahan.", image: "assets/img/company/pelaminan-adat.webp" },
        { title: "Dekorasi Pelaminan Modern", desc: "Konsep panggung modern dengan rangkaian bunga segar.", image: "assets/img/company/pelaminan-modern.webp" }
    ],
    moments_images: [
        // Replaced fragile third-party hotlinks (gstatic, imgur, storemantap, foodunpacked) with local + WebP Unsplash URLs
        { url: "assets/img/stock/1555244162-803834f70033-1000.webp", class: "big" },
        { url: "assets/img/stock/1546069901-ba9599a7e63c-800.webp", class: "tall" },
        { url: "assets/img/hero/hero_carousel_1_premium_buffet.webp", class: "" },
        { url: "assets/img/stock/1470256699805-a29e1b58598a-1000.webp", class: "wide" },
        { url: "assets/img/stock/1563805042-7684c019e1cb-800.webp", class: "" },
        { url: "assets/img/hero/hero_carousel_2_chef_plating.webp", class: "tall" },
        // Include authentic kitchen, chiller, and delivery fleet photos converted to WebP
        { url: "assets/img/company/dapur-produksi.webp", class: "" },
        { url: "assets/img/company/chiller-penyimpanan.webp", class: "" },
        { url: "assets/img/company/armada-pengiriman.webp", class: "wide" },
        // Real wedding decoration photos extracted from official NR Wedding Package brochure
        { url: "assets/img/company/pelaminan-adat.webp", class: "wide" },
        { url: "assets/img/company/pelaminan-klasik.webp", class: "" },
        { url: "assets/img/company/pelaminan-modern.webp", class: "" },
        { url: "assets/img/company/pelaminan-floral.webp", class: "wide" },
        { url: "assets/img/stock/1519741497674-611481863552-1000.webp", class: "big" },
        { url: "assets/img/hero/hero_carousel_3_corporate_lunch_box.webp", class: "wide" },
        { url: "assets/img/stock/1606787366850-de6330128bfc-800.webp", class: "" },
        { url: "assets/img/stock/1529692236671-f1f6cf9683ba-800.webp", class: "tall" },
        { url: "assets/img/stock/1511795409834-ef04bbd61622-800.webp", class: "" }
    ],

    features: [
        // Replaced raw emojis with monochrome Font Awesome icons
        { id: "fresh", icon: "fas fa-leaf", title: "Bahan Segar", desc: "Bahan premium dari supplier lokal terpercaya." },
        { id: "chef", icon: "fas fa-utensils", title: "Koki Profesional", desc: "Tim dapur berpengalaman event kecil hingga besar." },
        { id: "time", icon: "fas fa-clock", title: "Layanan Tepat Waktu", desc: "Setup rapi dan tepat waktu tanpa kompromi kualitas." },
        { id: "custom", icon: "fas fa-sliders-h", title: "Menu Kustom", desc: "Menu fleksibel sesuai tema dan kebutuhan klien." }
    ],
    services: [
        {
            // Translation key matching services.wedding.* in translations.js
            id: "wedding",
            // Monochrome Font Awesome icon replacing raw emoji
            icon: "fas fa-ring",
            title: "Pernikahan",
            desc: "Dari makan malam piring yang elegan hingga prasmanan rustic, kami membuat hari besar Anda terasa nikmat.",
            longDesc: "Layanan katering pernikahan kami dirancang untuk menciptakan kenangan yang tak terlupakan. Kami menawarkan berbagai pilihan menu mulai dari hidangan tradisional nusantara yang otentik hingga menu internasional yang modern. Tim kami akan membantu Anda merencanakan setiap detail, mulai dari penyusunan menu hingga dekorasi prasmanan yang selaras dengan tema pernikahan Anda.",
            image: "assets/img/stock/1519741497674-611481863552-800.jpg"
        },
        {
            // Translation key matching services.corporate.* in translations.js
            id: "corporate",
            // Monochrome Font Awesome icon replacing raw emoji
            icon: "fas fa-briefcase",
            title: "Korporat",
            desc: "Buat klien Anda terkesan dengan kotak makan siang yang canggih, rehat kopi, dan makan malam eksekutif.",
            longDesc: "Kami memahami pentingnya profesionalisme dalam acara korporat. Baik itu rapat dewan direksi, seminar, atau peluncuran produk, kami menyediakan layanan makanan yang efisien dan berkualitas tinggi. Kotak makan siang premium kami dikemas secara elegan, sementara layanan coffee break kami menawarkan berbagai pilihan kudapan segar dan kopi aromatik untuk menjaga energi tim Anda tetap tinggi.",
            image: "assets/img/stock/1511795409834-ef04bbd61622-800.webp"
        },
        {
            // Translation key matching services.private.* in translations.js
            id: "private",
            // Monochrome Font Awesome icon replacing raw emoji
            icon: "fas fa-glass-cheers",
            title: "Acara Pribadi",
            desc: "Ulang tahun, hari jadi, atau reuni keluarga. Kami menangani makanannya agar Anda bisa fokus menjamu tamu.",
            longDesc: "Rayakan momen spesial Anda bersama orang-orang terkasih tanpa rasa khawatir. Layanan katering acara pribadi kami mencakup berbagai jenis perayaan seperti ulang tahun, pertunangan, arisan, hingga reuni keluarga. Kami menawarkan kemudahan dengan beragam paket fleksibel yang dapat disesuaikan dengan anggaran dan preferensi rasa keluarga Anda.",
            image: "assets/img/stock/1530103043960-ef38714abb15-800.jpg"
        }
    ],
    history: [
        // Verified company milestones from PT. Nur Rizqi Mandiri company profile PDF
        {
            year: "2023",
            title: "Pendirian & Sertifikasi Halal",
            desc: "PT. Nur Rizqi Mandiri resmi beroperasi sejak Desember 2023 dan mengantongi Ketetapan Halal MUI (KH-131/NRM-MUI/XII/2023) untuk 114 produk olahan."
        },
        {
            year: "2024",
            title: "Standar Higiene & Ekspansi Menu",
            desc: "Memperkuat fasilitas dapur produksi dengan standar SLHS Jasa Boga Golongan B serta memperluas paket nasi box, prasmanan, dan acara keluarga."
        },
        {
            year: "2025",
            title: "Kemitraan Korporat & Atlet",
            desc: "Dipercaya menangani katering harian Astronacci (500 porsi/hari) dan Asrama Timnas Nanzaby Family FC (300 porsi/hari untuk sarapan, siang, dan malam)."
        },
        {
            year: "2026",
            title: "Digitalisasi Layanan",
            desc: "Terus meningkatkan kapasitas produksi 200–1.000 porsi/hari dengan armada pengiriman sendiri serta kemudahan pemesanan melalui katalog digital."
        }
    ],
    stats: [
        // Verified operational metrics from company profile PDF
        { id: "years", number: "200–1.000", label: "Kapasitas Porsi/Hari" },
        { id: "events", number: "114", label: "Menu Tersertifikasi Halal" },
        { id: "guests", number: "800+", label: "Porsi Harian Klien Tetap" },
        { id: "satisfaction", number: "100%", label: "Standar Higiene SLHS" }
    ],
    process: [
        { icon: "fas fa-comments", number: "1", title: "Konsultasi", desc: "Diskusi gratis mengenai kebutuhan, tanggal, dan anggaran acara Anda." },
        { icon: "fas fa-utensils", number: "2", title: "Food Testing", desc: "Cicipi menu pilihan Anda untuk memastikan rasa sesuai selera." },
        { icon: "fas fa-file-invoice-dollar", number: "3", title: "Penawaran", desc: "Kami kirimkan detail paket dan harga transparan tanpa biaya tersembunyi." },
        { icon: "fas fa-handshake", number: "4", title: "Deal", desc: "Konfirmasi pesanan dan biarkan kami yang mengurus sisanya." }
    ],
    testimonials: [
        { text: "\"Makanannya luar biasa dan tim sangat profesional. Semua tamu puas.\"", author: "Rina, Klien Pernikahan", image: "" },
        { text: "\"Pelayanan cepat, rasa konsisten, dan presentasi elegan.\"", author: "Andi, Acara Korporat", image: "" },
        { text: "\"Catering terbaik yang pernah kami gunakan untuk acara keluarga.\"", author: "Sari, Pesta Pribadi", image: "" }
    ],
    videos: [
        { id: 'dQw4w9WgXcQ', title: 'Video Katering 1', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg' },
        { id: 'LxR_7cbb100', title: 'Video Katering 2', thumbnail: 'https://img.youtube.com/vi/LxR_7cbb100/maxresdefault.jpg' },
        { id: '9d8wWcJLnFI', title: 'Video Katering 3', thumbnail: 'https://img.youtube.com/vi/9d8wWcJLnFI/maxresdefault.jpg' }
    ],
    faq: [
        { q: "Apakah bisa melakukan food testing sebelum memesan?", a: "Tentu saja! Kami menyediakan sesi food testing gratis untuk pemesanan pernikahan di atas 500 pax. Untuk acara lain, silakan hubungi tim kami untuk jadwal food testing reguler." },
        { q: "Berapa minimal pemesanan catering?", a: "Untuk prasmanan (buffet), minimal pemesanan adalah 50 porsi. Untuk nasi box/snack box, minimal 30 box. Kami juga melayani private dining untuk jumlah yang lebih kecil." },
        { q: "Apakah area layanan mencakup seluruh Jabodetabek?", a: "Ya, kami melayani seluruh area Jakarta, Bogor, Depok, Tangerang, dan Bekasi. Untuk lokasi di luar Jabodetabek, akan dikenakan biaya tambahan transportasi." },
        { q: "Apakah menyediakan menu untuk diet khusus?", a: "Kami sangat fleksibel. Kami bisa menyediakan menu vegetarian, vegan, bebas gluten, atau menu diet khusus lainnya sesuai permintaan Anda." }
    ]
};
