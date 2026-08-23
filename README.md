# KULTUR SOCIAL CORNER

> **Urban Coffee Space & Social Corner — Official Website Template**  
> Modern • Minimalist • High-Contrast Black & White Aesthetic • Mobile-First • Direct WhatsApp Ordering • Zero Backend • Ready for GitHub Pages.

---

## 📋 Daftar Isi

1. [Project Overview](#-project-overview)
2. [Tech Stack](#-tech-stack)
3. [Struktur Folder](#-struktur-folder)
4. [Cara Menjalankan Secara Lokal](#-cara-menjalankan-secara-lokal)
5. [Konfigurasi Bisnis Terpusat (js/config.js)](#-konfigurasi-bisnis-terpusat-jsconfigjs)
   - [Ubah Nomor WhatsApp](#1-cara-mengubah-nomor-whatsapp)
   - [Ubah Instagram](#2-cara-mengubah-instagram)
   - [Ubah Alamat & Google Maps](#3-cara-mengubah-alamat--google-maps)
   - [Ubah Jam Buka](#4-cara-mengubah-jam-buka)
   - [Ubah Informasi Event / Community](#5-cara-mengubah-informasi-event--community)
6. [Manajemen Katalog Menu (js/menu.js)](#-manajemen-katalog-menu-jsmenujs)
   - [Cara Menambah Produk Baru](#1-cara-menambah-produk-baru)
   - [Penjelasan Field Produk](#2-penjelasan-field-produk)
   - [Cara Mengubah Harga](#3-cara-mengubah-harga)
   - [Cara Mengubah Foto Produk](#4-cara-mengubah-foto-produk)
   - [Cara Mengubah Best Seller](#5-cara-mengubah-status-best-seller)
   - [Cara Menambah Kategori Baru](#6-cara-menambah-kategori-baru)
7. [Deploy ke GitHub Pages](#-deploy-ke-github-pages-step-by-step)
8. [Custom Domain Setup](#-custom-domain-setup)
9. [Fitur Unggulan](#-fitur-unggulan)

---

## 🌟 Project Overview

**KULTUR SOCIAL CORNER** adalah template website katalog & penjualan modern yang dirancang khusus untuk coffee shop bertema urban, streetwear, dan minimalis. 

Website ini dibangun dengan prinsip:
- **No Backend & No Database Required**: 100% Client-side static, sangat cepat, dan gratis di-host di GitHub Pages.
- **Single Source of Truth**: Seluruh konfigurasi nomor WhatsApp, media sosial, jam buka, event, dan katalog menu terpusat di file JavaScript (`js/config.js` & `js/menu.js`). Anda tidak perlu mengedit kode HTML satu per satu.
- **Direct WhatsApp Ordering**: Setiap tombol pemesanan akan otomatis membuka WhatsApp dengan pesan yang sudah terisi nama produk & harga secara dinamis.
- **Mobile-First & Instagram Browser Friendly**: Optimal dibuka langsung dari link bio Instagram di perangkat smartphone.

---

## 🛠 Tech Stack

- **HTML5**: Semantic Markup, Open Graph, Twitter Cards, Schema.org LocalBusiness JSON-LD.
- **CSS3**: Modern Flexbox & CSS Grid, CSS Variables, Fluid Typography (`clamp()`), Monochromatic Design System, Glassmorphism, Micro-interactions.
- **Vanilla JavaScript (ES6+)**: Zero dependencies / framework-free, IntersectionObserver untuk animasi scroll, Dynamic Menu Renderer, Reusable WhatsApp URL generator.
- **GitHub Pages**: Free static hosting with global CDN & SSL.

---

## 📁 Struktur Folder

```text
kultur-social-corner/
│
├── index.html                  # Halaman utama website (Semantic HTML5)
├── README.md                   # Dokumentasi lengkap & panduan pengelolaan
├── .gitignore                  # File konfigurasi ignore Git
│
├── css/
│   └── style.css               # Seluruh styling tema Black & White & responsive
│
├── js/
│   ├── config.js               # PUSAT KONFIGURASI (Nomor WA, IG, Maps, Jam, Event)
│   ├── menu.js                 # PUSAT DATA MENU (Daftar kopi, non-kopi, snack)
│   └── app.js                  # Engine logika interaktif & rendering menu
│
└── assets/
    └── images/
        ├── branding/           # Logo brand & favicon SVG
        │   ├── favicon.svg
        │   └── logo.svg
        ├── hero/               # Asset visual hero section
        │   └── hero-coffee.svg
        ├── events/             # Poster event & artwork community
        │   └── gowes-santuy.svg
        ├── menu/               # Foto/vektor produk menu (16 item siap pakai)
        │   ├── kopi-susu-kultur.svg
        │   ├── americano.svg
        │   ├── espresso.svg
        │   ├── cappuccino.svg
        │   ├── cafe-latte.svg
        │   ├── kopi-aren.svg
        │   ├── matcha-latte.svg
        │   ├── chocolate.svg
        │   ├── lemon-tea.svg
        │   ├── peach-tea.svg
        │   ├── milk-tea.svg
        │   ├── croffle.svg
        │   ├── french-fries.svg
        │   ├── chocolate-toast.svg
        │   ├── cheese-toast.svg
        │   └── chicken-popcorn.svg
        └── social/             # Foto preview feed Instagram
            ├── social-1.svg
            ├── social-2.svg
            ├── social-3.svg
            ├── social-4.svg
            ├── social-5.svg
            └── social-6.svg
```

---

## 💻 Cara Menjalankan Secara Lokal

Anda tidak membutuhkan server khusus seperti Apache, Nginx, atau Node.js untuk menjalankan website ini:

### Opsi 1: Langsung Buka File HTML
Cukup klik ganda (double-click) file `index.html` di file manager Anda. Website akan langsung terbuka di browser default.

### Opsi 2: Menggunakan Python Local Server (Opsional)
Jika Anda memiliki Python terinstal:
```bash
# Masuk ke folder project
cd C:\Users\Public\Project

# Jalankan local HTTP server
python -m http.server 8000
```
Buka browser dan kunjungi: `http://localhost:8000`

### Opsi 3: Menggunakan VS Code Live Server
Jika menggunakan Visual Studio Code, pasang extension **Live Server**, klik kanan pada `index.html`, lalu pilih **"Open with Live Server"**.

---

## ⚙️ Konfigurasi Bisnis Terpusat (`js/config.js`)

Buka file `js/config.js` dengan text editor apa pun (VS Code, Notepad, dll). File ini adalah **satu-satunya tempat** untuk mengatur informasi bisnis Anda:

### 1. Cara Mengubah Nomor WhatsApp
Cari bagian `whatsappNumber` dan masukkan nomor baru dalam format internasional **tanpa tanda `+` atau spasi**:
```javascript
// js/config.js
const CONFIG = {
    // Format: 62 diikuti nomor HP tanpa angka 0 di depan
    whatsappNumber: "6282311363925",
    
    // Tampilan teks untuk dibaca pengunjung
    whatsappDisplayNumber: "0823-1136-3925",
    
    // Pesan default untuk tombol "Order Now" & Floating WhatsApp Button
    whatsappDefaultMessage: "Halo KULTUR SOCIAL CORNER, saya mau order."
};
```
> **Catatan:** Mengubah variabel ini akan otomatis memperbarui **SEMUA** tombol order di seluruh halaman website.

### 2. Cara Mengubah Instagram
```javascript
// js/config.js
instagram: "https://www.instagram.com/kultur.sc/",
instagramHandle: "@kultur.sc",
```

### 3. Cara Mengubah Alamat & Google Maps
```javascript
// js/config.js
googleMaps: "https://maps.app.goo.gl/j1deGttVkppkJW1Q7",
address: "Jl. Mendut Raya No.16",
city: "Jakarta",
```

### 4. Cara Mengubah Jam Buka
```javascript
// js/config.js
openingDays: "OPEN EVERYDAY",
openingHours: "03.00 PM — 02.00 AM",
```

### 5. Cara Mengubah Informasi Event / Community
```javascript
// js/config.js
event: {
    active: true,
    date: "22 AUGUST 2026",
    time: "04.00 PM - TILL DROP",
    title: "GOWES SANTUY",
    collaborator: "@cyclingvroem.klab",
    collaboratorUrl: "https://www.instagram.com/cyclingvroem.klab/",
    venue: "KULTUR SOCIAL CORNER",
    address: "Jl. Mendut Raya No.16",
    mapsUrl: "https://maps.app.goo.gl/j1deGttVkppkJW1Q7",
    description: "Ride together, vibe together. Urban rolling route finish di Kultur Social Corner dengan complimentary iced coffee & live community tunes.",
    image: "assets/images/events/gowes-santuy.svg",
    tag: "COMMUNITY RIDE // VOL. 01"
}
```

---

## ☕ Manajemen Katalog Menu (`js/menu.js`)

Semua data menu tersimpan di dalam array `menuItems` di file `js/menu.js`. Website membaca data ini secara otomatis dan membuat kartu produk (Product Cards) tanpa perlu menulis tag HTML baru.

### 1. Cara Menambah Produk Baru

1. Buka file `js/menu.js`.
2. Scroll ke bagian paling bawah array `menuItems`.
3. Tambahkan tanda koma `,` pada item terakhir, lalu tempelkan template object produk berikut:

```javascript
{
    id: "vanilla-latte",
    name: "Vanilla Latte",
    category: "coffee",
    price: 25000,
    description: "Espresso lembut dengan steamed milk dan sirup madagascar vanilla aromatik.",
    image: "assets/images/menu/vanilla-latte.jpg",
    bestseller: false,
    badge: "NEW"
}
```

### 2. Penjelasan Field Produk

| Field | Tipe Data | Deskripsi | Contoh |
| :--- | :--- | :--- | :--- |
| `id` | `String` | ID unik untuk produk (huruf kecil & tanda strip) | `"kopi-susu-kultur"` |
| `name` | `String` | Nama produk yang tampil di website & format WA | `"Kopi Susu Kultur"` |
| `category` | `String` | Kategori produk (`"coffee"`, `"non-coffee"`, atau `"snack"`) | `"coffee"` |
| `price` | `Number` | Harga angka murni tanpa titik atau simbol Rp | `22000` *(akan otomatis dirender jadi Rp 22.000)* |
| `description` | `String` | Deskripsi rasa / bahan singkat | `"Espresso, fresh milk, dan gula aren."` |
| `image` | `String` | Lokasi file foto produk (`.svg`, `.jpg`, `.png`, `.webp`) | `"assets/images/menu/kopi-susu-kultur.svg"` |
| `bestseller` | `Boolean` | `true` jika ingin masuk section Best Seller, `false` jika biasa | `true` |
| `badge` | `String` | *(Opsional)* Label tambahan di kartu | `"SIGNATURE"`, `"MUST TRY"`, `"POPULAR"` |

### 3. Cara Mengubah Harga
Cari produk yang ingin diubah pada `js/menu.js`, lalu ubah nilai `price`:
```javascript
// Contoh mengubah harga Americano dari 18000 menjadi 20000:
price: 20000,
```

### 4. Cara Mengubah Foto Produk
1. Siapkan foto produk Anda (rekomendasi rasio 1:1 atau 4:3, format JPG/PNG/WebP/SVG, ukuran < 200KB).
2. Letakkan file foto di folder `assets/images/menu/` (misal: `assets/images/menu/kopi-baru.jpg`).
3. Perbarui baris `image` pada object produk di `js/menu.js`:
```javascript
image: "assets/images/menu/kopi-baru.jpg",
```

### 5. Cara Mengubah Status Best Seller
Section **BEST SELLERS THIS WEEK** akan membaca semua produk yang memiliki `bestseller: true` secara otomatis:
- Menjadikan produk Best Seller:
  ```javascript
  bestseller: true,
  ```
- Menghapus produk dari Best Seller:
  ```javascript
  bestseller: false,
  ```

### 6. Cara Menambah Kategori Baru
Untuk menambah kategori menu baru (misal: `"mocktail"`):
1. Buka `js/menu.js` dan tambahkan kategori ke array `menuCategories`:
   ```javascript
   const menuCategories = [
       { id: "all", name: "All Items", icon: "✦" },
       { id: "coffee", name: "Coffee", icon: "☕" },
       { id: "non-coffee", name: "Non-Coffee", icon: "🍵" },
       { id: "snack", name: "Snacks & Bites", icon: "🥐" },
       { id: "mocktail", name: "Artisan Mocktail", icon: "🍹" }
   ];
   ```
2. Buka `index.html` dan tambahkan tombol tab di dalam `.category-tabs-wrap`:
   ```html
   <button class="category-tab" data-category="mocktail" role="tab" aria-selected="false">
       <span class="tab-dot">🍹</span>
       <span>MOCKTAIL</span>
   </button>
   ```
3. Berikan `category: "mocktail"` pada produk terkait di `js/menu.js`.

---

## 🚀 Deploy ke GitHub Pages (Step-by-Step)

Website ini 100% kompatibel dengan **GitHub Pages** (gratis selamanya & otomatis SSL HTTPS).

Ikuti langkah-langkah berikut:

### Langkah 1: Buat Repository Baru di GitHub
1. Buka [github.com](https://github.com/) dan login ke akun Anda.
2. Klik tombol **New** (atau ikon `+` di kanan atas) untuk membuat repository baru.
3. Beri nama repository, misalnya: `kultur-social-corner` atau `kultur-sc`.
4. Pilih **Public**.
5. Jangan centang "Initialize with README" jika Anda sudah memiliki file lokal.
6. Klik **Create repository**.

### Langkah 2: Upload Files Menggunakan Git
Buka Terminal / PowerShell di folder project:
```bash
# 1. Inisialisasi Git lokal
git init

# 2. Tambahkan semua file
git add .

# 3. Buat commit pertama
git commit -m "feat: initial release Kultur Social Corner website"

# 4. Ganti nama branch utama ke main
git branch -M main

# 5. Hubungkan ke repository GitHub Anda (ganti USERNAME & REPO_NAME)
git remote add origin https://github.com/USERNAME/REPO_NAME.git

# 6. Push files ke GitHub
git push -u origin main
```

*(Atau jika tidak menggunakan command line, Anda bisa menggunakan fitur "Upload files" langsung di halaman repository GitHub).*

### Langkah 3: Aktifkan GitHub Pages
1. Di halaman repository GitHub Anda, klik tab **Settings** (ikon gerigi).
2. Di sidebar sebelah kiri, klik menu **Pages** (di bawah bagian *Code and automation*).
3. Pada bagian **Build and deployment**:
   - **Source**: Pilih `Deploy from a branch`.
   - **Branch**: Pilih `main` dan folder `/(root)`.
4. Klik tombol **Save**.

### Langkah 4: Tunggu & Buka Website
1. Tunggu sekitar 1–2 menit hingga GitHub Actions selesai melakukan deployment.
2. Refresh halaman Settings > Pages.
3. Anda akan melihat notifikasi:  
   `Your site is live at https://USERNAME.github.io/REPO_NAME/`
4. Klik link tersebut untuk melihat website live Anda!

---

## 🌐 Custom Domain Setup

Jika nanti ingin menggunakan domain kustom sendiri (contoh: `www.kultursocialcorner.com`):

1. Beli domain di registrar favorit Anda (Niagahoster, Domainesia, Namecheap, GoDaddy, dll).
2. Di DNS Manager registrar domain, tambahkan DNS record:
   - **CNAME Record**:
     - Host / Name: `www`
     - Target / Value: `USERNAME.github.io`
   - **A Records** (untuk apex domain `@` mengarah ke IP GitHub):
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
3. Buka repository GitHub > **Settings** > **Pages** > Masukkan domain Anda di kolom **Custom domain** (contoh: `www.kultursocialcorner.com`).
4. Klik **Save**, lalu centang opsi **Enforce HTTPS**.

---

## 💎 Fitur Unggulan

- ⚡ **Super Fast & Lightweight**: Zero external JavaScript frameworks. Loading instan < 1 detik.
- 📱 **Mobile-First Responsive**: Grid adaptif sempurna dari layar smartphone kecil (320px) hingga monitor 4K.
- 🖤 **Streetwear Black & White Aesthetic**: Mengusung tipografi editorial urban Space Grotesk & Inter dengan kontras tinggi.
- 💬 **Dynamic WhatsApp Integration**: Order langsung terformat rapi sesuai produk yang diklik user.
- 📍 **Interactive Dark Map Placeholder**: Visual peta dark mode interaktif tanpa memerlukan Google Maps API key berbayar.
- 📋 **Copy Address with Toast**: Fitur salin alamat instan dengan notifikasi pop-up yang elegan.
- 🔄 **Auto-Hydrated Config**: Ubah nomor WA, jam buka, event, dan sosmed cukup dari 1 file `js/config.js`.

---

© 2026 **KULTUR SOCIAL CORNER**. All rights reserved.
