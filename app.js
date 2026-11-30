const categoryGrid = document.querySelector("#category-grid");
const catalogFilters = document.querySelector("#catalog-filters");
const productGrid = document.querySelector("#product-grid");
const catalogDescription = document.querySelector("#catalog-description");
const serviceNav = document.querySelector("#service-nav");
const footerServices = document.querySelector("#footer-services");
const orderDialog = document.querySelector("#order-dialog");
const toast = document.querySelector("#toast");
let activeCategory = "all";
let selectedProduct = null;
let toastTimer;

function categoryLink(category) {
  return `<a href="#catalog" data-category-link="${category.id}">${category.name}</a>`;
}

function renderCategories() {
  categoryGrid.innerHTML = STORE_CONFIG.categories.map((category) => `
    <a class="category-card" href="#catalog" data-category-link="${category.id}">
      <span class="category-icon category-icon-${category.id}" aria-hidden="true">
        <svg><use href="#icon-${category.icon}"></use></svg>
      </span>
      <span class="category-copy">
        <strong>${category.name}</strong>
        <small>${category.description}</small>
      </span>
      <svg class="category-arrow" aria-hidden="true"><use href="#icon-arrow"></use></svg>
    </a>
  `).join("");
}

function renderFilters() {
  const filters = [{ id: "all", name: "Semua" }, ...STORE_CONFIG.categories];
  catalogFilters.innerHTML = filters.map((category) => `
    <button class="filter-chip${category.id === activeCategory ? " active" : ""}" type="button" data-filter="${category.id}" aria-pressed="${category.id === activeCategory}">
      ${category.name}
    </button>
  `).join("");
}

function renderProduct(product) {
  return `
    <article class="product-card reveal-item">
      <div class="product-visual">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
        ${product.image
          ? `<img src="${product.image}" alt="${product.imageAlt || product.name}" loading="lazy" />`
          : `<span class="product-image-placeholder">Gambar produk belum tersedia</span>`}
      </div>
      <div class="product-body">
        <h3>${product.name}</h3>
        <p class="product-description">${product.description || ""}</p>
        <div class="product-footer">
          <p class="product-price">${product.price || "Harga belum diisi"}</p>
          <button class="button product-order" type="button" data-order="${product.id}">Pesan <svg class="button-icon" aria-hidden="true"><use href="#icon-arrow"></use></svg></button>
        </div>
      </div>
    </article>
  `;
}

function renderProductCatalog() {
  const products = activeCategory === "all"
    ? STORE_CONFIG.products
    : STORE_CONFIG.products.filter((product) => product.category === activeCategory);
  const category = STORE_CONFIG.categories.find((item) => item.id === activeCategory);

  catalogDescription.textContent = category
    ? `Produk ${category.name} yang tersedia.`
    : "Produk dari seluruh kategori layanan.";

  productGrid.innerHTML = products.length
    ? products.map(renderProduct).join("")
    : `<div class="catalog-empty">
        <span class="empty-rule" aria-hidden="true"></span>
        <div>
          <span class="eyebrow">${category ? category.name.toUpperCase() : "KATALOG"}</span>
          <h3>Produk belum tersedia</h3>
          <p>${category ? "Tanyakan pilihan yang tersedia kepada Customer Service." : "Pilih kategori atau tanyakan pilihan produk kepada Customer Service."}</p>
        </div>
        <button class="button button-outline" type="button" data-catalog-contact="${category ? category.id : ""}">Hubungi Customer Service <svg class="button-icon" aria-hidden="true"><use href="#icon-arrow"></use></svg></button>
      </div>`;
  observeReveals();
}

function renderNavigation() {
  const links = STORE_CONFIG.categories.map(categoryLink).join("");
  serviceNav.innerHTML = links;
  footerServices.innerHTML = links;
}

function renderSocialLinks() {
  document.querySelectorAll("[data-social]").forEach((link) => {
    const type = link.dataset.social;
    const target = type === "whatsapp"
      ? STORE_CONFIG.whatsapp.url
      : STORE_CONFIG[type].url;
    link.href = target;
  });

  document.querySelector('[data-social-label="whatsapp"]').textContent = STORE_CONFIG.whatsapp.display;
  document.querySelector('[data-social-label="instagram"]').textContent = STORE_CONFIG.instagram.username;
  document.querySelector('[data-social-label="tiktok"]').textContent = STORE_CONFIG.tiktok.username;

  document.querySelector('[data-footer-social="whatsapp"]').textContent = `WhatsApp · ${STORE_CONFIG.whatsapp.display}`;
  document.querySelector('[data-footer-social="instagram"]').textContent = `Instagram · ${STORE_CONFIG.instagram.username}`;
  document.querySelector('[data-footer-social="tiktok"]').textContent = `TikTok · ${STORE_CONFIG.tiktok.username}`;

  document.querySelector('[aria-label="Instagram"]').setAttribute("aria-label", `Instagram ${STORE_CONFIG.instagram.username}`);
  document.querySelector('[aria-label="TikTok"]').setAttribute("aria-label", `TikTok ${STORE_CONFIG.tiktok.username}`);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 3500);
}

function makeWhatsAppUrl(number, message) {
  const cleanNumber = number.replace(/\D/g, "");
  return cleanNumber ? `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}` : null;
}

function contactWhatsApp(type, categoryName = "") {
  const message = categoryName
    ? `Halo Customer Service, saya ingin bertanya tentang ${categoryName}.`
    : "Halo Customer Service, saya ingin menghubungi Anda.";
  const url = `${STORE_CONFIG.whatsapp.url}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function openOrderDialog(productId) {
  selectedProduct = STORE_CONFIG.products.find((product) => product.id === productId);
  if (!selectedProduct) return;
  const category = STORE_CONFIG.categories.find((item) => item.id === selectedProduct.category);
  const variants = Array.isArray(selectedProduct.variants) ? selectedProduct.variants : [];
  document.querySelector("#dialog-product").textContent = `${category.name} — ${selectedProduct.name}`;
  const variantControl = document.querySelector("#variant-control");
  variantControl.innerHTML = variants.length
    ? `<label for="order-variant">Pilih nominal atau paket</label>
       <select id="order-variant">${variants.map((variant, index) => `<option value="${index}">${variant.name}${variant.price ? ` — ${variant.price}` : ""}</option>`).join("")}</select>`
    : '<label for="order-variant">Nominal atau paket</label><input id="order-variant" type="text" placeholder="Isi sesuai pilihan Anda" />';
  document.querySelector("#dialog-price").textContent = selectedProduct.price || "Harga belum diisi";
  orderDialog.showModal();
  document.querySelector("#order-variant").focus();
}

function sendOrder() {
  if (!selectedProduct) return;
  const category = STORE_CONFIG.categories.find((item) => item.id === selectedProduct.category);
  const variants = Array.isArray(selectedProduct.variants) ? selectedProduct.variants : [];
  const variantControl = document.querySelector("#order-variant");
  const selectedVariant = variants.length ? variants[Number(variantControl.value)] : null;
  const variantName = selectedVariant ? selectedVariant.name : variantControl.value.trim();
  const price = selectedVariant?.price || selectedProduct.price || "Belum dicantumkan";
  const message = [
    "Halo Customer Service, saya ingin memesan:",
    "",
    `Kategori: ${category.name}`,
    `Produk: ${selectedProduct.name}`,
    `Nominal / paket: ${variantName || "Belum ditentukan"}`,
    `Harga: ${price}`,
    "",
    "Mohon informasi lebih lanjut. Terima kasih.",
  ].join("\n");
  const url = `${STORE_CONFIG.whatsapp.url}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
  orderDialog.close();
}

document.addEventListener("click", (event) => {
  const categoryLinkElement = event.target.closest("[data-category-link]");
  if (categoryLinkElement) {
    activeCategory = categoryLinkElement.dataset.categoryLink;
    renderFilters();
    renderProductCatalog();
    return;
  }

  const filter = event.target.closest("[data-filter]");
  if (filter) {
    activeCategory = filter.dataset.filter;
    renderFilters();
    renderProductCatalog();
    return;
  }

  const catalogContact = event.target.closest("[data-catalog-contact]");
  if (catalogContact) {
    const category = STORE_CONFIG.categories.find((item) => item.id === catalogContact.dataset.catalogContact);
    contactWhatsApp("customerService", category?.name || "");
    return;
  }

  const orderButton = event.target.closest("[data-order]");
  if (orderButton) openOrderDialog(orderButton.dataset.order);
});

document.querySelectorAll("[data-contact]").forEach((button) => {
  button.addEventListener("click", () => contactWhatsApp(button.dataset.contact));
});
document.querySelector("#send-order").addEventListener("click", sendOrder);
document.querySelector("#current-year").textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");
menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Buka menu" : "Tutup menu");
  navLinks.classList.toggle("open", !isExpanded);
});
navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka menu");
  }
});

function observeReveals() {
  const revealItems = document.querySelectorAll(".reveal-item:not(.is-visible)");
  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((element) => element.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealItems.forEach((element) => observer.observe(element));
}

renderNavigation();
renderSocialLinks();
renderCategories();
renderFilters();
renderProductCatalog();
observeReveals();
