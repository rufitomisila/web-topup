window.orderCheckout = {
  hasPrice(price) {
    return price !== null && price !== undefined && price !== "";
  },

  formatPrice(price) {
    if (!this.hasPrice(price)) {
      return "Konfirmasi Harga melalui WhatsApp";
    }
    return typeof price === "number" ? `Rp${price.toLocaleString("id-ID")}` : String(price);
  },

  getPrice(product, variant) {
    return this.hasPrice(variant?.price) ? variant.price : product.price;
  },

  openWhatsApp({ customerName, product, category, variant, details, price, notes }) {
    const message = [
      `Halo, saya ingin memesan produk dari ${STORE_CONFIG.storeName}.`,
      "",
      "Detail Pesanan:",
      "",
      `Nama: ${customerName}`,
      `Produk: ${product.name}`,
      `Kategori: ${category.name}`,
      `Nominal/Varian: ${variant}`,
      ...details.map((field) => `${field.label}: ${field.value}`),
      `Harga: ${this.formatPrice(price)}`,
      `Catatan tambahan: ${notes || "Tidak ada"}`,
      "",
      "Mohon informasi selanjutnya mengenai pembayaran dan proses pesanan. Terima kasih.",
    ].join("\n");
    const url = new URL(STORE_CONFIG.whatsapp.url);
    url.searchParams.set("text", message);
    window.open(url.href, "_blank", "noopener,noreferrer");
  },
};
