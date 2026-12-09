# Product Requirements Document (PRD): Website Vendor Souvenir, Merchandise & Corporate Gift Custom

**Versi Dokumen:** 1.0  
**Status:** Draft  
**Target Rilis:** MVP (Fase 1)

---

## 1. Ringkasan Eksekutif & Tujuan Produk

Website ini dirancang sebagai platform katalog digital dan pusat pemesanan (B2B & B2C) bagi vendor penyedia souvenir, merchandise promosi, dan *corporate gift* custom. Karena transaksi B2B umumnya melibatkan pesanan dalam jumlah besar (*Minimum Order Quantity*/MOQ), harga bertingkat (*tiered pricing*), dan kustomisasi logo/desain, fokus utama website ini adalah mempermudah calon klien memilih produk, menghitung estimasi biaya secara transparan, serta mengajukan permintaan penawaran (*Request for Quotation* / RFQ) secara cepat.

### Tujuan Utama
* **Generasi Leads B2B Berkualitas:** Mengonversi pengunjung (tim *procurement*, HR, *marketing*, dan panitia acara) menjadi permintaan penawaran (RFQ) via formulir website atau WhatsApp terintegrasi.
* **Transparansi Katalog & Harga Grosir:** Menyajikan informasi spesifikasi produk, pilihan metode cetak/branding, MOQ, dan estimasi waktu produksi secara jelas untuk memangkas waktu tanya-jawab manual tim *sales*.
* **Otoritas Merek & SEO:** Mendominasi pencarian organik untuk kata kunci bernilai tinggi (seperti *"vendor souvenir kantor custom"*, *"corporate gift box jakarta/surabaya"*, *"tumbler grafir logo"*).

### Metrik Keberhasilan (KPI)
| Metrik | Target (3 Bulan Pertama) |
| :--- | :--- |
| **Lead Conversion Rate (Kunjungan ke RFQ / WA)** | $\ge 3,5\%$ |
| **Response Time Penawaran Awal** | $< 15\text{ menit (jam kerja)}$ |
| **Page Load Time (Mobile & Desktop)** | $< 2,5\text{ detik (LCP)}$ |
| **Download Katalog PDF / Company Profile** | $\ge 150\text{ unduhan/bulan}$ |

---

## 2. Target Pengguna (User Personas)

* **Tim Procurement / Purchasing / HR Perusahaan (B2B Utama):** Mencari paket *onboarding kit* karyawan baru, *hampers* hari raya, atau *gift set* klien VIP. Membutuhkan penawaran resmi (PDF), faktur pajak, sampel produk, dan kepastian *timeline* produksi.
* **Event Organizer (EO) & Panitia Seminar/Instansi:** Membutuhkan souvenir *seminar kit* (tote bag, pulpen, buku catatan, lanyard) dalam jumlah besar dengan tenggat waktu (*deadline*) yang ketat.
* **Tim Marketing & Branding:** Membutuhkan merchandise promosi untuk pameran (*expo*), *product launching*, atau *giveaway* yang mencerminkan identitas visual merek secara presisi.
* **Admin & Tim Sales Internal:** Membutuhkan sistem manajemen katalog, pembaruan harga grosir, pencatatan *leads* RFQ, serta pembaruan status produksi klien.

---

## 3. Arsitektur Informasi & Struktur Navigasi

Struktur navigasi dirancang agar klien dapat menelusuri produk berdasarkan **jenis barang** maupun **kebutuhan acara (*use case*)**.

* **Beranda (`/`):** Hero section dengan CTA utama ("Minta Penawaran" & "Unduh Katalog"), kategori produk unggulan, paket *gift set* siap pakai, daftar logo klien (*social proof*), alur pemesanan, dan testimoni.
* **Katalog Produk (`/produk`):** Daftar seluruh produk dengan filter berlapis (Kategori, Rentang Harga, MOQ, Bahan, Metode Cetak, dan Kategori Acara).
* **Detail Produk (`/produk/[slug]`):** Galeri foto & video detail, tabel harga grosir bertingkat, pilihan warna & metode branding, kalkulator estimasi harga, tombol "Tambah ke Daftar Penawaran (RFQ)", dan tombol "Tanya via WhatsApp".
* **Paket Gift Set & Hampers (`/paket-gift-set`):** Kurasi paket bundel (misalnya *Welcome Kit*, *Seminar Kit*, *Executive Gift Box*, *Eco-Friendly Kit*) yang bisa dikustomisasi isinya.
* **Portofolio & Klien (`/portofolio`):** Galeri hasil produksi nyata (foto *close-up* hasil grafir/sablon/bordir) berdasarkan industri klien.
* **Cara Pesan & FAQ (`/cara-pesan`):** Penjelasan alur produksi, syarat MOQ, kebijakan sampel, pengiriman, dan perpajakan (PPN/Faktur Pajak).
* **Blog & Inspirasi (`/artikel`):** Artikel edukasi B2B (misalnya *"Tips Memilih Merchandise Seminar"*, *"Perbedaan Cetak UV Print vs Grafir Laser"*) untuk mendukung trafik organik SEO.
* **Keranjang Penawaran (`/rfq-cart`):** Halaman ringkasan item yang dipilih klien untuk dikirimkan sebagai permintaan penawaran resmi sekaligus.

---

## 4. Katalog & Detail Jenis Produk

Setiap halaman detail produk wajib menampilkan atribut standar: **Kode SKU, Deskripsi, Dimensi & Berat, Pilihan Warna, Material, Metode Branding/Cetak, Minimum Order (MOQ), Estimasi Lama Produksi, dan Tabel Harga Bertingkat (*Tiered Pricing*)**.

Berikut adalah taksonomi jenis produk yang wajib diakomodasi oleh sistem:

### A. Kategori Produk Utama
1. **Drinkware (Tempat Minum)**
   * *Jenis:* Tumbler Vacuum Stainless Steel (tahan panas/dingin), Tumbler Insert Paper, Tumbler Bambu/Kayu, Botol Minum Kaca (*glass bottle*), Mug Keramik, Mug Enamel, Cangkir Kopi Lipat (*collapsible cup*).
   * *Opsi Branding:* Grafir Laser, UV Print (Full Color), Sablon Screen, Sublimasi.
2. **Stationery & Office Supplies (Alat Tulis & Kantor)**
   * *Jenis:* Buku Agenda / Notebook (Hardcover kulit sintetis PU, spiral, kraft), Pulpen Metal/Plastik/Bambu, Sticky Notes Set, Kalender Meja/Dinding, Map/Folder Dokumen, Desk Mat, Lanyard & ID Card Holder (kulit/PVC/silikon).
   * *Opsi Branding:* Emboss/Deboss (tenggelam/timbul), Foil Stamping (emas/perak), UV Print, Sablon, Sublimasi (untuk lanyard).
3. **Tech & Gadget Accessories (Elektronik & Aksesoris)**
   * *Jenis:* Flashdisk (Kartu, Kayu, Metal, OTG), Powerbank (Fast Charging / MagSafe), Wireless Charger, Kabel Data Multi-in-1, Bluetooth Speaker, TWS Earbuds, Phone Stand / Holder, Laptop Sleeve.
   * *Opsi Branding:* UV Print, Grafir Laser, Pad Print.
4. **Bags & Apparel (Tas & Pakaian)**
   * *Jenis:* Tote Bag (Kanvas, Blacu, Spunbond, Mika/PVC), Drawstring Bag (Tas Serut), Tas Ransel Laptop (*Backpack*), Pouch / Organizer Bag, Goodie Bag, Kaos (*T-Shirt*), Polo Shirt, Jaket/Hoodie, Topi, Payung (Lipat & Golf).
   * *Opsi Branding:* Bordir Komputer, Sablon DTF/Plastisol/Rubber, Sublimasi.
5. **Eco-Friendly & Sustainable Merchandise**
   * *Jenis:* Alat Makan Set (Gandum/Bambu), Sedotan Stainless/Bambu, Notebook Kertas Daur Ulang (*Recycled Kraft*), Tote Bag Katun Organik, Tumbler Serat Gandum (*Wheat Straw*), Pensil Bibit Tanaman (*Seed Pencil*).
   * *Opsi Branding:* Grafir Laser, Sablon ramah lingkungan, Emboss.
6. **Corporate Gift Set, Hampers & Packaging Custom**
   * *Jenis Paket:* *New Employee Onboarding Kit*, *Seminar Kit*, *VIP Executive Box*, *Seasonal Hampers* (Lebaran, Natal, Tahun Baru).
   * *Jenis Kemasan:* Hardbox Magnetik (*Rigid Box*) dengan *foam insert* potong khusus (*die-cut*), Corrugated Box, Paper Bag Custom, Kartu Ucapan (*Greeting Card*), Pita Custom.

### B. Spesifikasi Teknis di Halaman Detail Produk
| Komponen Detail | Keterangan |
| :--- | :--- |
| **Tiered Pricing** | Harga otomatis menyesuaikan jumlah pesanan (misal: 50–99 pcs, 100–499 pcs, $\ge 500$ pcs). |
| **Metode Cetak** | Pilihan dropdown/badge metode cetak yang kompatibel dengan material produk beserta info batas warna/area cetak. |
| **Estimasi Produksi** | Indikator lama pengerjaan (misal: *Ready Stock Polos: 1–2 hari*, *Custom Logo: 5–7 hari kerja*). |
| **File Panduan Cetak** | Tautan unduh *template* area cetak (AI/PDF) bagi desainer klien. |

---

## 5. Kebutuhan Fungsional (Functional Requirements)

| ID | Fitur | Deskripsi Fungsional | Prioritas |
| :--- | :--- | :--- | :--- |
| **F-01** | **Katalog & Filter Lanjutan** | Filter produk berdasarkan kategori, rentang harga satuan, MOQ, warna, bahan, dan kebutuhan acara (*use case*). | Must Have |
| **F-02** | **Kalkulator Harga Grosir** | Di halaman detail produk, klien dapat memasukkan jumlah pesanan (qty) dan memilih metode cetak untuk melihat estimasi harga satuan dan total secara *real-time*. | Must Have |
| **F-03** | **Sistem Keranjang RFQ (Request for Quotation)** | Klien dapat menambahkan beberapa produk sekaligus ke daftar penawaran, mengisi data perusahaan, mengunggah file logo (PNG/AI/PDF/SVG), dan mengirim RFQ. | Must Have |
| **F-04** | **Integrasi WhatsApp Dinamis** | Tombol WhatsApp di setiap halaman produk otomatis mengisi pesan teks dengan nama produk, SKU, qty yang dipilih, dan tautan halaman produk. | Must Have |
| **F-05** | **Custom Gift Set Builder** | Fitur interaktif agar klien dapat merakit sendiri isi *gift box* (pilih jenis kotak + pilih 2–4 item produk) dan melihat estimasi harga paket. | Should Have |
| **F-06** | **Unduh Katalog & Penawaran PDF** | Generator otomatis ringkasan RFQ dalam format PDF yang langsung terkirim ke email klien dan tim *sales*. | Should Have |
| **F-07** | **Admin CMS & Manajemen Leads** | Panel admin untuk mengelola produk, varian, harga bertingkat, portofolio, artikel blog, serta memantau status *leads* RFQ (Baru, Diproses, Deal, Batal). | Must Have |
| **F-08** | **Simulasi Mockup Logo Sederhana** | Klien dapat mengunggah logo transparan (PNG) untuk melihat pratinjau penempatan logo secara visual pada gambar produk. | Could Have |
| **F-09** | **Pelacakan Status Produksi** | Halaman publik/portal sederhana tempat klien memasukkan nomor PO/Invoice untuk melihat progres (Desain/Proofing $\rightarrow$ Produksi $\rightarrow$ QC $\rightarrow$ Pengiriman). | Could Have |

---

## 6. Kebutuhan Non-Fungsional, Teknis & SEO

### Performa & Pengalaman Pengguna (UX)
* **Visual Berkualitas Tinggi & Ringan:** Gambar produk harus tajam (mendukung fitur *zoom* untuk melihat tekstur bahan dan hasil cetak), namun tetap ringan menggunakan format WebP/AVIF dan *lazy loading*.
* **Mobile & Desktop Optimal:** Meski banyak riset awal dilakukan lewat ponsel (WhatsApp/Instagram), tim *procurement* B2B sering menyelesaikan pengajuan RFQ melalui desktop. Tata letak harus responsif di kedua perangkat.

### SEO Teknis & Indexability
* **Structured Data (JSON-LD):** Implementasi `Product` Schema (nama, deskripsi, gambar, rentang harga `AggregateOffer`, ketersediaan), `FAQPage` Schema, dan `LocalBusiness` Schema agar unggul di pencarian lokal maupun nasional.
* **URL & Meta Tags Terstruktur:** Struktur URL bersih (`/produk/tumbler-stainless-grafir-500ml`), *dynamic meta title/description*, dan *alt text* gambar otomatis untuk menangkap trafik dari Google Images.

### Keamanan & Privasi
* Enkripsi HTTPS/SSL penuh dan validasi keamanan (*file type & size validation*) pada fitur unggah logo klien untuk mencegah *upload* skrip berbahaya.
* Perlindungan data kontak perusahaan dan desain/logo klien (kerahasiaan NDA).

### Rekomendasi Tech Stack
* **Frontend:** Next.js atau Astro (SSR/SSG untuk kecepatan maksimal dan SEO katalog yang kuat) + Tailwind CSS.
* **Backend & Database:** Supabase (PostgreSQL + Storage untuk aset gambar produk & unggahan logo klien) atau Laravel + Filament (sangat cepat untuk membangun Admin Panel & manajemen katalog B2B).
* **Notifikasi:** Resend / Postmark (pengiriman otomatis email RFQ & lampiran PDF) serta integrasi WhatsApp Business API.

---

## 7. Alur Pengguna Utama (Core B2B User Flow)

1. **Penemuan:** Klien mencari *"souvenir seminar kit custom"* di Google dan masuk ke halaman katalog atau paket *gift set*.
2. **Eksplorasi & Evaluasi:** Klien memfilter produk sesuai anggaran (misal Rp50.000–Rp100.000/paket), melihat detail bahan, dan mengecek hasil cetakan di halaman Portofolio.
3. **Simulasi Harga:** Di halaman detail produk, klien memasukkan jumlah kebutuhan (misal 200 pcs) dan memilih metode cetak (Grafir Laser) untuk melihat estimasi biaya.
4. **Pengajuan RFQ:** Klien klik "Tambah ke Daftar Penawaran", lalu di halaman RFQ mengisi nama, nama perusahaan, email, nomor WhatsApp, tenggat waktu (*deadline*) acara, serta mengunggah file logo perusahaan.
5. **Konfirmasi Otomatis:** Sistem mengirim ringkasan RFQ ke email klien dan meneruskan notifikasi langsung ke tim *sales* (Email/WhatsApp/Dashboard).
6. **Follow-up & Transaksi:** Tim *sales* mengirimkan *quotation* resmi, *digital mockup*, dan jadwal pengiriman sampel sebelum masuk ke tahap produksi.

---

## 8. Roadmap Pengembangan

* **Fase 1 — MVP (Minggu 1–4):** Halaman publik (Beranda, Katalog & Filter, Detail Produk dengan *Tiered Pricing*, Portofolio, Cara Pesan, Blog), keranjang RFQ + unggah logo, tombol WhatsApp dinamis, dan Admin CMS.
* **Fase 2 — Interaktivitas & Konversi (Minggu 5–7):** Fitur *Custom Gift Set Builder*, generator PDF otomatis untuk penawaran awal, serta optimasi SEO *landing page* per kategori acara (*Seminar Kit*, *Onboarding Kit*, *Hampers*).
* **Fase 3 — Otomatisasi & Retensi Klien (Minggu 8+):** Fitur simulasi *mockup* logo interaktif, halaman pelacakan status produksi berbasis nomor PO, dan akun klien B2B untuk kemudahan *repeat order*.