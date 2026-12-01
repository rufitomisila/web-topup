const categoryGrid = document.querySelector("#category-grid");
const catalogFilters = document.querySelector("#catalog-filters");
const productGrid = document.querySelector("#product-grid");
const catalogDescription = document.querySelector("#catalog-description");
const serviceNav = document.querySelector("#service-nav");
const footerServices = document.querySelector("#footer-services");
const orderDialog = document.querySelector("#order-dialog");
const checkoutForm = document.querySelector("#checkout-form");
const orderDetails = document.querySelector("#order-details");
let activeCategory = "all";
let selectedProduct = null;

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
  const price = orderCheckout.formatPrice(product.price);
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
          <p class="product-price">${price}</p>
          <button class="button product-order" type="button" data-order="${product.id}">Pesan Sekarang <svg class="button-icon" aria-hidden="true"><use href="#icon-arrow"></use></svg></button>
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
          <p>${category ? "Produk untuk kategori ini belum ditambahkan." : "Pilih kategori untuk melihat produk yang tersedia."}</p>
        </div>
        <a class="button button-outline" href="#layanan">Pilih Layanan <svg class="button-icon" aria-hidden="true"><use href="#icon-arrow"></use></svg></a>
      </div>`;
  observeReveals();
}

function renderNavigation() {
  const links = STORE_CONFIG.categories.map(categoryLink).join("");
  serviceNav.innerHTML = links;
  footerServices.innerHTML = links;
}

function openOrderDialog(productId) {
  selectedProduct = STORE_CONFIG.products.find((product) => product.id === productId);
  if (!selectedProduct) return;
  const category = STORE_CONFIG.categories.find((item) => item.id === selectedProduct.category);
  const variants = Array.isArray(selectedProduct.variants) ? selectedProduct.variants : [];
  checkoutForm.reset();
  document.querySelector("#dialog-product").textContent = `${category.name} — ${selectedProduct.name}`;
  const variantControl = document.querySelector("#variant-control");
  variantControl.innerHTML = variants.length
    ? `<div class="checkout-field">
         <label for="order-variant">Pilih nominal atau varian</label>
         <select id="order-variant" name="variant" required>
           <option value="" selected disabled>Pilih salah satu</option>
           ${variants.map((variant, index) => `<option value="${index}">${variant.name}${orderCheckout.hasPrice(variant.price) ? ` — ${orderCheckout.formatPrice(variant.price)}` : ""}</option>`).join("")}
         </select>
       </div>`
    : `<div class="checkout-field">
         <label for="order-variant">Nominal atau varian</label>
         <input id="order-variant" name="variant" type="text" placeholder="Isi nominal atau varian" required />
       </div>`;
  const orderFields = Array.isArray(selectedProduct.orderFields) ? selectedProduct.orderFields : [];
  orderDetails.replaceChildren(...orderFields.map((field, index) => {
    const wrapper = document.createElement("div");
    const controlId = `order-detail-${index}`;
    const label = document.createElement("label");
    const input = document.createElement("input");
    wrapper.className = "checkout-field";
    label.htmlFor = controlId;
    label.textContent = field.label;
    input.id = controlId;
    input.name = `detail-${index}`;
    input.type = ["tel", "email"].includes(field.type) ? field.type : "text";
    input.placeholder = field.placeholder || "";
    input.required = Boolean(field.required);
    wrapper.append(label, input);
    return wrapper;
  }));
  updateDialogPrice();
  orderDialog.showModal();
  document.querySelector("#order-variant").focus();
}

function updateDialogPrice() {
  if (!selectedProduct) return;
  const variants = Array.isArray(selectedProduct.variants) ? selectedProduct.variants : [];
  const variantControl = document.querySelector("#order-variant");
  const selectedVariant = variants.length && variantControl.value !== ""
    ? variants[Number(variantControl.value)]
    : null;
  const hasVariantPrices = variants.some((variant) => orderCheckout.hasPrice(variant.price));
  const priceText = !selectedVariant && hasVariantPrices && !orderCheckout.hasPrice(selectedProduct.price)
    ? "Pilih varian untuk melihat harga"
    : orderCheckout.formatPrice(orderCheckout.getPrice(selectedProduct, selectedVariant));
  document.querySelector("#dialog-price").textContent = priceText;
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

  const orderButton = event.target.closest("[data-order]");
  if (orderButton) openOrderDialog(orderButton.dataset.order);
});

document.querySelector("#variant-control").addEventListener("change", updateDialogPrice);
checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!selectedProduct || !checkoutForm.reportValidity()) return;

  const category = STORE_CONFIG.categories.find((item) => item.id === selectedProduct.category);
  const variants = Array.isArray(selectedProduct.variants) ? selectedProduct.variants : [];
  const variantControl = document.querySelector("#order-variant");
  const selectedVariant = variants.length ? variants[Number(variantControl.value)] : null;
  const formData = new FormData(checkoutForm);
  const details = (Array.isArray(selectedProduct.orderFields) ? selectedProduct.orderFields : [])
    .map((field, index) => ({ label: field.label, value: String(formData.get(`detail-${index}`) || "").trim() }))
    .filter((field) => field.value);

  orderCheckout.openWhatsApp({
    customerName: String(formData.get("customerName")).trim(),
    product: selectedProduct,
    category,
    variant: selectedVariant?.name || String(formData.get("variant")).trim(),
    details,
    price: orderCheckout.getPrice(selectedProduct, selectedVariant),
    notes: String(formData.get("notes") || "").trim(),
  });
  orderDialog.close();
});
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
renderCategories();
renderFilters();
renderProductCatalog();
observeReveals();
