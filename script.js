// Change toutes les photos du site ici.
const SITE_IMAGES = {
  brie:
    "https://images.unsplash.com/photo-1452195100486-9cc805987862?auto=format&fit=crop&w=900&q=80",
  roquefort:
    "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=900&q=80",
  comte:
    "https://images.unsplash.com/photo-1625943555419-56a2cb596640?auto=format&fit=crop&w=900&q=80",
  mozzarella:
    "https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=900&q=80",
  chevre:
    "https://images.unsplash.com/photo-1552767059-ce182ead6c1b?auto=format&fit=crop&w=900&q=80",
  tomme:
    "https://images.unsplash.com/photo-1634141510639-d691d86f47be?auto=format&fit=crop&w=900&q=80",
  gouda:
    "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=80",
  raclette:
    "https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=900&q=80",
  allImgFiles: [
    "IMG/TH1BLANC.jpeg",
    "IMG/TH1NOIR.jpeg",
    "IMG/TH2 DOUBLE.jpeg",
    "IMG/TH2BLANC.jpeg",
    "IMG/TH3.jpeg",
    "IMG/TH3 BLANC.jpeg",
    "IMG/TH3NOIR.jpeg",
    "IMG/TH.3.jpeg",
    "IMG/TH4.jpeg",
    "IMG/TH4NOIR.jpeg",
    "IMG/TH5 NOIR.jpeg",
    "IMG/TH5 ROUGE.jpeg",
    "IMG/TH5BLEUS.jpeg",
    "IMG/th6.jpeg",
    "IMG/TH7.jpeg",
    "IMG/TH8.jpeg",
    "IMG/TH9.jpeg",
    "IMG/TH10.jpeg",
    "IMG/TH11.jpeg",
    "IMG/TH12.jpeg",
    "IMG/TH13.jpeg",
    "IMG/TH14.jpeg"
  ],
};

const productsByPrefix = {};
SITE_IMAGES.allImgFiles.forEach(file => {
  const filename = file.split('/').pop().toUpperCase();
  if (filename.startsWith('TH')) {
    const match = filename.match(/^TH\.?(\d+)/i);
    if (match) {
      const num = match[1];
      const prefix = `TH${num}`;
      if (!productsByPrefix[prefix]) {
        productsByPrefix[prefix] = [];
      }
      productsByPrefix[prefix].push(file);
    }
  }
});

const IMAGE_THEMES = Object.keys(productsByPrefix).map(key => {
  return {
    id: key,
    nom: `${key}`,
    images: productsByPrefix[key],
    prix: 19.9,
    description: `Modèle exclusif ${key}, qualité supérieure et design unique.`
  };
}).sort((a, b) => {
  const numA = parseInt(a.id.replace('TH', ''));
  const numB = parseInt(b.id.replace('TH', ''));
  return numA - numB;
});

const products = [
  {
    id: 1,
    nom: " TH1",
    prix: 19.9,
    image: "IMG/TH1BLANC.jpeg",
    images: ["IMG/TH1BLANC.jpeg", "IMG/TH1NOIR.jpeg"],
    description: "Modèle exclusif TH1, qualité supérieure.",
    type: "actif",
  },
  {
    id: 2,
    nom: " TH2",
    prix: 19.9,
    image: "IMG/TH2BLANC.jpeg",
    images: ["IMG/TH2BLANC.jpeg", "IMG/TH2 DOUBLE.jpeg"],
    description: "Modèle exclusif TH2 avec design unique.",
    type: "actif",
  },
  {
    id: 3,
    nom: "T-Shirt TH3",
    prix: 19.9,
    image: "IMG/TH3.jpeg",
    images: ["IMG/TH3.jpeg", "IMG/TH3 BLANC.jpeg", "IMG/TH3NOIR.jpeg"],
    description: "Le modèle TH3 très demandé cette saison.",
    type: "actif",
  },
  {
    id: 4,
    nom: " TH4",
    prix: 19.9,
    image: "IMG/TH4NOIR.jpeg",
    images: ["IMG/TH4NOIR.jpeg"],
    description: "Nouveau modèle TH4, en stock.",
    type: "actif",
  },
  {
    id: 5,
    nom: " TH5",
    prix: 19.9,
    image: "IMG/TH5 NOIR.jpeg",
    images: ["IMG/TH5 NOIR.jpeg", "IMG/TH5 ROUGE.jpeg", "IMG/TH5BLEUS.jpeg"],
    description: "Nouvel arrivage : T-Shirt TH5 au design moderne.",
    type: "new",
  },
  {
    id: 7,
    nom: " TH7",
    prix: 19.9,
    image: "IMG/TH7.jpeg",
    images: ["IMG/TH7.jpeg"],
    description: "Modèle TH7, simplicité et élégance.",
    type: "new",
  },
  {
    id: 8,
    nom: " TH8",
    prix: 19.9,
    image: "IMG/TH8.jpeg",
    images: ["IMG/TH8.jpeg"],
    description: "Modèle TH8, confort absolu.",
    type: "new",
  },
  {
    id: 9,
    nom: " TH9",
    prix: 19.9,
    image: "IMG/TH9.jpeg",
    images: ["IMG/TH9.jpeg"],
    description: "Modèle TH9, édition limitée.",
    type: "new",
  },
  {
    id: 10,
    nom: " TH10",
    prix: 19.9,
    image: "IMG/TH10.jpeg",
    images: ["IMG/TH10.jpeg"],
    description: "Modèle TH10, design minimaliste.",
    type: "new",
  },
];

const cart = JSON.parse(localStorage.getItem("chese-cart") || "[]");

const euro = (n) => `${n.toFixed(2).replace(".", ",")} €`;

function createCard(product, options = {}) {
  const galleryImages = options.galleryImages || product.images || [];
  const imageBlock =
    galleryImages.length > 1
      ? `<div class="catalogue-gallery-wrap">
          <button class="gallery-nav" data-gallery-prev="${product.id}">‹</button>
          <div class="catalogue-gallery" id="gallery-${product.id}">
            ${galleryImages
        .map(
          (img, idx) =>
            `<img src="${img}" alt="${product.nom} ${idx + 1}" onerror="this.src='${product.image}'" />`
        )
        .join("")}
          </div>
          <button class="gallery-nav" data-gallery-next="${product.id}">›</button>
        </div>`
      : `<img src="${product.image}" alt="${product.nom}" />`;

  return `
    <article class="product-card">
      ${imageBlock}
      <div class="product-content">
        <h3>${product.nom}</h3>
        <p class="price">${euro(product.prix)}</p>
        <div class="card-actions">
          <button class="add-btn" data-add="${product.id}">Ajouter</button>
          <a class="more-btn" href="#produit-${product.id}">Voir plus</a>
        </div>
      </div>
    </article>
  `;
}

function createThemeCard(theme) {
  let imagesHtml = '';
  if (theme.images.length === 0) {
    imagesHtml = `<img src="https://via.placeholder.com/300x300?text=Bientot+disponible" alt="${theme.nom}" />`;
  } else {
    imagesHtml = `<img src="${theme.images[0]}" alt="${theme.nom}" onerror="this.src='${products[0].image}'" />`;
  }

  return `
    <article class="product-card">
      ${imagesHtml}
      <div class="product-content">
        <h3>${theme.nom}</h3>
        <p class="price">${euro(theme.prix)}</p>
        <div class="card-actions">
          <button class="add-btn" data-add="${theme.id}">Ajouter</button>
          <a class="more-btn" href="#theme-${theme.id}">Voir plus</a>
        </div>
      </div>
    </article>
  `;
}

function renderHomeAndCatalogue() {
  const activeContainer = document.getElementById("activeProducts");
  const newContainer = document.getElementById("newArrivals");
  const catalogueGrid = document.getElementById("catalogueGrid");

  if (activeContainer) {
    const active = products.filter((p) => p.type === "actif").slice(0, 4);
    activeContainer.innerHTML = active.map(createCard).join("");
  }

  if (newContainer) {
    const arrivals = products.filter((p) => p.type === "new").slice(0, 4);
    newContainer.innerHTML = arrivals.map(createCard).join("");
  }

  if (catalogueGrid) {
    catalogueGrid.innerHTML = IMAGE_THEMES.map(createThemeCard).join("");
  }
}

function persistCart() {
  localStorage.setItem("chese-cart", JSON.stringify(cart));
}

function updateCartCounter() {
  const counter = document.getElementById("cartCount");
  if (counter) {
    const totalQty = cart.reduce((s, item) => s + item.qty, 0);
    counter.textContent = String(totalQty);
  }
}

function renderCartPanel() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  if (!cartItems || !cartTotal) return;

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Votre panier est vide.</p>";
    cartTotal.textContent = "Total: 0,00 €";
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-item">
          <span>${item.nom} x ${item.qty}</span>
          <div class="cart-item-actions">
            <strong>${euro(item.prix * item.qty)}</strong>
            <button class="remove-btn" data-remove="${item.id}">Supprimer</button>
          </div>
        </div>
      `
    )
    .join("");

  const total = cart.reduce((sum, item) => sum + item.prix * item.qty, 0);
  cartTotal.textContent = `Total: ${euro(total)}`;
}

function addToCart(productId) {
  let product = products.find((p) => p.id === Number(productId));
  if (!product) {
    product = IMAGE_THEMES.find((t) => t.id === productId);
  }
  if (!product) return;

  const existing = cart.find((item) => String(item.id) === String(product.id));
  if (existing) existing.qty += 1;
  else cart.push({ id: product.id, nom: product.nom, prix: product.prix, qty: 1 });

  persistCart();
  updateCartCounter();
  renderCartPanel();
}

function removeFromCart(productId) {
  const itemIndex = cart.findIndex((item) => String(item.id) === String(productId));
  if (itemIndex === -1) return;

  cart.splice(itemIndex, 1);
  persistCart();
  updateCartCounter();
  renderCartPanel();
}

function setupEvents() {
  document.body.addEventListener("click", (e) => {
    const addId = e.target.getAttribute("data-add");
    const removeId = e.target.getAttribute("data-remove");
    if (addId) {
      addToCart(addId);
    }
    if (removeId) {
      removeFromCart(removeId);
    }
    const prevId = e.target.getAttribute("data-gallery-prev");
    const nextId = e.target.getAttribute("data-gallery-next");
    if (prevId || nextId) {
      const id = prevId || nextId;
      const gallery = document.getElementById(`gallery-${id}`);
      if (!gallery) return;
      const amount = prevId ? -140 : 140;
      gallery.scrollBy({ left: amount, behavior: "smooth" });
    }
  });

  const cartBtn = document.getElementById("cartBtn");
  const closeCart = document.getElementById("closeCart");
  const cartPanel = document.getElementById("cartPanel");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (cartBtn && cartPanel) {
    cartBtn.addEventListener("click", () => cartPanel.classList.add("open"));
  }
  if (closeCart && cartPanel) {
    closeCart.addEventListener("click", () => cartPanel.classList.remove("open"));
  }

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Fermer le menu" : "Ouvrir le menu"
      );
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-label", "Ouvrir le menu");
      });
    });
  }

  document.querySelectorAll(".scroll-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const direction = btn.getAttribute("data-dir");
      const target = document.getElementById(targetId);
      if (!target) return;
      const amount = direction === "left" ? -280 : 280;
      target.scrollBy({ left: amount, behavior: "smooth" });
    });
  });

  const reviewForm = document.getElementById("reviewForm");
  const reviewMessage = document.getElementById("reviewMessage");
  if (reviewForm && reviewMessage) {
    reviewForm.addEventListener("submit", (e) => {
      e.preventDefault();
      reviewMessage.textContent =
        "Merci pour votre avis. Votre retour nous aide a améliorer notre service.";
      reviewForm.reset();
    });
  }

  const checkoutForm = document.getElementById("checkoutForm");
  const checkoutMessage = document.getElementById("checkoutMessage");
  if (checkoutForm && checkoutMessage) {
    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!cart.length) {
        checkoutMessage.textContent = "Votre panier est vide.";
        return;
      }
      checkoutMessage.textContent =
        "Commande envoyée avec succes. Nous vous contacterons rapidement.";
      cart.splice(0, cart.length);
      persistCart();
      updateCartCounter();
      renderCartPanel();
      checkoutForm.reset();
    });
  }
}

function renderProductPage() {
  const detailContainer = document.getElementById("productDetail");
  if (!detailContainer) return;

  const hash = window.location.hash || "#home";
  const themeMatch = hash.match(/^#theme-(.+)$/);
  const productMatch = hash.match(/^#produit-(\d+)$/);

  let product;
  if (themeMatch) {
    const themeId = themeMatch[1];
    product = IMAGE_THEMES.find((item) => item.id === themeId);
  } else if (productMatch) {
    const id = Number(productMatch[1]);
    product = products.find((p) => p.id === id);
  }

  if (!product) {
    if (hash.startsWith("#produit-") || hash.startsWith("#theme-")) {
      detailContainer.innerHTML = "<p>Produit introuvable.</p>";
    } else {
      detailContainer.innerHTML = "";
    }
    return;
  }

  const images = product.images || [product.image];
  const galleryHtml = images.length > 1
    ? `
      <div class="product-gallery-container">
        <div class="product-gallery-scroll" id="productGallery">
          ${images
      .map(
        (img, idx) =>
          `<img src="${img}" alt="${product.nom} ${idx + 1}" onerror="this.src='${images[0]}'" />`
      )
      .join("")}
        </div>
        <div class="gallery-dots">
          ${images
      .map(
        (_, idx) =>
          `<span class="dot ${idx === 0 ? "active" : ""}" data-idx="${idx}"></span>`
      )
      .join("")}
        </div>
        <div class="gallery-hint">Faites défiler pour voir plus de photos ›</div>
      </div>
    `
    : `<img src="${images[0]}" alt="${product.nom}" />`;

  detailContainer.innerHTML = `
    ${galleryHtml}
    <div class="product-info">
      <h1>${product.nom}</h1>
      <p class="price">${euro(product.prix)}</p>
      <p>${product.description || "Modèle exclusif, qualité supérieure et design unique."}</p>
      <p>
        Qualité artisanale, stockage contrôlé et livraison rapide pour garder
        toute la fraîcheur.
      </p>
      <div class="product-detail-actions">
        <button class="add-btn" data-add="${product.id}">Ajouter au panier</button>
        <a class="back-btn" href="#catalogue">Retour au catalogue</a>
      </div>
    </div>
  `;

  // Add scroll event for dots
  const scrollEl = document.getElementById("productGallery");
  if (scrollEl) {
    scrollEl.addEventListener("scroll", () => {
      const index = Math.round(scrollEl.scrollLeft / scrollEl.offsetWidth);
      const dots = detailContainer.querySelectorAll(".dot");
      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
      });
    });

    // Make dots clickable
    detailContainer.querySelectorAll(".dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = parseInt(dot.getAttribute("data-idx"));
        scrollEl.scrollTo({
          left: idx * scrollEl.offsetWidth,
          behavior: "smooth",
        });
      });
    });
  }
}

function updatePages() {
  const hash = window.location.hash || "#home";
  const pageMap = {
    "#home": "page-home",
    "#catalogue": "page-catalogue",
    "#contact": "page-contact",
  };

  let activePageId = pageMap[hash];
  if (!activePageId && (hash.startsWith("#produit-") || hash.startsWith("#theme-"))) {
    activePageId = "page-produit";
  }
  if (!activePageId) {
    activePageId = "page-home";
    window.location.hash = "#home";
  }

  document.querySelectorAll(".page").forEach((page) => {
    const isActive = page.id === activePageId;
    page.classList.toggle("active", isActive);
    // Force reveal elements in the active page so they don't stay hidden if scroll isn't triggered
    if (isActive) {
      page.querySelectorAll(".reveal").forEach((el) => el.classList.add("active"));
    }
  });

  renderProductPage();

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) {
    mainNav.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
  }
}

// -----------------------------------------------------------------
// ANIMATIONS AU DEFILEMENT (SCROLL REVEAL)
// -----------------------------------------------------------------
function initScrollAnimations() {
  // Add the reveal class to sections we want to animate
  const elementsToReveal = document.querySelectorAll(
    ".hero-content, .carousel-section, .review-section, .catalogue-section, .contact-section"
  );

  elementsToReveal.forEach((el) => {
    el.classList.add("reveal");
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          // Optional: stop observing once it has animated
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  elementsToReveal.forEach((el) => observer.observe(el));
}

// Initialize animations once the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  initScrollAnimations();
});

renderHomeAndCatalogue();
setupEvents();
updateCartCounter();
renderCartPanel();
updatePages();
window.addEventListener("hashchange", updatePages);
