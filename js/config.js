/**
 * =============================================================================
 * KULTUR SOCIAL CORNER - GLOBAL CONFIGURATION
 * =============================================================================
 * File ini adalah PUSAT KONFIGURASI utama untuk website KULTUR SOCIAL CORNER.
 * Ubah data di bawah ini untuk memperbarui informasi di seluruh website secara otomatis.
 * Anda TIDAK PERLU mengubah file HTML secara manual!
 */

const CONFIG = {
    // -------------------------------------------------------------------------
    // INFORMASI BISNIS & BRANDING
    // -------------------------------------------------------------------------
    businessName: "KULTUR SOCIAL CORNER",
    tagline: "Coffee, conversations, and everything in between.",
    subTagline: "Urban Coffee Space & Social Corner",
    establishedYear: "2026",

    // -------------------------------------------------------------------------
    // KONTAK WHATSAPP (SINGLE SOURCE OF TRUTH)
    // -------------------------------------------------------------------------
    // Format internasional tanpa tanda '+' atau spasi (contoh: 6282311363925)
    whatsappNumber: "6288212159370",
    
    // Tampilan nomor untuk dibaca user
    whatsappDisplayNumber: "0882-1215-9370",
    
    // Pesan default saat user mengklik floating button atau tombol Order Now umum
    whatsappDefaultMessage: "Halo KULTUR SOCIAL CORNER, saya mau order.",
    
    // Template pesan order produk (akan digabung dengan nama produk & harga)
    whatsappOrderMessagePrefix: "Halo KULTUR SOCIAL CORNER, saya mau order:\n",

    // -------------------------------------------------------------------------
    // SOCIAL MEDIA & MAPS
    // -------------------------------------------------------------------------
    instagram: "https://www.instagram.com/kultur.sc/",
    instagramHandle: "@kultur.sc",
    
    googleMaps: "https://maps.app.goo.gl/j1deGttVkppkJW1Q7",
    address: "Jl. Mendut Raya No.16",
    city: "Tangerang",

    // -------------------------------------------------------------------------
    // JAM OPERASIONAL
    // -------------------------------------------------------------------------
    openingDays: "OPEN EVERYDAY",
    openingHours: "03.00 PM — 02.00 AM",

    // -------------------------------------------------------------------------
    // COMMUNITY EVENT AKTIF
    // -------------------------------------------------------------------------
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
};

// Freeze config object to prevent accidental runtime modifications
if (typeof Object.freeze === 'function') {
    Object.freeze(CONFIG);
}
