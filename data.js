// Informasi toko dan katalog terpusat.
// Produk: { id, category, name, description, image, price, variants: [{ name, price }], orderFields: [{ id, label, placeholder, required }] }.
// Isi products hanya dengan data resmi; orderFields hanya untuk informasi yang dibutuhkan produk (type: text, tel, atau email).
const STORE_CONFIG = {
  storeName: "TopUp & Joki Store",
  whatsapp: {
    display: "085669223956",
    international: "6285669223956",
    url: "https://wa.me/6285669223956",
  },
  instagram: {
    username: "@gyunarenstore_9k",
    url: "https://www.instagram.com/gyunarenstore_9k/",
  },
  tiktok: {
    username: "@elissagyu_9k",
    url: "https://www.tiktok.com/@elissagyu_9k",
  },
  categories: [
    { id: "game", name: "All Game Top Up", description: "Top up untuk berbagai game.", icon: "gamepad" },
    { id: "pulsa", name: "Pulsa & Kuota", description: "Pulsa dan paket data.", icon: "mobile" },
    { id: "token", name: "Token Listrik", description: "Pembelian token listrik.", icon: "bolt" },
    { id: "premium", name: "App Premium", description: "Layanan aplikasi premium.", icon: "app" },
    { id: "joki", name: "Joki Akun", description: "Layanan joki akun.", icon: "shield" },
    { id: "gift", name: "Gift Skin, Charisma & Starlight", description: "Gift skin, Charisma, dan Starlight.", icon: "gift" },
    { id: "kebsos", name: "Kebsos (Kebutuhan Media Sosial)", description: "Kebutuhan layanan media sosial.", icon: "social" },
    { id: "sewa-bot", name: "Sewa Bot", description: "Layanan sewa bot.", icon: "app" },
    { id: "jasbug", name: "Jasbug", description: "Layanan Jasbug.", icon: "shield" },
    { id: "kenon", name: "Jasa Kenon/Unban", description: "Layanan bantuan kenon atau unban sesuai ketentuan.", icon: "shield" },
    { id: "jokspin", name: "Jokspin ML", description: "Layanan jokspin Mobile Legends.", icon: "gamepad" },
    { id: "jokspin", name: "Getcontact", description: "Layanan Getcontact.", icon: "app" },
    { id: "jokspin", name: "Nokos", description: "Nomor kosong siap digunakan.", icon: "gift" },
  ],
  products: [],
};
