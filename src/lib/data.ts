import type {
  Article,
  GiftSet,
  PortfolioWork,
  Product,
  ProductCategory,
} from "@/types/merch";

export const CATEGORIES: {
  name: ProductCategory;
  tagline: string;
  itemsSummary: string;
  image: string;
}[] = [
  {
    name: "Drinkware",
    tagline: "Tumbler & Mug Custom",
    itemsSummary: "Tumbler vacuum stainless, mug keramik, mug enamel & botol kaca",
    image: "/images/merch-desk-set.jpg",
  },
  {
    name: "Stationery & Office",
    tagline: "Notebook, Pulpen & Lanyard",
    itemsSummary: "Agenda kulit PU emboss, pulpen metal grafir, desk mat & lanyard",
    image: "/images/merch-notebook.jpg",
  },
  {
    name: "Tech & Gadget",
    tagline: "Elektronik & Aksesori Kerja",
    itemsSummary: "Wireless audio, powerbank fast charging, flashdisk metal & kabel 3-in-1",
    image: "/images/merch-tech-audio.jpg",
  },
  {
    name: "Bags & Apparel",
    tagline: "Tas Seminar, Ransel & Polo",
    itemsSummary: "Tote bag kanvas DTF, ransel laptop, pouch organizer & polo bordir",
    image: "/images/merch-totebag.jpg",
  },
  {
    name: "Eco-Friendly",
    tagline: "Merchandise Ramah Lingkungan",
    itemsSummary: "Notebook kertas daur ulang, alat makan bambu & tumbler wheat straw",
    image: "/images/merch-eco-kit.jpg",
  },
  {
    name: "Gift Set & Packaging",
    tagline: "Hampers & Corporate Gift Box",
    itemsSummary: "Hardbox magnetik die-cut, onboarding kit karyawan & executive gift",
    image: "/images/merch-gift-box.jpg",
  },
];

export const CLIENT_NAMES = [
  "Bank Nusantara Mandiri",
  "Telkom Digital Hub",
  "Astra Energi Sejahtera",
  "KaryaDigital SaaS",
  "Institut Teknologi Bandung",
  "Pertamina Learning Center",
  "Garuda Corporate Group",
  "FinPlan Indonesia",
];

export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    sku: "NK-DRK-001",
    slug: "tumbler-vacuum-stainless-grafir-500ml",
    name: "Tumbler Vacuum Stainless Steel 500ml Custom Grafir",
    subtitle:
      "Tumbler insulasi ganda tahan panas & dingin hingga 12 jam dengan hasil grafir laser presisi.",
    category: "Drinkware",
    useCases: ["Onboarding Kit", "Seminar Kit", "VIP Executive", "Promosi Expo"],
    material: "Stainless Steel SUS 304 Food Grade (Powder Coating Matte)",
    dimensions: "Tinggi 22,5 cm × Diameter 6,8 cm (500 ml)",
    weight: "310 gram",
    colors: [
      { name: "Forest Pine", hex: "#162b27" },
      { name: "Matte Black", hex: "#1c1917" },
      { name: "Warm Sand", hex: "#e6e2d8" },
      { name: "Navy Slate", hex: "#1e3a5f" },
    ],
    brandingOptions: ["Grafir Laser", "UV Print Full Color", "Sablon Screen"],
    printAreaGuide: "Area grafir maksimal 4 × 13 cm (format file AI / SVG / PDF vektor)",
    moq: 50,
    productionLeadTime: "Custom Logo: 5–7 hari kerja • Polos Ready: 1–2 hari kerja",
    tieredPricing: [
      { minQty: 50, maxQty: 99, price: 89000, label: "50 – 99 pcs" },
      { minQty: 100, maxQty: 499, price: 76000, label: "100 – 499 pcs" },
      { minQty: 500, maxQty: null, price: 65000, label: "≥ 500 pcs" },
    ],
    featured: true,
    coverImage: "/images/merch-desk-set.jpg",
    galleryImages: [
      { src: "/images/merch-desk-set.jpg", caption: "Tampilan elegan di meja kerja eksekutif & onboarding kit" },
      { src: "/images/merch-laser-grafir.jpg", caption: "Presisi mesin grafir laser untuk hasil logo permanen anti-luntur" },
      { src: "/images/merch-gift-box.jpg", caption: "Opsi pengemasan satuan dengan box kraft atau hardbox magnetik" },
    ],
    description:
      "Tumbler favorit perusahaan untuk paket Welcome Onboarding Kit dan suvenir konferensi eksekutif. Menggunakan lapisan stainless steel SUS 304 anti-karat dengan finishing powder coating doff yang tahan gores dan nyaman digenggam.",
    highlights: [
      "Tahan suhu panas & dingin 8–12 jam berkat teknologi double-wall vacuum",
      "Hasil grafir laser presisi tinggi dan tidak mudah terkelupas",
      "Gratis digital mockup sebelum masuk tahap produksi massal",
      "Tersedia opsi dus satuan atau integrasi dengan foam insert gift box",
    ],
  },
  {
    id: "prod-2",
    sku: "NK-STN-002",
    slug: "notebook-kulit-pu-a5-pulpen-metal-set",
    name: "Notebook Hardcover Kulit PU A5 & Pulpen Metal Grafir",
    subtitle:
      "Paket alat tulis kantor premium berbalut kulit sintetis bertekstur dengan opsi emboss dan foil emas.",
    category: "Stationery & Office",
    useCases: ["Seminar Kit", "Onboarding Kit", "VIP Executive"],
    material: "Cover Kulit Sintetis PU Premium • Kertas Ivory 80 gsm (100 lembar)",
    dimensions: "14,8 × 21 cm (Ukuran A5) • Pulpen 14 cm",
    weight: "365 gram (1 set)",
    colors: [
      { name: "Cognac Tan", hex: "#b45309" },
      { name: "Espresso", hex: "#44403c" },
      { name: "Forest Green", hex: "#162b27" },
      { name: "Charcoal", hex: "#1c1917" },
    ],
    brandingOptions: ["Emboss / Deboss", "Foil Stamping (Emas/Perak)", "UV Print"],
    printAreaGuide: "Area emboss cover 8 × 8 cm • Grafir pulpen 0,6 × 4 cm",
    moq: 50,
    productionLeadTime: "Custom Emboss & Grafir: 6–8 hari kerja",
    tieredPricing: [
      { minQty: 50, maxQty: 99, price: 68000, label: "50 – 99 set" },
      { minQty: 100, maxQty: 499, price: 58000, label: "100 – 499 set" },
      { minQty: 500, maxQty: null, price: 49000, label: "≥ 500 set" },
    ],
    featured: true,
    coverImage: "/images/merch-notebook.jpg",
    galleryImages: [
      { src: "/images/merch-notebook.jpg", caption: "Tekstur kulit PU eksklusif dipadukan pulpen metal elegan" },
      { src: "/images/merch-laser-grafir.jpg", caption: "Finishing grafir halus pada badan pulpen metal" },
      { src: "/images/merch-eco-kit.jpg", caption: "Opsi kombinasi kemasan kraft & pita kartu ucapan" },
    ],
    description:
      "Agenda hardcover A5 yang dirancang khusus untuk seminar nasional, rapat pimpinan, maupun perlengkapan harian karyawan. Dilengkapi pita pembatas, tali pengikat elastis, serta pulpen metal bertinta gel hitam yang dapat digrafir nama atau logo instansi.",
    highlights: [
      "Tekstur kulit PU mewah cocok untuk teknik Deboss dan Foil Stamping",
      "Kertas bookpaper/ivory 80 gsm nyaman untuk menulis tanpa tembus tinta",
      "Sudah termasuk pulpen metal dengan grafir logo perusahaan",
      "Bisa dipesan dengan halaman sisipan profil perusahaan (custom insert)",
    ],
  },
  {
    id: "prod-3",
    sku: "NK-BAG-003",
    slug: "totebag-kanvas-tebal-seminar-kit-custom",
    name: "Tote Bag Kanvas Tebal 12oz Custom Sablon DTF",
    subtitle:
      "Tas seminar dan pameran berbahan kanvas katun kokoh dengan jahitan rapi dan warna cetak tajam.",
    category: "Bags & Apparel",
    useCases: ["Seminar Kit", "Promosi Expo", "Onboarding Kit"],
    material: "Kanvas Marsoto / Baby Canvas 12oz + Resleting & Furing Opsional",
    dimensions: "35 × 40 × 8 cm (Muat laptop 14 inci & map A4)",
    weight: "210 gram",
    colors: [
      { name: "Natural Broken White", hex: "#f5f5f4" },
      { name: "Olive Pine", hex: "#1e3a34" },
      { name: "Jet Black", hex: "#1c1917" },
    ],
    brandingOptions: ["Sablon DTF Full Color", "Sablon Screen Plastisol", "Bordir Komputer"],
    printAreaGuide: "Area cetak depan hingga 24 × 28 cm (PNG transparan 300 DPI / AI)",
    moq: 100,
    productionLeadTime: "Custom Sablon / Bordir: 5–7 hari kerja",
    tieredPricing: [
      { minQty: 100, maxQty: 299, price: 38000, label: "100 – 299 pcs" },
      { minQty: 300, maxQty: 999, price: 32000, label: "300 – 999 pcs" },
      { minQty: 1000, maxQty: null, price: 27500, label: "≥ 1.000 pcs" },
    ],
    featured: true,
    coverImage: "/images/merch-totebag.jpg",
    galleryImages: [
      { src: "/images/merch-totebag.jpg", caption: "Tote bag kanvas natural dengan hasil cetak tajam & presisi" },
      { src: "/images/merch-bordir-apparel.jpg", caption: "Opsi produksi bordir komputer untuk tampilan logo timbul" },
      { src: "/images/merch-eco-kit.jpg", caption: "Ideal sebagai kemasan luar Seminar Kit dan pameran expo" },
    ],
    description:
      "Pilihan paling efisien untuk seminar kampus, konferensi nasional, dan booth pameran (expo). Menggunakan kain kanvas katun 12oz yang kuat menopang buku catatan, tumbler, serta laptop hingga 14 inci dengan jahitan silang (bartack) pada tali bahu.",
    highlights: [
      "Jahitan tali bahu diperkuat metode bartack agar tahan beban hingga 6 kg",
      "Pilihan cetak full color (DTF) maupun sablon spot warna (Plastisol/Rubber)",
      "Bisa tambah resleting utama dan saku dalam untuk dokumen",
      "Bebas plastik sekali pakai, mendukung kampanye acara berkelanjutan",
    ],
  },
  {
    id: "prod-4",
    sku: "NK-TCH-004",
    slug: "wireless-headphone-bluetooth-power-gadget-custom",
    name: "Wireless Bluetooth Headphones & Tech Pouch Executive",
    subtitle:
      "Perangkat audio nirkabel premium dengan bantalan kulit empuk dan logo brand menyala atau UV Print.",
    category: "Tech & Gadget",
    useCases: ["VIP Executive", "Onboarding Kit", "Hampers"],
    material: "ABS Matte Soft-Touch + Bantalan Protein Leather & Aluminium Accent",
    dimensions: "18,5 × 16 × 7,5 cm (Dilengkapi hardcase pouch)",
    weight: "245 gram",
    colors: [
      { name: "Obsidian Black", hex: "#171717" },
      { name: "Warm Bronze", hex: "#78350f" },
      { name: "Titanium Silver", hex: "#9ca3af" },
    ],
    brandingOptions: ["UV Print Full Color", "Grafir Laser", "Pad Print"],
    printAreaGuide: "Area branding pada earcup diameter 3,5 cm & case pouch 6 × 4 cm",
    moq: 30,
    productionLeadTime: "Custom Branding: 7–10 hari kerja (Termasuk QC Audio)",
    tieredPricing: [
      { minQty: 30, maxQty: 99, price: 295000, label: "30 – 99 pcs" },
      { minQty: 100, maxQty: 299, price: 265000, label: "100 – 299 pcs" },
      { minQty: 300, maxQty: null, price: 239000, label: "≥ 300 pcs" },
    ],
    featured: false,
    coverImage: "/images/merch-tech-audio.jpg",
    galleryImages: [
      { src: "/images/merch-tech-audio.jpg", caption: "Finishing elegan dengan aksen metalik untuk hadiah eksekutif" },
      { src: "/images/merch-laser-grafir.jpg", caption: "Detail grafir logo presisi pada bagian metal earcup" },
      { src: "/images/merch-gift-box.jpg", caption: "Siap dikemas dalam box hadiah eksekutif dengan foam pelindung" },
    ],
    description:
      "Solusi hadiah teknologi berkesan untuk karyawan hybrid, pembicara kunci, serta klien VIP. Mendukung Bluetooth 5.3 dengan daya tahan baterai hingga 28 jam pemakaian dan mikrofon jernih untuk rapat daring.",
    highlights: [
      "Kualitas audio jernih dengan baterai tahan hingga 28 jam & USB-C Fast Charging",
      "Garansi fungsi & uji Quality Control per unit sebelum pengiriman",
      "Penempatan logo di earcup kanan-kiri serta hardcase pouch",
      "Sangat diminati untuk paket VIP Executive Gift & Year-End Appreciation",
    ],
  },
  {
    id: "prod-5",
    sku: "NK-ECO-005",
    slug: "eco-kraft-stationery-packaging-kit-sustainable",
    name: "Eco-Friendly Kraft Notebook, Pensil & Pouch Set",
    subtitle:
      "Rangkaian souvenir ramah lingkungan berbahan kertas kraft daur ulang dan tali rami natural.",
    category: "Eco-Friendly",
    useCases: ["Seminar Kit", "Promosi Expo", "Hampers"],
    material: "Kertas Kraft Daur Ulang 300 gsm • Kayu Natural & Tali Rami",
    dimensions: "21 × 15 × 3 cm (Paket dalam amplop/box kraft)",
    weight: "280 gram",
    colors: [
      { name: "Natural Kraft", hex: "#b08968" },
      { name: "Forest Earth", hex: "#2d4a3e" },
    ],
    brandingOptions: ["Sablon Ramah Lingkungan", "Grafir Laser", "Stempel & Hangtag Custom"],
    printAreaGuide: "Area cetak cover kraft 10 × 14 cm & kartu ucapan custom full color",
    moq: 100,
    productionLeadTime: "Custom Packaging & Cetak: 5–7 hari kerja",
    tieredPricing: [
      { minQty: 100, maxQty: 299, price: 48000, label: "100 – 299 set" },
      { minQty: 300, maxQty: 999, price: 41000, label: "300 – 999 set" },
      { minQty: 1000, maxQty: null, price: 35000, label: "≥ 1.000 set" },
    ],
    featured: false,
    coverImage: "/images/merch-eco-kit.jpg",
    galleryImages: [
      { src: "/images/merch-eco-kit.jpg", caption: "Komposisi kemasan kraft natural dengan tali rami dan hangtag custom" },
      { src: "/images/merch-totebag.jpg", caption: "Dapat dipadukan dengan tote bag kanvas natural tanpa pemutih" },
      { src: "/images/merch-gift-box.jpg", caption: "Pilihan hangtag ucapan terima kasih bertema ESG perusahaan" },
    ],
    description:
      "Dirancang untuk mendukung program ESG (Environmental, Social, and Governance), seminar universitas, dan kampanye ramah lingkungan. Seluruh komponen menggunakan material kertas daur ulang dan kayu tersertifikasi dengan kemasan bebas plastik.",
    highlights: [
      "100% kemasan bebas plastik menggunakan amplop kraft & tali goni/rami",
      "Termasuk 2 pensil kayu grafir, notebook kraft, dan kartu ucapan custom",
      "Cocok untuk event kampus, ESG summit, dan suvenir komunitas",
      "Harga sangat kompetitif untuk pemesanan skala ratusan hingga ribuan unit",
    ],
  },
  {
    id: "prod-6",
    sku: "NK-BAG-006",
    slug: "ransel-laptop-kanvas-kulit-custom-bordir",
    name: "Ransel Laptop Kanvas Waxed & Kulit (15,6 Inci) Custom",
    subtitle:
      "Tas ransel kerja berkapasitas besar dengan kompartemen laptop empuk dan emblem logo bordir/kulit.",
    category: "Bags & Apparel",
    useCases: ["Onboarding Kit", "VIP Executive"],
    material: "Waxed Canvas Water-Repellent + Strap Kulit Asli / PU & Buckle Metal",
    dimensions: "42 × 30 × 14 cm (Muat laptop hingga 15,6 inci)",
    weight: "780 gram",
    colors: [
      { name: "Camel Earth", hex: "#854d0e" },
      { name: "Deep Pine", hex: "#162b27" },
      { name: "Slate Charcoal", hex: "#292524" },
    ],
    brandingOptions: ["Patch Kulit Emboss", "Bordir Komputer", "Label Woven Custom"],
    printAreaGuide: "Emblem kulit / bordir logo 6 × 3 cm pada bagian depan flap",
    moq: 30,
    productionLeadTime: "Custom Produksi & Patch Logo: 10–14 hari kerja",
    tieredPricing: [
      { minQty: 30, maxQty: 99, price: 275000, label: "30 – 99 pcs" },
      { minQty: 100, maxQty: 299, price: 245000, label: "100 – 299 pcs" },
      { minQty: 300, maxQty: null, price: 215000, label: "≥ 300 pcs" },
    ],
    featured: false,
    coverImage: "/images/merch-backpack.jpg",
    galleryImages: [
      { src: "/images/merch-backpack.jpg", caption: "Material kanvas tahan percikan air dengan aksen gesper elegan" },
      { src: "/images/merch-bordir-apparel.jpg", caption: "Pengerjaan jahitan & bordir emblem oleh tim produksi profesional" },
      { src: "/images/merch-desk-set.jpg", caption: "Sering dipasangkan dengan tumbler & notebook dalam paket onboarding" },
    ],
    description:
      "Ransel kerja berdesain klasik-modern yang sering digunakan sebagai hadiah utama program New Hire Onboarding dan perayaan ulang tahun perusahaan. Tahan percikan air hujan ringan dan dilengkapi busa pelindung laptop serta tali bahu ergonomis.",
    highlights: [
      "Kompartemen khusus laptop 15,6 inci berlapis busa tebal anti-benturan",
      "Penempatan logo elegan via patch kulit deboss atau bordir komputer",
      "Jahitan ganda heavy-duty dengan garansi konstruksi 6 bulan",
      "Tersedia opsi custom tag nama & kemasan dustbag kain",
    ],
  },
  {
    id: "prod-7",
    sku: "NK-DRK-007",
    slug: "mug-enamel-vintage-custom-sablon-perusahaan",
    name: "Mug Enamel & Keramik 350ml Custom Branding",
    subtitle:
      "Mug harian estetik untuk pantry kantor, suvenir komunitas, dan isi hampers korporat.",
    category: "Drinkware",
    useCases: ["Promosi Expo", "Hampers", "Onboarding Kit"],
    material: "Baja Berlapis Enamel Food-Grade / Keramik Stoneware Bakar Tinggi",
    dimensions: "Tinggi 8,5 cm × Diameter 8 cm (350 ml)",
    weight: "190 gram",
    colors: [
      { name: "Cream White", hex: "#faf9f5" },
      { name: "Mustard Stripe", hex: "#eab308" },
      { name: "Forest Rim", hex: "#162b27" },
    ],
    brandingOptions: ["Sablon Decal Bakar", "Sublimasi Full Wrap", "Pad Print"],
    printAreaGuide: "Area cetak melingkar 18 × 6,5 cm (aman dicuci & tahan panas)",
    moq: 100,
    productionLeadTime: "Custom Cetak & Bakar Decal: 5–7 hari kerja",
    tieredPricing: [
      { minQty: 100, maxQty: 299, price: 34000, label: "100 – 299 pcs" },
      { minQty: 300, maxQty: 999, price: 28500, label: "300 – 999 pcs" },
      { minQty: 1000, maxQty: null, price: 24000, label: "≥ 1.000 pcs" },
    ],
    featured: false,
    coverImage: "/images/merch-mug-enamel.jpg",
    galleryImages: [
      { src: "/images/merch-mug-enamel.jpg", caption: "Mug enamel klasik dengan bibir stainless & sablon tajam" },
      { src: "/images/merch-mug-keramik.jpg", caption: "Varian mug keramik stoneware untuk meja kerja kantor" },
      { src: "/images/merch-gift-box.jpg", caption: "Tersedia kemasan box kraft jendela untuk hampers" },
    ],
    description:
      "Mug ringan dan berkarakter yang disukai tim kreatif maupun perusahaan untuk merchandise brand harian dan bingkisan musiman. Menggunakan teknik sablon decal bakar suhu tinggi agar desain logo awet meski dicuci berulang kali.",
    highlights: [
      "Sablon decal bakar permanen, aman untuk minuman panas",
      "Pilihan bodi enamel klasik maupun keramik stoneware tebal",
      "Termasuk dus individual kraft putih/cokelat siap bagi",
      "Minimum order fleksibel mulai 100 pcs dengan harga ekonomis",
    ],
  },
  {
    id: "prod-8",
    sku: "NK-PKG-008",
    slug: "hardbox-magnetik-corporate-gift-packaging-custom",
    name: "Hardbox Magnetik & Kraft Gift Packaging Die-Cut Custom",
    subtitle:
      "Kemasan eksklusif dengan foam insert potong presisi (die-cut) untuk menyatukan isi gift set.",
    category: "Gift Set & Packaging",
    useCases: ["VIP Executive", "Onboarding Kit", "Hampers"],
    material: "Yellowboard 30 Tebal + Lapisan Kertas Linen / Kraft & EVA Foam Insert",
    dimensions: "Custom menyesuaikan isi (Standar 30 × 24 × 9 cm)",
    weight: "420 gram",
    colors: [
      { name: "Deep Pine", hex: "#162b27" },
      { name: "Kraft Brown", hex: "#a16207" },
      { name: "Matte Black", hex: "#1c1917" },
    ],
    brandingOptions: ["Foil Stamping (Emas/Silver)", "UV Spot & Laminasi Doff", "Sleeve / Pita Custom"],
    printAreaGuide: "Desain tutup box atas & dalam + ukuran foam die-cut mengikuti produk",
    moq: 50,
    productionLeadTime: "Custom Die-Cut & Cetak Box: 7–10 hari kerja",
    tieredPricing: [
      { minQty: 50, maxQty: 99, price: 65000, label: "50 – 99 box" },
      { minQty: 100, maxQty: 499, price: 52000, label: "100 – 499 box" },
      { minQty: 500, maxQty: null, price: 42000, label: "≥ 500 box" },
    ],
    featured: false,
    coverImage: "/images/merch-gift-box.jpg",
    galleryImages: [
      { src: "/images/merch-gift-box.jpg", caption: "Kemasan kado korporat rapi lengkap dengan kartu ucapan & tag" },
      { src: "/images/merch-eco-kit.jpg", caption: "Opsi bahan kraft ramah lingkungan dengan tali rami atau pita" },
      { src: "/images/merch-desk-set.jpg", caption: "Busa EVA insert dipotong presisi mengikuti bentuk tumbler & gadget" },
    ],
    description:
      "Tingkatkan pengalaman unboxing penerima hadiah perusahaan dengan kemasan rigid box magnetik maupun corrugated kraft box yang dibuat khusus. Dilengkapi potongan busa EVA (foam insert) presisi agar tumbler, notebook, dan gadget tersusun aman saat pengiriman jarak jauh.",
    highlights: [
      "Ukuran dan lubang foam insert (EVA/spon) disesuaikan persis dengan isi paket",
      "Finishing premium laminasi doff + hotprint foil emas atau perak",
      "Sudah termasuk jasa cetak kartu ucapan (greeting card) custom",
      "Aman dikirim ke berbagai kota melalui ekspedisi kargo/reguler",
    ],
  },
];

export const GIFT_SETS: GiftSet[] = [
  {
    id: "set-1",
    sku: "NK-SET-101",
    slug: "new-employee-onboarding-kit",
    name: "New Employee Onboarding Welcome Kit",
    subtitle:
      "Paket penyambutan karyawan baru yang memperkuat kebanggaan merek sejak hari pertama bekerja.",
    useCase: "Onboarding Kit",
    packaging: "Hardbox Magnetik Custom Logo + Foam Die-Cut & Kartu Sambutan HR",
    items: [
      "1× Tumbler Vacuum Stainless 500ml (Grafir Laser)",
      "1× Notebook Hardcover Kulit PU A5 (Emboss Logo)",
      "1× Pulpen Metal Executive (Grafir Nama/Logo)",
      "1× Lanyard Tissue Sublimasi + ID Card Holder Kulit",
      "1× Kartu Ucapan Selamat Bergabung (Full Color)",
    ],
    brandingOptions: ["Grafir Laser", "Emboss / Foil", "UV Print Full Color"],
    moq: 30,
    productionLeadTime: "7–9 hari kerja (Gratis mockup & 1× sampel proofing)",
    tieredPricing: [
      { minQty: 30, maxQty: 99, price: 245000, label: "30 – 99 box" },
      { minQty: 100, maxQty: 299, price: 215000, label: "100 – 299 box" },
      { minQty: 300, maxQty: null, price: 189000, label: "≥ 300 box" },
    ],
    coverImage: "/images/merch-desk-set.jpg",
    featured: true,
  },
  {
    id: "set-2",
    sku: "NK-SET-102",
    slug: "seminar-conference-kit-pro",
    name: "Seminar & Conference Kit Pro",
    subtitle:
      "Paket perlengkapan seminar lengkap dan praktis untuk konferensi, simposium kampus, dan pelatihan.",
    useCase: "Seminar Kit",
    packaging: "Tote Bag Kanvas Tebal 12oz (Sablon DTF Full Color)",
    items: [
      "1× Tote Bag Kanvas 12oz Custom Logo Acara",
      "1× Notebook A5 + Pulpen Gel Custom",
      "1× Lanyard & Name Tag Holder Panitia/Peserta",
      "1× Stiker Vinyl Die-Cut Tema Acara",
    ],
    brandingOptions: ["Sablon DTF", "Emboss", "Sublimasi Lanyard"],
    moq: 100,
    productionLeadTime: "5–7 hari kerja (Siap kejar deadline acara)",
    tieredPricing: [
      { minQty: 100, maxQty: 299, price: 118000, label: "100 – 299 paket" },
      { minQty: 300, maxQty: 999, price: 98000, label: "300 – 999 paket" },
      { minQty: 1000, maxQty: null, price: 85000, label: "≥ 1.000 paket" },
    ],
    coverImage: "/images/merch-totebag.jpg",
    featured: true,
  },
  {
    id: "set-3",
    sku: "NK-SET-103",
    slug: "vip-executive-appreciation-box",
    name: "VIP Executive Appreciation Box",
    subtitle:
      "Bingkisan kelas eksekutif untuk klien prioritas, dewan direksi, dan pembicara kunci konferensi.",
    useCase: "VIP Executive",
    packaging: "Rigid Box Linen Hitam/Pine + Foil Emas & EVA Foam Insert",
    items: [
      "1× Wireless Bluetooth Headphones + Hardcase (Grafir Logo)",
      "1× Tumbler Vacuum Stainless Matte 500ml (Grafir)",
      "1× Agenda Kulit PU Foil Emas + Pulpen Metal",
      "1× Kartu Apresiasi Eksklusif Bertanda Tangan",
    ],
    brandingOptions: ["Foil Stamping Emas", "Grafir Laser", "UV Print"],
    moq: 25,
    productionLeadTime: "8–12 hari kerja (Termasuk QC & packaging aman)",
    tieredPricing: [
      { minQty: 25, maxQty: 99, price: 485000, label: "25 – 99 box" },
      { minQty: 100, maxQty: null, price: 435000, label: "≥ 100 box" },
    ],
    coverImage: "/images/merch-tech-audio.jpg",
    featured: false,
  },
  {
    id: "set-4",
    sku: "NK-SET-104",
    slug: "eco-friendly-sustainable-gift-box",
    name: "Eco-Friendly & Seasonal Hampers Kit",
    subtitle:
      "Paket hampers berkelanjutan bernuansa hangat untuk kampanye ESG, hari raya, dan perayaan akhir tahun.",
    useCase: "Hampers",
    packaging: "Corrugated Kraft Box + Tali Rami, Sleeve Custom & Hangtag",
    items: [
      "1× Eco Kraft Notebook + 2 Pensil Kayu Grafir",
      "1× Mug Enamel Vintage 350ml Sablon Custom",
      "1× Tote Bag Kanvas Natural Organik",
      "1× Hangtag & Kartu Ucapan Seasonal",
    ],
    brandingOptions: ["Grafir Laser", "Sablon Ramah Lingkungan", "Hangtag Custom"],
    moq: 50,
    productionLeadTime: "6–8 hari kerja",
    tieredPricing: [
      { minQty: 50, maxQty: 199, price: 145000, label: "50 – 199 box" },
      { minQty: 200, maxQty: null, price: 125000, label: "≥ 200 box" },
    ],
    coverImage: "/images/merch-gift-box.jpg",
    featured: false,
  },
  {
    id: "set-5",
    sku: "NK-SET-105",
    slug: "remote-hybrid-tech-starter-kit",
    name: "Remote & Hybrid Work Tech Starter Kit",
    subtitle:
      "Paket kerja modern untuk karyawan hybrid dan divisi IT dengan tas laptop tahan air.",
    useCase: "Onboarding Kit",
    packaging: "Ransel Kanvas Waxed + Dustbag Kain Custom Logo",
    items: [
      "1× Ransel Laptop Kanvas 15,6 Inci (Patch Kulit Emboss)",
      "1× Wireless Bluetooth Headphones + Case (Grafir)",
      "1× Tumbler Vacuum Stainless 500ml (Grafir Logo)",
      "1× Kartu Sambutan Tim IT & People Operations",
    ],
    brandingOptions: ["Patch Kulit Emboss", "Grafir Laser", "Bordir Komputer"],
    moq: 30,
    productionLeadTime: "10–12 hari kerja",
    tieredPricing: [
      { minQty: 30, maxQty: 99, price: 590000, label: "30 – 99 set" },
      { minQty: 100, maxQty: null, price: 525000, label: "≥ 100 set" },
    ],
    coverImage: "/images/merch-backpack.jpg",
    featured: false,
  },
  {
    id: "set-6",
    sku: "NK-SET-106",
    slug: "expo-trade-show-promo-bundle",
    name: "Expo & Trade Show Promo Bundle",
    subtitle:
      "Paket merchandise promosi bernilai guna tinggi untuk booth pameran, roadshow, dan aktivasi merek.",
    useCase: "Promosi Expo",
    packaging: "Tote Bag Kanvas 12oz Sablon DTF Full Color",
    items: [
      "1× Tote Bag Kanvas 12oz (Cetak Logo Full Color)",
      "1× Mug Keramik Stoneware 350ml (Sablon Decal)",
      "1× Pulpen Metal Grafir & Brosur Sisipan Produk",
      "1× Stiker Brand Vinyl Anti-Air",
    ],
    brandingOptions: ["Sablon DTF", "Decal Bakar", "Grafir Laser"],
    moq: 100,
    productionLeadTime: "5–7 hari kerja",
    tieredPricing: [
      { minQty: 100, maxQty: 299, price: 89000, label: "100 – 299 paket" },
      { minQty: 300, maxQty: null, price: 74000, label: "≥ 300 paket" },
    ],
    coverImage: "/images/merch-mug-keramik.jpg",
    featured: false,
  },
  {
    id: "set-7",
    sku: "NK-SET-107",
    slug: "speaker-panelist-vip-gift-set",
    name: "Speaker & Panelist Appreciation Gift Set",
    subtitle:
      "Cenderamata elegan untuk narasumber konferensi, tamu kehormatan, dan mitra strategis.",
    useCase: "VIP Executive",
    packaging: "Hardbox Magnetik Hitam/Pine + Foam Insert Die-Cut",
    items: [
      "1× Notebook Hardcover Kulit PU A5 (Foil Emas)",
      "1× Pulpen Metal Executive (Grafir Nama Pembicara)",
      "1× Tumbler Vacuum Stainless Matte 500ml",
      "1× Kartu Terima Kasih & Pita Satin Custom",
    ],
    brandingOptions: ["Foil Stamping Emas", "Grafir Laser", "Emboss"],
    moq: 25,
    productionLeadTime: "6–8 hari kerja",
    tieredPricing: [
      { minQty: 25, maxQty: 99, price: 225000, label: "25 – 99 box" },
      { minQty: 100, maxQty: null, price: 195000, label: "≥ 100 box" },
    ],
    coverImage: "/images/merch-notebook.jpg",
    featured: false,
  },
  {
    id: "set-8",
    sku: "NK-SET-108",
    slug: "esg-campus-sustainability-kit",
    name: "ESG & Campus Sustainability Kit",
    subtitle:
      "Paket seminar dan kampanye ramah lingkungan bebas plastik dengan kemasan kraft natural.",
    useCase: "Seminar Kit",
    packaging: "Amplop Kraft Tali Rami + Hangtag Logo Perusahaan",
    items: [
      "1× Eco Kraft Notebook Daur Ulang A5",
      "2× Pensil Kayu Natural (Grafir Laser)",
      "1× Tote Bag Kanvas Natural Organik",
      "1× Hangtag Kampanye ESG Custom",
    ],
    brandingOptions: ["Grafir Laser", "Sablon Ramah Lingkungan", "Stempel Custom"],
    moq: 100,
    productionLeadTime: "5–7 hari kerja",
    tieredPricing: [
      { minQty: 100, maxQty: 499, price: 79000, label: "100 – 499 paket" },
      { minQty: 500, maxQty: null, price: 66000, label: "≥ 500 paket" },
    ],
    coverImage: "/images/merch-eco-kit.jpg",
    featured: false,
  },
  {
    id: "set-9",
    sku: "NK-SET-109",
    slug: "corporate-festive-year-end-hampers",
    name: "Corporate Festive & Year-End Hampers",
    subtitle:
      "Bingkisan apresiasi hari raya dan akhir tahun untuk klien loyal, distributor, dan karyawan.",
    useCase: "Hampers",
    packaging: "Rigid Box Linen + Sleeve Ucapan & Foam Pelindung",
    items: [
      "1× Mug Enamel Vintage 350ml (Sablon Decal Bakar)",
      "1× Tumbler Vacuum Stainless 500ml (Grafir Laser)",
      "1× Notebook Hardcover A5 Custom Logo",
      "1× Greeting Card Seasonal & Pita Premium",
    ],
    brandingOptions: ["UV Print", "Grafir Laser", "Foil Sleeve"],
    moq: 50,
    productionLeadTime: "7–9 hari kerja",
    tieredPricing: [
      { minQty: 50, maxQty: 199, price: 215000, label: "50 – 199 box" },
      { minQty: 200, maxQty: null, price: 185000, label: "≥ 200 box" },
    ],
    coverImage: "/images/merch-mug-enamel.jpg",
    featured: false,
  },
];

export const PORTFOLIOS: PortfolioWork[] = [
  {
    id: "port-1",
    title: "1.200 Set Onboarding Kit & Tumbler Grafir",
    client: "Bank Nusantara Mandiri",
    industry: "Perbankan & Keuangan",
    city: "Jakarta",
    quantity: "1.200 Paket",
    brandingMethod: "Grafir Laser & Foil Emas",
    image: "/images/merch-laser-grafir.jpg",
    summary:
      "Produksi massal tumbler stainless steel berlogo grafir laser dan hardbox magnetik foil emas untuk program Management Trainee nasional dalam 9 hari kerja.",
  },
  {
    id: "port-2",
    title: "850 Seminar Kit Konferensi Teknologi",
    client: "KaryaDigital & Mitra Kampus",
    industry: "Teknologi & Pendidikan",
    city: "Bandung",
    quantity: "850 Paket",
    brandingMethod: "Sablon DTF & Deboss",
    image: "/images/merch-totebag.jpg",
    summary:
      "Penyediaan tote bag kanvas 12oz, notebook A5 deboss, dan pulpen metal grafir dengan pengiriman tepat waktu ke venue konferensi sebelum hari-H.",
  },
  {
    id: "port-3",
    title: "450 Seragam Polo & Ransel Tim Lapangan",
    client: "Astra Energi Sejahtera",
    industry: "Energi & Manufaktur",
    city: "Surabaya",
    quantity: "450 Set",
    brandingMethod: "Bordir Komputer & Patch Kulit",
    image: "/images/merch-bordir-apparel.jpg",
    summary:
      "Pengerjaan bordir komputer berkerapatan tinggi pada polo shirt lacoste dan emblem kulit ransel kerja dengan standar QC ketat di tiap ukuran.",
  },
  {
    id: "port-4",
    title: "300 Executive Tech Box & Year-End Hampers",
    client: "Telkom Digital Hub",
    industry: "Teknologi & Telekomunikasi",
    city: "Jakarta & Yogyakarta",
    quantity: "300 Box",
    brandingMethod: "UV Print & Hardbox Die-Cut",
    image: "/images/merch-gift-box.jpg",
    summary:
      "Perakitan paket hadiah akhir tahun berisi perangkat audio nirkabel, agenda kulit, dan mug stoneware lengkap dengan distribusi ke 4 kantor cabang.",
  },
];

export const ARTICLES: Article[] = [
  {
    id: "art-pilar",
    slug: "panduan-lengkap-souvenir-custom-malang",
    title: "Panduan Lengkap Souvenir Custom Malang untuk Acara dan Bisnis",
    metaTitle: "Panduan Lengkap Souvenir Custom Malang untuk Acara dan Bisnis",
    metaDescription:
      "Temukan panduan memilih dan memesan souvenir custom Malang berkualitas. Dapatkan rekomendasi hadiah fungsional, estimasi produksi, serta tips agar awet.",
    focusKeyphrase: "souvenir custom malang",
    badgeLabel: "Artikel Pilar",
    category: "Panduan B2B",
    readTime: "7 menit baca",
    author: "Tim Redaksi Konten",
    reviewedBy: "Spesialis Produksi Merchandise dan Branding",
    lastUpdated: "2026-12-11",
    schemaTypes: ["Article", "FAQPage"],
    coverImage: "/images/katalog-souvenir-custom-malang.jpg",
    coverAlt: "Beragam pilihan produk souvenir custom Malang seperti tumbler dan totebag",
    secondaryImage: {
      src: "/images/proses-cetak-souvenir-malang.jpg",
      alt: "Proses pengerjaan grafir laser pada produk souvenir custom Malang",
    },
    excerpt:
      "Layanan souvenir custom Malang menyediakan pembuatan cendera mata personal dengan logo atau desain khusus untuk kebutuhan acara korporat, seminar kampus, maupun pernikahan.",
    highlights: [
      "Souvenir custom Malang mencakup barang fungsional seperti tumbler vakum, totebag kanvas, buku catatan kulit sintetis, dan payung lipat.",
      "Menurut laporan Kementerian Pariwisata dan Ekonomi Kreatif (Kemenparekraf) periode 2024, subsektor kriya dan percetakan menyumbang lebih dari 14 persen terhadap PDB ekonomi kreatif nasional, dengan Malang menjadi salah satu pusat permintaan merchandise acara.",
      "Survei Advertising Specialty Institute (ASI) tahun 2025 menunjukkan 85 persen penerima produk promosi mengingat nama merek atau acara pada barang fungsional yang mereka terima.",
      "Proses produksi umumnya memakan waktu 5 hingga 14 hari kerja tergantung kerumitan teknik cetak seperti sablon, cetak UV, atau grafir laser.",
      "Memilih vendor lokal di Malang Raya membantu menekan biaya pengiriman sekaligus memudahkan pengecekan sampel fisik secara langsung.",
    ],
    sections: [
      {
        heading: "Apa Itu Layanan Souvenir Custom Malang dan Manfaatnya?",
        body: "Souvenir custom Malang adalah produk cendera mata yang diproduksi atau dicetak secara khusus menggunakan identitas visual pemesan di wilayah Kota Malang, Kota Batu, dan Kabupaten Malang.",
        secondaryParagraph:
          "Tingginya aktivitas akademik, pariwisata, dan bisnis membuat permintaan merchandise berlangsung sepanjang tahun. Produk ini rutin digunakan oleh panitia seminar nasional, tim HRD perusahaan untuk orientasi karyawan baru, hingga pasangan yang merencanakan pernikahan. Manfaat utama penggunaan cendera mata personal meliputi:",
        bullets: [
          {
            label: "Meningkatkan ingatan merek atau acara",
            text: "Logo instansi, nama kampus, atau tanggal acara terus terlihat setiap kali barang digunakan.",
          },
          {
            label: "Menunjukkan profesionalisme penyelenggara",
            text: "Kemasan serasi dan desain matang mencerminkan keseriusan panitia dalam menghargai tamu dan klien.",
          },
          {
            label: "Memberikan nilai guna jangka panjang",
            text: "Barang yang dipilih sesuai fungsi harian langsung menjadi bagian dari rutinitas penerima.",
          },
          {
            label: "Mendukung efisiensi anggaran lokal",
            text: "Memesan dari bengkel kerja di Malang Raya memangkas biaya kargo serta meminimalkan risiko kerusakan pengiriman jarak jauh.",
          },
        ],
      },
      {
        heading: "Bagaimana Cara Kerja Pemesanan Souvenir Custom di Malang?",
        body: "Pemesanan souvenir custom di Malang berjalan melalui tahapan konsultasi desain, pembuatan purwarupa, produksi massal, hingga kontrol kualitas sebelum pengiriman akhir. Tahapan pemesanan umumnya meliputi:",
        ordered: [
          {
            label: "Konsultasi kebutuhan dan anggaran",
            text: "Sampaikan jenis acara, jumlah unit, tenggat waktu, serta kisaran anggaran per unit.",
          },
          {
            label: "Pemilihan produk dan teknik cetak",
            text: "Tentukan jenis barang dan metode aplikasi logo yang cocok dengan bahan, seperti sablon, cetak UV, bordir komputer, atau grafir laser.",
          },
          {
            label: "Pembuatan mockup digital dan sampel fisik",
            text: "Tinjau simulasi desain dan minta satu sampel fisik untuk pesanan jumlah besar guna memastikan ketajaman warna dan kualitas bahan.",
          },
          {
            label: "Pembayaran uang muka dan produksi massal",
            text: "Setelah desain disetujui tertulis, bayar uang muka agar pengadaan bahan dan pencetakan segera dimulai.",
          },
          {
            label: "Kontrol kualitas dan pengiriman",
            text: "Setiap unit diperiksa kebersihannya, dikemas sesuai permintaan, lalu dikirim atau diambil langsung di lokasi workshop.",
          },
        ],
      },
      {
        heading: "Apa Saja Rekomendasi Souvenir Custom Malang yang Fungsional?",
        body: "Rekomendasi souvenir custom Malang yang paling diminati meliputi tumbler vakum baja nirkarat, totebag kanvas, pouch serbaguna, buku catatan, dan payung lipat otomatis. Beberapa kategori unggulan yang sering menjadi pilihan utama:",
        bullets: [
          {
            label: "Tumbler vakum baja nirkarat",
            text: "Relevan untuk iklim Malang yang sejuk, biasanya memakai grafir laser atau cetak UV dengan estimasi produksi 7–12 hari kerja.",
          },
          {
            label: "Totebag kanvas dan blacu tebal",
            text: "Favorit mahasiswa dan peserta seminar karena area cetaknya luas; umumnya memakai sablon plastisol atau DTF dengan estimasi 5–10 hari kerja.",
          },
          {
            label: "Pouch kulit sintetis atau penyimpanan kabel",
            text: "Cocok untuk acara teknologi, pernikahan, dan pelatihan eksekutif dengan teknik emboss atau sablon (7–14 hari kerja).",
          },
          {
            label: "Buku catatan dan pulpen logam",
            text: "Paket klasik berkesan eksklusif untuk rapat kerja dan konferensi akademik.",
          },
          {
            label: "Payung lipat otomatis",
            text: "Sangat berguna menghadapi curah hujan Malang sekaligus menjadi media promosi berjalan, biasanya memakai sablon khusus parasut (10–14 hari kerja).",
          },
        ],
      },
      {
        heading: "Faktor Apa Saja yang Mempengaruhi Harga dan Kualitas Souvenir?",
        body: "Harga dan kualitas souvenir ditentukan oleh jenis material dasar, kuantitas pesanan, teknik cetak, serta kemasan akhir.",
        bullets: [
          {
            label: "Kuantitas pemesanan",
            text: "Semakin banyak jumlah unit yang dipesan, semakin rendah biaya cetak per satuan karena biaya persiapan cetakan dibagi ke lebih banyak barang.",
          },
          {
            label: "Kualitas bahan baku",
            text: "Baja nirkarat tipe 304 (food grade) berharga lebih tinggi dibanding plastik biasa, tetapi jauh lebih awet dan aman.",
          },
          {
            label: "Teknik dan luas area cetak",
            text: "Sablon manual dihitung berdasarkan jumlah warna, sedangkan cetak UV digital dihitung dari luas area cetak penuh warna.",
          },
          {
            label: "Jenis kemasan",
            text: "Kemasan plastik bening jauh lebih ekonomis dibandingkan hardbox bersekat busa.",
          },
        ],
      },
      {
        heading: "Bagaimana Cara Memilih dan Merawat Souvenir agar Tahan Lama?",
        body: "Keawetan souvenir bergantung pada kesesuaian teknik cetak dengan bahan dasar serta perawatan harian yang tepat.",
        bullets: [
          {
            label: "Sesuaikan teknik cetak dengan bahan",
            text: "Pilih grafir laser untuk logam dan kayu, bordir untuk kain tebal, emboss untuk kulit sintetis, serta cetak UV berlapis primer untuk plastik keras atau akrilik.",
          },
          {
            label: "Periksa detail fisik",
            text: "Pastikan jahitan tas rapat menggunakan benang nilon dan kepala ritsleting berbahan logam agar tidak mudah macet.",
          },
          {
            label: "Terapkan perawatan lembut",
            text: "Hindari mencuci tumbler cetak dengan sabut kawat atau air mendidih, dan sertakan kartu panduan perawatan singkat di dalam kemasan.",
          },
        ],
      },
      {
        heading: "Kesalahan Umum Apa yang Harus Dihindari Saat Memesan Souvenir?",
        bullets: [
          {
            label: "Memesan terlalu dekat dengan tanggal acara",
            text: "Pemesanan mendadak membatasi stok gudang dan memicu biaya pengerjaan kilat; idealnya pesan minimal tiga minggu sebelum acara.",
          },
          {
            label: "Mengirim file desain pecah",
            text: "Hindari file JPG atau PNG berukuran kecil; selalu siapkan file vektor (AI, EPS, CDR, atau PDF resolusi tinggi).",
          },
          {
            label: "Mengabaikan proporsi logo",
            text: "Logo yang terlalu besar pada bidang melengkung mudah terdistorsi, sehingga sebaiknya ikuti batas area cetak dari teknisi produksi.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Berapa jumlah minimal pemesanan (MOQ) untuk souvenir custom di Malang?",
        answer:
          "Sebagian besar vendor menetapkan batas minimal 30 hingga 50 unit per jenis produk. Untuk cetak digital UV atau grafir laser tanpa cetakan film, beberapa vendor melayani mulai 10 hingga 20 unit dengan penyesuaian harga.",
      },
      {
        question: "Apakah vendor souvenir di Malang melayani pengiriman ke luar kota?",
        answer:
          "Ya, pengiriman tersedia ke seluruh Jawa Timur maupun luar pulau melalui kurir instan, armada internal vendor, atau ekspedisi kargo darat dan udara.",
      },
      {
        question: "Format file desain apa yang harus disiapkan sebelum memesan?",
        answer:
          "Siapkan file vektor seperti CorelDRAW (.cdr), Adobe Illustrator (.ai), atau PDF berbasis vektor dengan huruf yang sudah dikonversi menjadi kurva (convert to curves).",
      },
      {
        question: "Bagaimana jika terdapat barang yang cacat cetak saat pesanan diterima?",
        answer:
          "Vendor profesional memberikan garansi penggantian unit atau pengembalian dana untuk cacat produksi, dengan syarat menyertakan video pembukaan paket maksimal 2 hingga 3 hari setelah barang diterima.",
      },
      {
        question: "Berapa lama waktu ideal untuk mulai memesan souvenir sebelum hari acara?",
        answer:
          "Waktu paling aman adalah 3 hingga 4 minggu sebelum acara agar tersedia ruang cukup untuk konsultasi, revisi desain, sampel fisik, produksi massal, dan pengiriman.",
      },
    ],
    conclusion:
      "Memilih layanan souvenir custom Malang yang tepat membutuhkan perencanaan matang antara fungsi produk, ketepatan teknik cetak, dan jadwal produksi. Prioritaskan barang yang berguna sehari-hari, siapkan file desain vektor sejak awal, dan pesan minimal tiga minggu sebelumnya bersama vendor lokal tepercaya agar cendera mata memperkuat citra acara maupun bisnis Anda.",
    relatedProductSlug: "totebag-kanvas-tebal-seminar-kit-custom",
  },
  {
    id: "art-cluster-1",
    slug: "cara-pesan-souvenir-custom-malang",
    title: "Panduan Lengkap Cara Pesan Souvenir Custom Malang Tanpa Kendala",
    metaTitle: "Cara Pesan Souvenir Custom Malang Anti Gagal dan Tepat Waktu",
    metaDescription:
      "Pelajari panduan langkah demi langkah pesan souvenir custom Malang agar hasil presisi, sesuai anggaran, dan selesai tepat waktu sebelum acara dimulai.",
    focusKeyphrase: "pesan souvenir custom malang",
    badgeLabel: "Cluster 1 • Panduan Pesan",
    category: "Teknik Cetak",
    readTime: "5 menit baca",
    author: "Tim Redaksi Konten",
    reviewedBy: "Spesialis Produksi Merchandise dan Branding",
    lastUpdated: "2026-12-11",
    schemaTypes: ["HowTo", "FAQPage"],
    coverImage: "/images/langkah-pesan-souvenir-malang.jpg",
    coverAlt: "Ilustrasi tahapan konsultasi desain saat pesan souvenir custom Malang",
    secondaryImage: {
      src: "/images/cek-sampel-souvenir-malang.jpg",
      alt: "Pengecekan kualitas hasil cetak pada sampel fisik souvenir custom",
    },
    excerpt:
      "Untuk pesan souvenir custom Malang tanpa kendala, tentukan jumlah unit dan anggaran terlebih dahulu, siapkan file desain vektor, lalu lakukan persetujuan sampel fisik sebelum produksi massal.",
    highlights: [
      "Persiapan spesifikasi teknis sejak awal mencegah revisi berulang yang dapat memperlama pengerjaan 3 sampai 5 hari kerja.",
      "Survei Demand Gen Report tahun 2024 menunjukkan 67 persen pembeli produk kustom memprioritaskan transparansi estimasi pengiriman dan portofolio hasil cetak asli.",
      "File desain vektor (AI, CDR, atau PDF) menjamin ketajaman logo di berbagai permukaan seperti logam, kain, dan plastik.",
      "Meminta foto atau video kontrol kualitas sebelum pelunasan meminimalkan risiko barang cacat produksi.",
    ],
    sections: [
      {
        heading: "Apa Saja Persiapan Awal Sebelum Menghubungi Vendor?",
        body: "Persiapan awal meliputi penentuan jumlah pesanan pasti, batas anggaran per unit, tanggal aman barang tiba, dan panduan warna acara. Catat empat parameter berikut sebelum meminta penawaran harga:",
        bullets: [
          {
            label: "Jumlah kebutuhan riil plus cadangan",
            text: "Hitung total peserta secara akurat lalu tambahkan cadangan 5 hingga 10 persen untuk tamu tambahan mendadak.",
          },
          {
            label: "Batas anggaran maksimal per paket",
            text: "Pastikan rentang harga sudah mencakup barang, cetak logo, dan kemasan.",
          },
          {
            label: "Batas aman barang tiba",
            text: "Jadwalkan barang sampai 3 hingga 4 hari sebelum acara agar panitia sempat melakukan pengecekan ulang.",
          },
          {
            label: "Konsep tema atau identitas merek",
            text: "Siapkan panduan warna resmi agar warna dasar produk selaras dengan desain.",
          },
        ],
      },
      {
        heading: "Bagaimana Langkah-Langkah Pesan Souvenir Custom Malang yang Tepat?",
        ordered: [
          {
            label: "Minta surat penawaran harga (quotation) tertulis",
            text: "Pastikan rincian mencantumkan spesifikasi bahan, ukuran, teknik cetak, jumlah warna, kemasan, dan estimasi waktu pengerjaan.",
          },
          {
            label: "Kirimkan aset desain resolusi tinggi",
            text: "Serahkan file vektor beserta keterangan posisi penempatan logo yang diinginkan.",
          },
          {
            label: "Evaluasi mockup digital dengan teliti",
            text: "Periksa ejaan teks, tanggal acara, ukuran proporsi logo, dan kode warna sebelum persetujuan akhir.",
          },
          {
            label: "Ajukan pembuatan sampel fisik (dummy)",
            text: "Untuk pesanan di atas 100 unit, periksa satu sampel jadi guna memastikan kualitas cetak nyata.",
          },
          {
            label: "Bayar uang muka (DP) sesuai kesepakatan",
            text: "Umumnya sebesar 50 persen untuk mengunci stok bahan baku dan jadwal antrean mesin cetak.",
          },
          {
            label: "Pantau progres dan lunasi setelah barang siap",
            text: "Minta dokumentasi foto atau video hasil produksi yang telah dikemas sebelum mentransfer sisa pelunasan dan menjadwalkan pengiriman.",
          },
        ],
      },
      {
        heading: "Bagaimana Cara Memilih Vendor Souvenir di Malang yang Kredibel?",
        bullets: [
          {
            label: "Memiliki lokasi workshop fisik",
            text: "Bersedia dikunjungi di area Malang Raya untuk melihat langsung contoh bahan dan hasil cetakan.",
          },
          {
            label: "Menampilkan portofolio foto asli",
            text: "Menampilkan hasil cetakan nyata di meja kerja, bukan sekadar gambar rekayasa digital dari internet.",
          },
          {
            label: "Memberikan konsultasi teknis yang jujur",
            text: "Terbuka menyarankan alternatif teknik cetak apabila desain dinilai terlalu rumit untuk media tertentu.",
          },
          {
            label: "Menyediakan dokumen transaksi resmi",
            text: "Mampu menerbitkan invoice, kuitansi bermeterai, atau dokumen perpajakan bagi kebutuhan instansi dan perusahaan.",
          },
        ],
      },
      {
        heading: "Kapan Waktu Terbaik untuk Mulai Memesan Souvenir?",
        body: "Antrean produksi biasanya melonjak saat musim wisuda perguruan tinggi di Malang dan akhir tahun anggaran perusahaan. Gunakan acuan jadwal berikut:",
        bullets: [
          {
            label: "Pesanan reguler (50–200 unit siap stok)",
            text: "Mulai minimal 21 hari kerja sebelum acara.",
          },
          {
            label: "Pesanan volume besar (di atas 500 unit)",
            text: "Mulai koordinasi 30 hingga 45 hari kerja sebelumnya untuk mengamankan keseragaman stok warna.",
          },
          {
            label: "Produk jahit khusus (tas atau pouch ukuran custom)",
            text: "Pesan 4 hingga 6 minggu sebelum tanggal penggunaan.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Apakah bisa memesan souvenir custom di Malang tanpa desain siap cetak?",
        answer:
          "Ya, sebagian besar vendor menyediakan bantuan tata letak dasar gratis jika Anda sudah memiliki file logo utama, sedangkan pembuatan ilustrasi baru dari nol biasanya dikenakan biaya desain terpisah.",
      },
      {
        question: "Bagaimana sistem pembayaran yang umum berlaku?",
        answer:
          "Skema standar menggunakan dua tahap, yakni uang muka 50 persen di awal sebagai tanda jadi produksi dan pelunasan 50 persen setelah barang selesai diproduksi serta siap dikirim.",
      },
      {
        question: "Apa yang terjadi jika stok barang kosong setelah pembayaran uang muka?",
        answer:
          "Vendor profesional selalu memastikan ketersediaan stok sebelum menagih uang muka. Jika terjadi kendala tak terduga, vendor wajib menawarkan produk pengganti setara atas persetujuan pemesan atau mengembalikan uang muka penuh.",
      },
    ],
    conclusion:
      "Keberhasilan saat pesan souvenir custom Malang bergantung pada kelengkapan spesifikasi di awal serta ketelitian memeriksa mockup dan sampel fisik. Hubungi vendor minimal tiga minggu sebelum acara, siapkan file vektor, dan pastikan penawaran tertulis agar kualitas barang serta jadwal pengiriman terjaga.",
    relatedProductSlug: "notebook-kulit-pu-a5-pulpen-metal-set",
  },
  {
    id: "art-cluster-2",
    slug: "rekomendasi-souvenir-custom-malang",
    title: "10 Rekomendasi Souvenir Custom Malang Paling Populer dan Tips Agar Awet",
    metaTitle: "10 Rekomendasi Souvenir Custom Malang Paling Populer dan Tips Awet",
    metaDescription:
      "Simak 10 rekomendasi souvenir custom Malang dan gift custom Malang yang fungsional, lengkap dengan tips memilih teknik cetak serta cara merawatnya agar awet.",
    focusKeyphrase: "rekomendasi souvenir custom malang",
    badgeLabel: "Cluster 2 • Rekomendasi",
    category: "Inspirasi Event",
    readTime: "6 menit baca",
    author: "Tim Redaksi Konten",
    reviewedBy: "Spesialis Produksi Merchandise dan Branding",
    lastUpdated: "2026-12-11",
    schemaTypes: ["ItemList", "FAQPage"],
    coverImage: "/images/rekomendasi-tumbler-gift-custom-malang.jpg",
    coverAlt: "Tumbler baja nirkarat dengan grafir laser sebagai rekomendasi souvenir custom Malang",
    secondaryImage: {
      src: "/images/paket-gift-custom-malang-korporat.jpg",
      alt: "Set gift custom Malang berisi buku catatan, pulpen, dan wadah kartu nama dalam kotak",
    },
    excerpt:
      "Rekomendasi souvenir custom Malang terbaik mencakup tumbler vakum grafir, totebag kanvas tebal, paket gift set korporat, pouch serbaguna, serta payung lipat otomatis yang dipadukan dengan teknik cetak permanen.",
    highlights: [
      "Laporan Promotional Products Association International (PPAI) tahun 2025 menempatkan perlengkapan minum (drinkware) dan tas fungsional di dua peringkat teratas dengan masa simpan rata-rata lebih dari 12 bulan.",
      "Studi keberlanjutan di Eropa tahun 2024 menunjukkan barang promosi fungsional memiliki masa pakai aktif hingga 3 kali lebih lama dibandingkan barang dekoratif semata.",
      "Pilihan produk terbagi menjadi souvenir massal ekonomis untuk seminar kampus dan paket gift custom Malang eksklusif untuk tamu VIP.",
      "Memilih teknik cetak permanen seperti grafir laser, bordir, atau emboss menjaga logo tetap tajam selama bertahun-tahun.",
    ],
    sections: [
      {
        heading: "Apa Saja Rekomendasi Souvenir Custom Malang untuk Acara Kampus dan Seminar?",
        body: "Acara akademik di Malang umumnya membutuhkan ratusan unit dengan anggaran terukur namun tetap bermanfaat bagi mahasiswa.",
        ordered: [
          {
            label: "Totebag kanvas atau blacu premium",
            text: "Ukuran 30x40 cm yang praktis untuk membawa buku dan laptop ringan, cocok dengan sablon plastisol atau DTF.",
          },
          {
            label: "Lanyard tisu dan tempat kartu identitas",
            text: "Bahan poliester halus dengan cetak sublimasi penuh warna yang terus dipakai untuk kartu akses atau kunci.",
          },
          {
            label: "Buku catatan (blocknote) sampul kraft",
            text: "Ukuran A5 berkesan ramah lingkungan dan langsung terpakai selama sesi seminar.",
          },
          {
            label: "Pulpen promosi mekanisme klik",
            text: "Ringkas, ekonomis, dan selalu dibutuhkan dalam paket seminar kit.",
          },
          {
            label: "Gantungan kunci akrilik potong laser",
            text: "Solusi hemat untuk acara berskala besar dengan bentuk mengikuti siluet logo atau maskot.",
          },
        ],
      },
      {
        heading: "Pilihan Gift Custom Malang Apa yang Cocok untuk Klien dan Tamu VIP?",
        body: "Pemberian untuk mitra bisnis atau pembicara utama menuntut material lebih kokoh dan kemasan berkelas seperti hardbox bersekat busa:",
        ordered: [
          {
            label: "Tumbler vakum penunjuk suhu grafir laser",
            text: "Menjaga suhu minuman hingga 12 jam dengan ukiran logo permanen yang tidak mudah terkelupas.",
          },
          {
            label: "Paket gift set tiga serangkai",
            text: "Berisi agenda kulit sintetis, pulpen logam, dan tempat kartu nama dalam satu kotak hitam bertekstur.",
          },
          {
            label: "Payung lipat otomatis rangka fiber",
            text: "Kokoh menahan angin dan sangat relevan dengan cuaca hujan di Malang.",
          },
          {
            label: "Pouch kulit sintetis serbaguna (travel pouch)",
            text: "Dompet penyimpan gawai atau perlengkapan perjalanan dengan aksen emboss minimalis tanpa tinta.",
          },
          {
            label: "Mug keramik standar SNI",
            text: "Dilengkapi kotak satuan dengan cetakan grafis penuh warna yang cerah dan tahan panas.",
          },
        ],
      },
      {
        heading: "Apa Perbedaan Souvenir Massal dan Gift Custom Eksklusif?",
        body: "Souvenir massal (100 hingga ribuan unit) ditujukan bagi peserta seminar atau tamu umum menggunakan bahan ekonomis seperti blacu, kertas kraft, plastik, atau akrilik dengan teknik sablon serta kemasan plastik bening atau kantong kertas.",
        secondaryParagraph:
          "Sebaliknya, gift custom eksklusif (10 hingga 100 paket) ditujukan untuk klien dan tamu VIP memakai baja nirkarat 304, kulit sintetis, atau keramik dengan teknik grafir laser, emboss, atau cetak UV timbul dalam kemasan hardbox bersekat busa. Sesuaikan juga pilihan dengan lokasi dan tema acara:",
        bullets: [
          {
            label: "Gathering atau wisata di Kota Batu",
            text: "Topi rimba bordir, botol minum sport, atau handuk mikrofiber.",
          },
          {
            label: "Resepsi pernikahan",
            text: "Set sendok garpu kayu jati, dompet kartu kanvas, atau lilin aromaterapi cetak nama mempelai.",
          },
          {
            label: "Konferensi atau peluncuran produk",
            text: "Tatakan gelas kayu grafir, penyangga ponsel aluminium, atau buku catatan meja.",
          },
        ],
      },
      {
        heading: "Bagaimana Tips Memilih dan Merawat Souvenir agar Awet Terpakai?",
        body: "Agar ide hadiah fungsional Anda tidak cepat rusak atau pudar, terapkan prinsip berikut sejak pemesanan hingga perawatan harian:",
        bullets: [
          {
            label: "Pilih teknik cetak permanen",
            text: "Gunakan grafir laser untuk logam dan kayu, bordir komputer untuk kain tebal, emboss untuk kulit sintetis, dan pastikan ada lapisan primer sebelum cetak UV.",
          },
          {
            label: "Utamakan material food grade dan warna netral",
            text: "Pilih baja nirkarat 304 atau plastik bebas BPA untuk wadah makan/minum, serta warna netral seperti hitam, biru dongker, atau abu-abu tua agar tidak cepat terlihat kotor.",
          },
          {
            label: "Jaga proporsi ukuran logo",
            text: "Logo yang minimalis dan elegan membuat penerima lebih nyaman menggunakan barang tersebut di tempat umum.",
          },
          {
            label: "Rawat sesuai jenis bahan",
            text: "Cuci logam cetak UV dengan spons lembut tanpa sabut kawat atau air mendidih; kucek kain kanvas secara manual tanpa pemutih lalu jemur teduh; bilas keramik dengan air hangat dan lap mikrofiber; serta seka kulit sintetis dengan kain lembap dan jauhkan dari sinar matahari langsung.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Apakah boleh memesan paket gift custom Malang dengan isi yang dikombinasikan sendiri?",
        answer:
          "Ya, hampir semua vendor melayani kombinasi 2 hingga 4 produk dari katalog lalu menyesuaikan potongan sekat busa di dalam kotak kemasannya.",
      },
      {
        question: "Jenis souvenir apa yang paling cepat diproduksi untuk acara mendadak?",
        answer:
          "Barang siap stok berpermukaan datar yang memakai cetak UV atau grafir laser—seperti tumbler polos, pulpen logam, blocknote, dan gantungan kunci akrilik—umumnya selesai dalam 3 hingga 5 hari kerja untuk jumlah di bawah 10 unit.",
      },
      {
        question: "Apakah hasil cetak UV pada botol minum tahan dicuci setiap hari?",
        answer:
          "Ya, cukup tahan terhadap air dan sabun cuci piring biasa apabila memakai pelapisan primer yang baik, selama tidak digosok sabut kawat kasar dan tidak direndam air mendidih.",
      },
      {
        question: "Bagaimana cara menghilangkan bau baru pada tumbler atau tas kanvas?",
        answer:
          "Bilas bagian dalam tumbler dengan air hangat campur satu sendok teh soda kue selama 15 menit lalu bilas bersih, sedangkan tas kanvas cukup diangin-anginkan di tempat teduh selama satu hari.",
      },
    ],
    conclusion:
      "Memilih rekomendasi souvenir custom Malang yang tepat selalu berangkat dari profil penerima, tujuan acara, dan ketahanan materialnya. Gunakan totebag atau lanyard untuk efisiensi acara massal, dan pilih paket gift custom Malang seperti tumbler grafir atau agenda kulit untuk klien VIP. Dengan memadukan desain logo yang proporsional, teknik cetak permanen, dan perawatan sesuai bahan, cendera mata Anda akan terus terpakai selama bertahun-tahun.",
    relatedProductSlug: "tumbler-vacuum-stainless-grafir-500ml",
  },
];

export const ORDER_STEPS = [
  {
    step: "01",
    title: "Pilih Produk & Hitung Estimasi",
    desc: "Telusuri katalog atau paket gift set, pilih jumlah pesanan sesuai MOQ, warna, serta metode cetak untuk melihat estimasi harga grosir.",
  },
  {
    step: "02",
    title: "Kirim Daftar Penawaran (RFQ)",
    desc: "Tambahkan beberapa item ke Keranjang Penawaran lalu kirim langsung via WhatsApp atau Email kepada tim sales B2B kami.",
  },
  {
    step: "03",
    title: "Quotation Resmi & Digital Mockup",
    desc: "Tim kami mengirimkan penawaran resmi (PDF/PPN) beserta digital mockup penempatan logo Anda secara gratis sebelum produksi.",
  },
  {
    step: "04",
    title: "Produksi, QC & Pengiriman",
    desc: "Setelah persetujuan desain & DP, barang diproduksi (5–10 hari kerja), melewati pengecekan kualitas ketat, lalu dikirim ke alamat Anda.",
  },
];

export const FAQS = [
  {
    question: "Berapa Minimum Order Quantity (MOQ) untuk pemesanan custom logo?",
    answer:
      "MOQ bervariasi tergantung jenis produk dan metode cetak: mulai dari 25–30 unit untuk perangkat elektronik, ransel, dan VIP Executive Box; 50 unit untuk tumbler dan notebook; serta 100 unit untuk tote bag dan mug.",
  },
  {
    question: "Apakah bisa meminta sampel fisik atau digital mockup sebelum produksi massal?",
    answer:
      "Ya, kami menyediakan layanan digital mockup gratis sebelum PO dikonfirmasi. Untuk pemesanan jumlah besar, tersedia juga opsi pembuatan dummy/sampel fisik berlogo dengan waktu pengerjaan 2–4 hari kerja.",
  },
  {
    question: "Format file logo apa yang perlu disiapkan oleh tim desain kami?",
    answer:
      "Agar hasil grafir laser, emboss, maupun cetak UV sangat tajam, kami menyarankan file vektor (.AI, .SVG, .CDR, atau .PDF) atau gambar PNG resolusi tinggi minimal 300 DPI dengan latar transparan.",
  },
  {
    question: "Apakah NusaKado melayani faktur pajak (PPN) dan pembayaran termin B2B?",
    answer:
      "Ya, seluruh transaksi korporasi dan instansi dapat dilengkapi surat penawaran resmi (Quotation), invoice ber-PPN/Faktur Pajak, serta pembayaran via transfer bank perusahaan atau termin sesuai kesepakatan PO.",
  },
  {
    question: "Berapa lama estimasi waktu produksi hingga barang siap dikirim?",
    answer:
      "Untuk produk ready stock polos membutuhkan 1–2 hari kerja. Pemesanan custom logo umumnya selesai dalam 5–10 hari kerja tergantung jumlah unit, metode branding, dan tingkat kerumitan kemasan box.",
  },
  {
    question: "Apakah pengiriman bisa dilakukan ke luar kota atau langsung ke beberapa alamat cabang?",
    answer:
      "Tentu. Kami melayani pengiriman aman menggunakan packing kardus berlapis ke seluruh Indonesia via kargo darat/udara, maupun layanan multi-drop shipping untuk pengiriman hampers langsung ke alamat masing-masing karyawan/klien.",
  },
];

export function getAllProducts(): Product[] {
  return PRODUCTS;
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
