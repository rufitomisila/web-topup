// Isi nomor dan katalog hanya dengan informasi produk yang sudah dikonfirmasi pemilik.
// Produk memakai bentuk: { id, category, name, description, image, price, variants: [{ name, price }] }.
const STORE_CONFIG = {
  whatsapp: {
    customerService: "",
    seller: "",
  },
  categories: [
    { id: "game", name: "All Game Top Up", description: "Top up game.", icon: "gamepad" },
    { id: "pulsa", name: "Pulsa & Kuota", description: "Pulsa dan paket data.", icon: "mobile" },
    { id: "token", name: "Token Listrik", description: "Token listrik.", icon: "bolt" },
    { id: "premium", name: "App Premium", description: "Aplikasi premium.", icon: "app" },
    { id: "joki", name: "Joki Akun", description: "Joki akun.", icon: "shield" },
    { id: "gift", name: "Gift Skin, Charisma & Starlight", description: "Gift Skin, Charisma & Starlight.", icon: "gift" },
  ],
  products: [],
};
