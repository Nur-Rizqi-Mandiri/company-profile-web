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
        address: "Jl. Katering No. 123, Jakarta",
        phone: "+62 812 3456 7890",
        phone_display: "(021) 123-4567", // For footer/contact page display if different
        email: "info@nurrizqimandiri.com",
        whatsapp: "999999999", // Number only for link
        email_target: "info@nurrizqimandiri.com", // For form submission
        // Google Maps embed URL for Jakarta Timur service area (replace with exact office pin)
        maps_embed_url: "https://www.google.com/maps?q=Jakarta+Timur,+DKI+Jakarta&output=embed",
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
        // Replaced raw emojis with monochrome Font Awesome icons for refined corporate look
        { id: "halal", title: "Halal MUI", number: "No. 123456789", issuer: "MUI Indonesia", icon: "fas fa-certificate", badge: "Kualitas", validUntil: "Aktif & Terverifikasi", details: "Seluruh bahan baku, proses pengolahan, dan penyajian memenuhi standar kehalalan LPPOM MUI." },
        { id: "hygiene", title: "Laik Hygiene", number: "Dinkes DKI Jakarta", issuer: "Kemenkes RI", icon: "fas fa-shield-alt", badge: "Keamanan", validUntil: "Aktif & Terverifikasi", details: "Fasilitas dapur dan sanitasi lulus inspeksi berkala Dinas Kesehatan DKI Jakarta." },
        { id: "apji", title: "Anggota APJI", number: "Asosiasi Jasa Boga", issuer: "APJI Pusat", icon: "fas fa-award", badge: "Profesional", validUntil: "Aktif & Terverifikasi", details: "Anggota resmi Asosiasi Pengusaha Jasa Boga Indonesia dengan standar layanan profesional." }
    ],
    trusted_by: [
        { name: "Indofood", url: "https://upload.wikimedia.org/wikipedia/commons/2/2d/Indofood_logo-id.svg" },
        { name: "TPK Koja", url: "https://www.tpkkoja.co.id/wp-content/uploads/2023/02/TPK-KOJA.png" },
        { name: "Metro TV", url: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Metro_%28MetroTV%29_2023_logo.png" },
        { name: "Astronacci", url: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Logo_Astronacci_Intenational.png" },
    ],
    hero_slides: [
        // Local asset placed first so LCP hero image loads instantly without external CDN latency
        { image: "assets/img/hero/hero_carousel_1_premium_buffet.png", alt: "Premium Buffet" },
        { image: "assets/img/hero/hero_carousel_2_chef_plating.png", alt: "Chef Plating" },
        { image: "assets/img/hero/hero_carousel_3_corporate_lunch_box.png", alt: "Corporate Lunch Box" },
        { image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=70&fm=webp", alt: "Hidangan Katering Segar" }
    ],
    menu_items: [
        // Added category and dietary tags for interactive menu filtering and badges
        { title: "Organic Green Bowls", desc: "Sayuran segar langsung dari kebun dengan saus vinaigrette.", category: "internasional", dietary: ["Halal", "Vegetarian", "Gluten-Free"], image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=70&fm=webp" },
        { title: "Prime Rib Platter", desc: "Daging iga panggang lambat dengan rempah pilihan.", category: "internasional", dietary: ["Halal", "Gluten-Free"], image: "https://images.unsplash.com/photo-1558030006-45ef64fabfa0?auto=format&fit=crop&w=800&q=70&fm=webp" },
        { title: "Artisan Desserts", desc: "Mousse dan kue-kue buatan tangan yang lezat.", category: "dessert", dietary: ["Halal", "Vegetarian"], image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=70&fm=webp" },
        { title: "Nasi Bali Premium", desc: "Nasi campur Bali lengkap dengan sate lilit dan sambal matah.", category: "nusantara", dietary: ["Halal"], image: "https://images.unsplash.com/photo-1541518763669-279f00ed42e5?auto=format&fit=crop&w=800&q=70&fm=webp" },
        { title: "Salmon Steak en Croûte", desc: "Salmon segar yang dipanggang dalam kulit pastry renyah.", category: "internasional", dietary: ["Halal"], image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=70&fm=webp" },
        { title: "Beef Wellington", desc: "Fillet mignon dengan duxelles jamur dalam pastry emas.", category: "internasional", dietary: ["Halal"], image: "https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?auto=format&fit=crop&w=800&q=70&fm=webp" },
        { title: "Tumpeng Nusantara", desc: "Sajian tumpeng tradisional dengan lauk pauk khas Indonesia.", category: "nusantara", dietary: ["Halal"], image: "https://images.unsplash.com/photo-1581447124352-4752c1fe4154?auto=format&fit=crop&w=800&q=70&fm=webp" },
        { title: "Dim Sum Platter", desc: "Variasi dim sum artisan yang dikukus hangat.", category: "nusantara", dietary: ["Halal"], image: "https://images.unsplash.com/photo-1496116216417-63f4306c586e?auto=format&fit=crop&w=800&q=70&fm=webp" },
        { title: "Premium Fruit Tart", desc: "Pencuci mulut buah-buahan segar dengan krim vanilla lembut.", category: "dessert", dietary: ["Halal", "Vegetarian"], image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=800&q=70&fm=webp" }
    ],
    packages: {
        wedding: [
            // Added pricePerPax and minPax for interactive budget estimator
            { name: "Silver Package", pricePerPax: 95000, minPax: 200, features: ["1 Appetizer", "1 Soup", "4 Main Course", "1 Dessert", "Air Mineral"] },
            { name: "Gold Package", badge: "Best Value", pricePerPax: 135000, minPax: 200, features: ["2 Appetizer", "1 Soup", "5 Main Course", "2 Dessert", "Food Tasting (4 Org)"] },
            { name: "Platinum Package", pricePerPax: 185000, minPax: 300, features: ["2 Appetizer", "2 Soup", "6 Main Course", "3 Dessert & Stall", "Premium Decoration"] }
        ],
        corporate: [
            { name: "Coffee Break", pricePerPax: 45000, minPax: 50, features: ["2 Snack Choices", "Aromatic Coffee", "Tea Selection", "Minimal 50 Pax", "Durasi 2 Jam"] },
            { name: "Lunch Box Premium", badge: "Popular", pricePerPax: 55000, minPax: 30, features: ["Nasi Putih/Daun Jeruk", "1 Protein Utama", "1 Sayuran", "1 Lauk Pendamping", "Buah Potong & Air"] },
            { name: "Executive Buffet", pricePerPax: 120000, minPax: 50, features: ["Full Buffet Setup", "Appetizer to Dessert", "VIP Service", "Table Setup", "Free Flow Drink"] }
        ],
        social: [
            { name: "Kids Birthday", pricePerPax: 65000, minPax: 30, features: ["Kids Friendly Menu", "Mini Burgers/Pasta", "Chocolate Fountain", "Fruit Satay", "Cute Presentation"] },
            { name: "Family Reunion", badge: "Favorite", pricePerPax: 85000, minPax: 50, features: ["Menu Prasmanan Nusantara", "Tumpeng Mini", "Es Buah Segar", "Live Cooking (Opsional)", "Lesehan Setup Available"] },
            { name: "Private Dinner", pricePerPax: 225000, minPax: 10, features: ["Plated Service (Fine Dining)", "5 Courses Menu", "Personal Chef", "Table Decor", "Minimal 10 Pax"] }
        ]
    },
    gallery_items: [
        // Replaced flaky external hotlinks with local hero assets and WebP Unsplash URLs
        { title: "Organic Green Bowls", desc: "Sayuran segar dari kebun dengan vinaigrette khas kami.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=70&fm=webp" },
        { title: "Tata Letak Prasmanan Elegan", desc: "Setup yang indah untuk acara pernikahan outdoor.", image: "assets/img/hero/hero_carousel_1_premium_buffet.png" },
        { title: "Artisan Desserts", desc: "Mousse dan kue kering buatan tangan yang memanjakan lidah.", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=70&fm=webp" },
        { title: "Suasana Acara", desc: "Kami menciptakan pengalaman bersantap yang tak terlupakan.", image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=70&fm=webp" }
    ],
    moments_images: [
        // Replaced fragile third-party hotlinks (gstatic, imgur, storemantap, foodunpacked) with local + WebP Unsplash URLs
        { url: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1000&q=75&fm=webp", class: "big" },
        { url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=75&fm=webp", class: "tall" },
        { url: "assets/img/hero/hero_carousel_1_premium_buffet.png", class: "" },
        { url: "https://images.unsplash.com/photo-1470256699805-a29e1b58598a?auto=format&fit=crop&w=1000&q=75&fm=webp", class: "wide" },
        { url: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=75&fm=webp", class: "" },
        { url: "assets/img/hero/hero_carousel_2_chef_plating.png", class: "tall" },
        { url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=75&fm=webp", class: "big" },
        { url: "assets/img/hero/hero_carousel_3_corporate_lunch_box.png", class: "wide" },
        { url: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=800&q=75&fm=webp", class: "" },
        { url: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=800&q=75&fm=webp", class: "tall" },
        { url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=75&fm=webp", class: "" }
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
            image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80"
        },
        {
            // Translation key matching services.corporate.* in translations.js
            id: "corporate",
            // Monochrome Font Awesome icon replacing raw emoji
            icon: "fas fa-briefcase",
            title: "Korporat",
            desc: "Buat klien Anda terkesan dengan kotak makan siang yang canggih, rehat kopi, dan makan malam eksekutif.",
            longDesc: "Kami memahami pentingnya profesionalisme dalam acara korporat. Baik itu rapat dewan direksi, seminar, atau peluncuran produk, kami menyediakan layanan makanan yang efisien dan berkualitas tinggi. Kotak makan siang premium kami dikemas secara elegan, sementara layanan coffee break kami menawarkan berbagai pilihan kudapan segar dan kopi aromatik untuk menjaga energi tim Anda tetap tinggi.",
            image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80"
        },
        {
            // Translation key matching services.private.* in translations.js
            id: "private",
            // Monochrome Font Awesome icon replacing raw emoji
            icon: "fas fa-glass-cheers",
            title: "Acara Pribadi",
            desc: "Ulang tahun, hari jadi, atau reuni keluarga. Kami menangani makanannya agar Anda bisa fokus menjamu tamu.",
            longDesc: "Rayakan momen spesial Anda bersama orang-orang terkasih tanpa rasa khawatir. Layanan katering acara pribadi kami mencakup berbagai jenis perayaan seperti ulang tahun, pertunangan, arisan, hingga reuni keluarga. Kami menawarkan kemudahan dengan beragam paket fleksibel yang dapat disesuaikan dengan anggaran dan preferensi rasa keluarga Anda.",
            image: "https://images.unsplash.com/photo-1530103043960-ef38714abb15?auto=format&fit=crop&w=800&q=80"
        }
    ],
    history: [
        {
            year: "2010",
            title: "Awal Mula",
            desc: "Berdiri sebagai unit katering rumahan yang berdedikasi menghadirkan cita rasa masakan rumah yang otentik kepada tetangga dan kolega."
        },
        {
            year: "2014",
            title: "Ekspansi & Sertifikasi",
            desc: "Mulai melayani acara pernikahan skala besar dan berhasil memperoleh sertifikasi Halal pertama dari MUI."
        },
        {
            year: "2018",
            title: "Inovasi Dapur Modern",
            desc: "Membangun fasilitas dapur industri yang memenuhi standar kesehatan internasional untuk mendukung katering korporat."
        },
        {
            year: "2023",
            title: "Mitra Terpercaya",
            desc: "Dipercaya menjadi partner katering resmi di berbagai acara kenegaraan dan perusahaan multinasional terkemuka."
        }
    ],
    stats: [
        { id: "years", number: "14+", label: "Tahun Pengalaman" },
        { id: "events", number: "1.200+", label: "Event Terselenggara" },
        { id: "guests", number: "150K+", label: "Tamu Terlayani" },
        { id: "satisfaction", number: "98%", label: "Kepuasan Klien" }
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
