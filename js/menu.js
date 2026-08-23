/**
 * =============================================================================
 * KULTUR SOCIAL CORNER - MENU DATABASE
 * =============================================================================
 * File ini adalah PUSAT DATA PRODUK untuk website KULTUR SOCIAL CORNER.
 * 
 * CARA MENAMBAH MENU BARU:
 * Cukup copy salah satu object di bawah, tempel di akhir array, dan ubah isinya.
 * 
 * PENJELASAN FIELD:
 * - id          : ID unik produk (huruf kecil & tanda strip, contoh: "kopi-susu-kultur")
 * - name        : Nama produk yang tampil di website & WhatsApp
 * - category    : Kategori produk ("coffee", "non-coffee", "snack")
 * - price       : Harga dalam angka murni (contoh: 22000 untuk Rp 22.000)
 * - description : Deskripsi rasa atau komposisi singkat
 * - image       : Path foto produk (assets/images/menu/nama-file.jpg atau svg)
 * - bestseller  : true jika ingin tampil di section BEST SELLER, false jika biasa
 * - badge       : (Opsional) Label tambahan seperti "SIGNATURE", "FAVORITE", "NEW"
 */

const menuCategories = [
    { id: "all", name: "All Items", icon: "✦" },
    { id: "coffee", name: "Coffee", icon: "☕" },
    { id: "non-coffee", name: "Non-Coffee", icon: "🍵" },
    { id: "snack", name: "Snacks & Bites", icon: "🥐" }
];

const menuItems = [
    // -------------------------------------------------------------------------
    // COFFEE
    // -------------------------------------------------------------------------
    {
        id: "kopi-susu-kultur",
        name: "Kopi Susu Kultur",
        category: "coffee",
        price: 22000,
        description: "Espresso, fresh milk, dan gula aren dengan rasa creamy dan balanced.",
        image: "assets/images/menu/kopi-susu-kultur.svg",
        bestseller: true,
        badge: "SIGNATURE"
    },
    {
        id: "americano",
        name: "Americano",
        category: "coffee",
        price: 18000,
        description: "Espresso dengan air mineral, bold dan clean.",
        image: "assets/images/menu/americano.svg",
        bestseller: true,
        badge: "POPULAR"
    },
    {
        id: "espresso",
        name: "Espresso",
        category: "coffee",
        price: 15000,
        description: "Single shot espresso murni dari biji kopi pilihan dengan crema tebal dan aroma intens.",
        image: "assets/images/menu/espresso.svg",
        bestseller: false
    },
    {
        id: "cappuccino",
        name: "Cappuccino",
        category: "coffee",
        price: 22000,
        description: "Perpaduan seimbang espresso, steamed milk, dan foam tebal bertabur cocoa.",
        image: "assets/images/menu/cappuccino.svg",
        bestseller: false
    },
    {
        id: "cafe-latte",
        name: "Cafe Latte",
        category: "coffee",
        price: 23000,
        description: "Espresso halus berpadu susu segar lembut dengan sensasi velvety & smooth.",
        image: "assets/images/menu/cafe-latte.svg",
        bestseller: false
    },
    {
        id: "kopi-aren",
        name: "Kopi Aren",
        category: "coffee",
        price: 23000,
        description: "Espresso bold dengan sentuhan premium organic palm sugar aromatik.",
        image: "assets/images/menu/kopi-aren.svg",
        bestseller: false
    },

    // -------------------------------------------------------------------------
    // NON-COFFEE
    // -------------------------------------------------------------------------
    {
        id: "matcha-latte",
        name: "Matcha Latte",
        category: "non-coffee",
        price: 24000,
        description: "Pure Japanese Uji matcha berpadu dengan fresh milk lembut dan creamy.",
        image: "assets/images/menu/matcha-latte.svg",
        bestseller: false,
        badge: "FAVORITE"
    },
    {
        id: "chocolate",
        name: "Chocolate",
        category: "non-coffee",
        price: 22000,
        description: "Rich dark cocoa blend dengan steamed milk hangat atau disajikan dingin menyegarkan.",
        image: "assets/images/menu/chocolate.svg",
        bestseller: false
    },
    {
        id: "lemon-tea",
        name: "Lemon Tea",
        category: "non-coffee",
        price: 18000,
        description: "Seduhan teh hitam premium dipadu perasan lemon segar penyejuk hari.",
        image: "assets/images/menu/lemon-tea.svg",
        bestseller: false
    },
    {
        id: "peach-tea",
        name: "Peach Tea",
        category: "non-coffee",
        price: 20000,
        description: "Aromatic artisan black tea dengan infused juicy peach sweetness alami.",
        image: "assets/images/menu/peach-tea.svg",
        bestseller: false
    },
    {
        id: "milk-tea",
        name: "Milk Tea",
        category: "non-coffee",
        price: 20000,
        description: "Kombinasi klasik brewed Ceylon tea dengan creamy condensed & fresh milk.",
        image: "assets/images/menu/milk-tea.svg",
        bestseller: false
    },

    // -------------------------------------------------------------------------
    // SNACK MENU
    // -------------------------------------------------------------------------
    {
        id: "croffle",
        name: "Croffle",
        category: "snack",
        price: 20000,
        description: "Croffle renyah dengan tekstur buttery, cocok untuk teman ngopi.",
        image: "assets/images/menu/croffle.svg",
        bestseller: true,
        badge: "MUST TRY"
    },
    {
        id: "french-fries",
        name: "French Fries",
        category: "snack",
        price: 18000,
        description: "Kentang goreng renyah bumbu gurih khas dengan saus cocolan spesial.",
        image: "assets/images/menu/french-fries.svg",
        bestseller: false
    },
    {
        id: "chocolate-toast",
        name: "Chocolate Toast",
        category: "snack",
        price: 20000,
        description: "Roti panggang tebal dengan olesan dark chocolate ganache lumer yang melimpah.",
        image: "assets/images/menu/chocolate-toast.svg",
        bestseller: false
    },
    {
        id: "cheese-toast",
        name: "Cheese Toast",
        category: "snack",
        price: 22000,
        description: "Toast garing dengan topping keju mozzarella & cheddar panggang gurih meleleh.",
        image: "assets/images/menu/cheese-toast.svg",
        bestseller: false
    },
    {
        id: "chicken-popcorn",
        name: "Chicken Popcorn",
        category: "snack",
        price: 23000,
        description: "Potongan daging ayam crispy juicy berbalut rempah urban savory.",
        image: "assets/images/menu/chicken-popcorn.svg",
        bestseller: false
    }
];
