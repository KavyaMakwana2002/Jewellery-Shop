/* ============================================================
   Sonal Jewellers – shared interactions & page rendering
   ============================================================ */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const enc = encodeURIComponent;

  const waLink = (message) => `https://wa.me/${SITE.whatsapp}?text=${enc(message)}`;

  /* ---------- shared pieces ---------- */

  function productCard(p) {
    return `<a class="product-card" href="product.html?id=${enc(p.id)}">
      <div class="ph"><span class="ph-mark">SJ</span><em>${p.sub}</em></div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <p>${p.code} &middot; ${p.purity} &middot; ${p.weight}</p>
      </div>
    </a>`;
  }

  function initContacts() {
    $$("[data-contact]").forEach((el) => {
      const key = el.dataset.contact;
      if (key === "phone") {
        el.textContent = SITE.phone;
        if (el.tagName === "A") el.href = "tel:" + SITE.phoneHref;
      } else if (key === "email") {
        el.textContent = SITE.email;
        if (el.tagName === "A") el.href = "mailto:" + SITE.email;
      } else if (key === "address") {
        el.textContent = SITE.address;
      } else if (key === "hours") {
        el.textContent = SITE.hours;
      }
    });
  }

  function initWa() {
    $$("[data-wa]").forEach((el) => {
      el.href = waLink(el.dataset.wa || `Hello ${SITE.name}, I would like to enquire about your jewellery.`);
      el.target = "_blank";
      el.rel = "noopener";
    });
  }

  function initNav() {
    const toggle = $("#navToggle");
    const links = $("#navLinks");
    if (!toggle || !links) return;
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", (e) => {
      if (e.target.closest("a")) links.classList.remove("open");
    });
  }

  function initReveal() {
    const els = $$(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
  }

  /* ---------- page renderers ---------- */

  function renderFeatured() {
    const grid = $("#featuredGrid");
    if (!grid) return;
    grid.innerHTML = PRODUCTS.filter((p) => p.featured).map(productCard).join("");
  }

  function renderCollection() {
    const key = document.body.dataset.collection;
    const col = COLLECTIONS[key];
    const grid = $("#collectionGrid");
    if (!col || !grid) return;
    grid.innerHTML = col.categories
      .map(
        (cat) => `<a class="category-card" href="category.html?c=${key}&cat=${enc(cat.name)}">
          <div class="ph"><span class="ph-mark">SJ</span><em>${col.short}</em></div>
          <div class="category-info">
            <h3>${cat.name}</h3>
            <p>${cat.subs.slice(0, 4).join(" &middot; ")}${cat.subs.length > 4 ? " &hellip;" : ""}</p>
            <span class="go">View Designs &rarr;</span>
          </div>
        </a>`
      )
      .join("");
  }

  function renderCategory() {
    const params = new URLSearchParams(location.search);
    const key = params.get("c") || "gold";
    const catName = params.get("cat") || "";
    const sub = params.get("sub") || "";
    const col = COLLECTIONS[key];
    const cat = col && col.categories.find((c) => c.name === catName);

    const title = $("#catTitle");
    const crumbs = $("#catCrumbs");
    if (!cat) {
      if (title) title.textContent = "Collection";
      document.title = `Collections | ${SITE.name}`;
      return;
    }

    document.title = `${catName}${sub ? " – " + sub : ""} | ${col.name} | ${SITE.name}`;
    if (title) title.textContent = catName;
    if (crumbs) {
      crumbs.innerHTML = `<a href="collections.html">Collections</a> / <a href="${key}-jewellery.html">${col.name}</a> / ${catName}`;
    }
    const subEl = $("#catSub");
    if (subEl) subEl.textContent = `${cat.subs.length} design categories · crafted in-house from raw material`;

    const chips = $("#catChips");
    if (chips) {
      chips.innerHTML =
        `<a class="chip${sub ? "" : " active"}" href="category.html?c=${key}&cat=${enc(catName)}">All</a>` +
        cat.subs
          .map(
            (s) =>
              `<a class="chip${s === sub ? " active" : ""}" href="category.html?c=${key}&cat=${enc(catName)}&sub=${enc(s)}">${s}</a>`
          )
          .join("");
    }

    const list = PRODUCTS.filter(
      (p) => p.collection === key && p.category === catName && (!sub || p.sub === sub)
    );
    const grid = $("#catGrid");
    const empty = $("#catEmpty");
    if (grid) grid.innerHTML = list.map(productCard).join("");
    if (empty) empty.hidden = list.length > 0;
  }

  function renderProduct() {
    const id = new URLSearchParams(location.search).get("id");
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) {
      const name = $("#productName");
      if (name) name.textContent = "Product not found";
      return;
    }
    const col = COLLECTIONS[p.collection];

    document.title = `${p.name} | ${SITE.name}`;
    $("#productName").textContent = p.name;
    $("#productCode").textContent = `${p.code} · ${col.name}`;
    $("#productPurity").textContent = p.purity;
    $("#productWeight").textContent = p.weight;
    $("#productStones").textContent = p.stones || "Plain";
    $("#productDesc").textContent = p.desc;
    $("#productSub").textContent = p.sub;
    $("#productCrumbs").innerHTML = `<a href="collections.html">Collections</a> / <a href="${p.collection}-jewellery.html">${col.name}</a> / <a href="category.html?c=${p.collection}&cat=${enc(p.category)}">${p.category}</a> / ${p.sub}`;

    const wa = $("#productWa");
    if (wa) {
      wa.href = waLink(`Hello ${SITE.name}, I am interested in "${p.name}" (${p.code}). Please share details.`);
      wa.target = "_blank";
      wa.rel = "noopener";
    }

    const related = $("#relatedGrid");
    if (related) {
      related.innerHTML = PRODUCTS.filter((x) => x.collection === p.collection && x.id !== p.id)
        .slice(0, 4)
        .map(productCard)
        .join("");
    }
  }

  function renderGallery() {
    const grid = $("#galleryGrid");
    if (!grid) return;
    grid.innerHTML = Object.values(COLLECTIONS)
      .flatMap((col) =>
        col.categories.map(
          (cat) => `<figure class="gallery-item">
            <div class="ph"><span class="ph-mark">SJ</span><em>${col.short}</em></div>
            <figcaption>${cat.name}</figcaption>
          </figure>`
        )
      )
      .join("");
  }

  /* ---------- boot ---------- */

  document.addEventListener("DOMContentLoaded", () => {
    $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

    initContacts();
    initWa();
    initNav();
    initReveal();

    const page = document.body.dataset.page;
    if (page === "home") renderFeatured();
    if (page === "collection") renderCollection();
    if (page === "category") renderCategory();
    if (page === "product") renderProduct();
    if (page === "gallery") renderGallery();
  });
})();
