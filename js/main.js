document.addEventListener("DOMContentLoaded", () => {
  const initDisclaimer = () => {
    if (sessionStorage.getItem("meghpushpam_disclaimer_agreed") === "true") return;

    const mainScript = document.querySelector('script[src*="/js/main.js"], script[src^="js/main.js"]');
    const logoUrl = mainScript
      ? new URL("../images/MP NEW UPDAETD LOGO.png", mainScript.src).href
      : new URL("images/MP NEW UPDAETD LOGO.png", document.baseURI).href;
    const style = document.createElement("style");
    style.textContent = `
      body.disclaimer-open { overflow: hidden; }
      .disclaimer-overlay {
        position: fixed; inset: 0; z-index: 10000;
        display: grid; place-items: center; padding: 20px;
        background: rgba(3, 12, 31, 0.78); backdrop-filter: blur(8px);
      }
      .disclaimer-modal {
        width: min(720px, calc(100vw - 40px)); max-height: calc(100vh - 40px);
        overflow: hidden; border-radius: 18px; background: #fff;
        box-shadow: 0 24px 70px rgba(0, 0, 0, 0.32);
        color: #26354d;
      }
      .disclaimer-head { padding: 24px 28px 14px; text-align: center; }
      .disclaimer-head img {
        width: 180px; height: 180px; margin: 0 auto 4px;
        object-fit: contain;
      }
      .disclaimer-head h2 {
        margin: 0; color: #06152f; font-family: "Outfit", "Segoe UI", sans-serif;
        font-size: clamp(1.55rem, 4vw, 2.15rem); line-height: 1.15;
      }
      .disclaimer-content {
        max-height: 42vh; overflow-y: auto; padding: 8px 28px 18px;
        border-bottom: 1px solid #e6edf6; line-height: 1.75; font-size: 0.93rem;
      }
      .disclaimer-content p { margin: 0 0 14px; }
      .disclaimer-content p:last-child { margin-bottom: 0; }
      .disclaimer-actions { padding: 16px 28px 22px; }
      .disclaimer-agree {
        display: flex; align-items: flex-start; gap: 10px;
        margin-bottom: 14px; cursor: pointer; font-weight: 800;
      }
      .disclaimer-agree input {
        width: 18px; height: 18px; margin: 3px 0 0; accent-color: #075bff;
        flex: 0 0 auto;
      }
      .disclaimer-button {
        width: 100%; min-height: 48px; border: 0; border-radius: 999px;
        background: #075bff; color: #fff; font-weight: 800; cursor: pointer;
      }
      .disclaimer-button:disabled { background: #cbd5e1; cursor: not-allowed; }
      @media (max-width: 600px) {
        .disclaimer-overlay { padding: 10px; }
        .disclaimer-modal { width: calc(100vw - 20px); max-height: calc(100vh - 20px); }
        .disclaimer-head { padding: 18px 18px 10px; }
        .disclaimer-head img { width: 140px; height: 140px; }
        .disclaimer-content { max-height: 48vh; padding: 8px 18px 14px; }
        .disclaimer-actions { padding: 14px 18px 18px; }
      }
    `;
    document.head.appendChild(style);

    const overlay = document.createElement("div");
    overlay.className = "disclaimer-overlay";
    overlay.setAttribute("role", "presentation");
    overlay.innerHTML = `
      <section class="disclaimer-modal" role="dialog" aria-modal="true" aria-labelledby="disclaimer-title" aria-describedby="disclaimer-description">
        <div class="disclaimer-head">
          <img src="${logoUrl}" alt="Meghpushpam">
          <h2 id="disclaimer-title">Website Disclaimer</h2>
        </div>
        <div class="disclaimer-content" id="disclaimer-description">
          <p>Welcome to Meghpushpam. The information on this website is provided for general wellness education and product awareness. It is intended to help visitors make informed choices and should not be considered medical advice or a substitute for professional consultation.</p>
          <p>Meghpushpam makes reasonable efforts to keep website information accurate and current. However, product details, availability, descriptions and specifications may change. Please confirm all product information, intended use, pricing and availability with an authorised Meghpushpam distributor before making a decision.</p>
          <p>No guarantee or warranty is given regarding uninterrupted access to this website or that the content is free from errors. Meghpushpam is not responsible for decisions made based solely on information displayed here. Individual results may vary.</p>
        </div>
        <div class="disclaimer-actions">
          <label class="disclaimer-agree">
            <input type="checkbox" id="disclaimer-agree-checkbox">
            <span>I have read and agree to the disclaimer.</span>
          </label>
          <button type="button" class="disclaimer-button" id="disclaimer-agree-button" disabled>I Agree</button>
        </div>
      </section>
    `;
    document.body.appendChild(overlay);
    document.body.classList.add("disclaimer-open");

    const logoImage = overlay.querySelector(".disclaimer-head img");
    logoImage.addEventListener("error", () => {
      logoImage.src = mainScript
        ? new URL("../images/logo.png", mainScript.src).href
        : new URL("images/logo.png", document.baseURI).href;
    });

    const checkbox = overlay.querySelector("#disclaimer-agree-checkbox");
    const button = overlay.querySelector("#disclaimer-agree-button");
    checkbox.addEventListener("change", () => {
      button.disabled = !checkbox.checked;
    });
    button.addEventListener("click", () => {
      if (!checkbox.checked) return;
      sessionStorage.setItem("meghpushpam_disclaimer_agreed", "true");
      overlay.remove();
      style.remove();
      document.body.classList.remove("disclaimer-open");
    });
  };

  initDisclaimer();

  const productDetails = {
    "leveluk-jr-iv.html": {
      id: "leveluk-jr-iv",
      summary: "A compact, four-plate water ionizer designed with lower power use in mind.",
      overview: "The LEVELUK Jr IV is a compact water ionizer with four solid platinum-coated titanium electrode plates. Enagic describes it as a lower-power model suited to singles or couples.",
      highlights: [
        ["Four electrode plates", "Solid platinum-coated titanium plates form the electrolysis chamber."],
        ["Compact model", "A smaller model in the LEVELUK range, described for singles or couples."],
        ["Lower power use", "Listed at approximately 160 W."]
      ],
      specifications: [
        ["Category", "Water ionizer"],
        ["Electrode plates", "4 solid platinum-coated titanium plates"],
        ["Electrode plate size", "135 × 75 mm"],
        ["Water output", "4 water types"],
        ["pH range", "2.5–11.5"],
        ["Negative ORP", "Approx. −450 mV"],
        ["Power consumption", "Approx. 160 W"],
        ["Weight", "Approx. 5.3 kg"],
        ["Dimensions (W × H × D)", "264 × 338 × 171 mm"],
        ["Production rate", "Kangen water: 3.0–4.9 L/min; acidic water: 0.2–1.9 L/min; strong acidic water: 0.3–0.7 L/min"]
      ]
    },
    "leveluk-k8.html": {
      id: "leveluk-k8",
      summary: "An eight-plate water ionizer with multi-voltage power and display/audio support in eight languages.",
      overview: "The LEVELUK K8 is Enagic's eight-plate water ionizer, with a multi-voltage power supply and display/audio support in eight languages.",
      highlights: [
        ["Eight-plate chamber", "Eight platinum-dipped titanium electrode plates."],
        ["Multi-voltage power", "100–240 V AC supply for compatible regions."],
        ["Eight-language support", "Display and audio support in eight languages."]
      ],
      specifications: [
        ["Category", "Water ionizer"],
        ["Electrode plates", "8 platinum-dipped titanium plates"],
        ["Display and audio", "8 languages"],
        ["Water types", "5 selectable water types"],
        ["Power supply", "100–240 V AC multi-voltage"],
        ["Power consumption", "Approx. 230 W at maximum electrolysis"]
      ]
    },
    "leveluk-sd-501.html": {
      id: "leveluk-sd-501",
      summary: "A continuous-flow ionizer family; the SD501DX listing features seven titanium plates and eight-language audio.",
      overview: "The SD501 family provides continuous electrolysis and five selectable water types. Enagic's India product listing describes the SD501DX with seven titanium plates and audio notifications in eight languages.",
      highlights: [
        ["Five water types", "Includes Strong Kangen, Kangen, Neutral/Clean, Beauty and Strong Acidic selections."],
        ["SD501DX plates", "The India product listing describes seven titanium plates."],
        ["Built-in chamber", "Continuous electrolysis with a built-in electrolysis chamber."]
      ],
      specifications: [
        ["Category", "Water ionizer"],
        ["Electrode plates", "7 titanium plates (SD501DX listing)"],
        ["Audio notifications", "8 languages (SD501DX listing)"],
        ["Water types", "Strong Kangen, Kangen, Neutral/Clean, Beauty and Strong Acidic"],
        ["Electrolysis chamber", "Built-in"],
        ["Cleaning", "Automatic cleaning system"]
      ]
    },
    "leveluk-sd-501-platinum.html": {
      id: "leveluk-sd-501-platinum",
      summary: "The seven-plate SD501 Platinum includes display and audio support in five languages.",
      overview: "The SD501 Platinum is the five-language SD501 model. Enagic's comparison information lists seven electrode plates and the five familiar selectable water types.",
      highlights: [
        ["Seven electrode plates", "Platinum-coated titanium electrode plates."],
        ["Five-language support", "English, German, French, Italian and Spanish."],
        ["Automatic cleaning", "Automatic cleaning system listed in the product comparison."]
      ],
      specifications: [
        ["Category", "Water ionizer"],
        ["Electrode plates", "7 platinum-coated titanium plates"],
        ["Display and audio", "5 languages: English, German, French, Italian and Spanish"],
        ["Water types", "5 selectable water types"],
        ["Power consumption", "Approx. 230 W at maximum electrolysis"],
        ["Cleaning", "Automatic cleaning system"]
      ]
    },
    "leveluk-super-501.html": {
      id: "leveluk-super-501",
      summary: "A higher-capacity home model with a dual plate configuration and twin-hose system.",
      overview: "The LEVELUK Super 501 is designed for heavier household use. Enagic lists a dual-plate configuration, twin hoses, an electrolysis-enhancer tank and a water-pressure regulating function.",
      highlights: [
        ["Dual plate configuration", "Listed with 7-plate and 5-plate configurations."],
        ["Twin-hose system", "Separate hose arrangement for its water outputs."],
        ["Built-in enhancer tank", "Includes a built-in electrolysis-enhancer tank."]
      ],
      specifications: [
        ["Category", "Water ionizer"],
        ["Electrode plates", "7-plate and 5-plate configuration"],
        ["Water types", "5 selectable water types"],
        ["Water connection", "Twin-hose system"],
        ["Enhancer", "Built-in electrolysis-enhancer tank"],
        ["Power consumption", "Approx. 200 W"]
      ]
    },
    "anespa-dx.html": {
      id: "anespa-dx",
      summary: "A mineral-ion bathing and shower system with a dual-cartridge design.",
      overview: "ANESPA DX is a mineral-ion bathing and shower system. Enagic describes its dual-cartridge design as removing chlorine from bath and shower water and adding mineral ingredients.",
      highlights: [
        ["Bath and shower use", "Designed to provide mineral-ion water for bathing and showering."],
        ["Dual-cartridge system", "Uses two cartridges in the system."],
        ["Mineral ingredients", "Manufacturer information describes a blend of hot-spring ingredients and minerals."]
      ],
      specifications: [
        ["Category", "Mineral-ion bath and shower system"],
        ["Water output", "Mineral-ion water"],
        ["Cartridge system", "Dual cartridge"],
        ["Water flow", "Approx. 4 gallons per minute"],
        ["Connection", "Adapter set"],
        ["Electrode plates", "Not applicable"]
      ]
    }
  };
  const productPage = productDetails[window.location.pathname.split("/").pop()];
  if (productPage) {
    const overview = document.querySelector(".section .container.grid-2 > div p");
    const summary = document.querySelector(".detail-copy > p");
    const specTable = document.querySelector(".spec-table");
    if (overview) overview.textContent = productPage.overview;
    if (summary) summary.textContent = productPage.summary;
    if (specTable) {
      let productRecords = [];
      try {
        productRecords = JSON.parse(localStorage.getItem("meghpushpam_products") || "[]");
      } catch (error) {
        console.error("Could not load saved product specifications.", error);
      }
      const savedProduct = Array.isArray(productRecords) ? productRecords.find(item => item && item.id === productPage.id) : null;
      if (summary && typeof savedProduct?.description === "string" && savedProduct.description.trim()) {
        summary.textContent = savedProduct.description;
      }
      const savedSpecifications = Array.isArray(savedProduct?.specifications)
        ? savedProduct.specifications.filter(item => Array.isArray(item) && typeof item[0] === "string" && typeof item[1] === "string" && item[0].trim() && item[1].trim())
        : [];
      const specifications = savedSpecifications.length ? savedSpecifications : productPage.specifications;
      const escapeProductText = value => String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[char]);
      specTable.innerHTML = `<caption>Product specifications</caption><tbody>${specifications.map(([label, value]) => `<tr><th scope="row">${escapeProductText(label)}</th><td>${escapeProductText(value)}</td></tr>`).join("")}</tbody>`;
      specTable.closest("section.section")?.classList.add("product-specifications-section");
      const sourceNote = document.createElement("p");
      sourceNote.className = "product-spec-source";
      sourceNote.innerHTML = 'This specification table is maintained by Meghpushpam using manufacturer product information. Details may vary by model or region; confirm current information with an authorised distributor. <a href="https://enagic.co.in/products-3/" target="_blank" rel="noopener noreferrer">Manufacturer product information</a> · <a href="https://enagic.co.in/compare-machines/" target="_blank" rel="noopener noreferrer">Compare machines</a>.';
      specTable.insertAdjacentElement("afterend", sourceNote);

      const highlightsSection = document.createElement("section");
      highlightsSection.className = "section section-light product-highlights";
      highlightsSection.innerHTML = `<div class="container"><div class="section-heading"><span class="eyebrow">Product details</span><h2>Designed for everyday use</h2><p>${escapeProductText(productPage.overview)}</p></div><div class="product-highlight-grid">${productPage.highlights.map(([title, text]) => `<article class="feature-card"><span class="water-property-number">+</span><h3>${escapeProductText(title)}</h3><p>${escapeProductText(text)}</p></article>`).join("")}</div></div>`;
      specTable.closest("section.section")?.insertAdjacentElement("afterend", highlightsSection);
    }
  }

  const customProductId = new URLSearchParams(window.location.search).get("id");
  if (customProductId && document.querySelector("#detailName")) {
    try {
      const savedProducts = JSON.parse(localStorage.getItem("meghpushpam_products") || "[]");
      const product = Array.isArray(savedProducts) ? savedProducts.find(item => item && item.id === customProductId) : null;
      if (product) {
        const detailName = document.querySelector("#detailName");
        const detailDescription = document.querySelector("#detailDescription");
        const detailOverview = document.querySelector("#detailOverview");
        const detailCategory = document.querySelector("#detailCategory");
        const detailImage = document.querySelector("#detailImage");
        const specTable = document.querySelector(".spec-table");
        const description = String(product.description || "Product information is available from Meghpushpam.");
        const specifications = Array.isArray(product.specifications)
          ? product.specifications.filter(item => Array.isArray(item) && typeof item[0] === "string" && typeof item[1] === "string" && item[0].trim() && item[1].trim())
          : [];
        detailName.textContent = product.name || "Product";
        document.title = `${product.name || "Product"} | Meghpushpam`;
        detailDescription.textContent = description;
        detailOverview.textContent = description;
        detailCategory.textContent = product.category || "Product";
        detailImage.src = product.image || "images/logo.png";
        detailImage.alt = product.name || "Meghpushpam product";
        if (specTable) {
          const productRows = [["Category", product.category || "Product"], ...specifications];
          if (!specifications.length) productRows.push(["Specifications", "Ask Meghpushpam for current product specifications."]);
          const escapeProductText = value => String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[char]);
          specTable.innerHTML = `<caption>Product specifications</caption><tbody>${productRows.map(([label, value]) => `<tr><th scope="row">${escapeProductText(label)}</th><td>${escapeProductText(value)}</td></tr>`).join("")}</tbody>`;
          const section = specTable.closest("section.section");
          section?.classList.add("product-specifications-section");
          const note = document.createElement("p");
          note.className = "product-spec-source";
          note.textContent = "Product details and specifications are managed by Meghpushpam. Confirm current information with a distributor before purchase.";
          specTable.insertAdjacentElement("afterend", note);
          const detailsSection = document.createElement("section");
          detailsSection.className = "section section-light product-highlights";
          detailsSection.innerHTML = `<div class="container"><div class="section-heading"><span class="eyebrow">Product details</span><h2>More about ${escapeProductText(product.name || "this product")}</h2><p>${escapeProductText(description)}</p></div></div>`;
          section?.insertAdjacentElement("afterend", detailsSection);
        }
      }
    } catch (error) {
      console.error("Could not load the requested product from saved website content.", error);
    }
  }

  const distributorPhones = {
    // Add each distributor's referral ID and WhatsApp number here.
  };
  const params = new URLSearchParams(window.location.search);
  const referralId = (params.get("ref") || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const referralPhone = String(distributorPhones[referralId] || "").replace(/\D/g, "");
  const preserveReferralLinks = () => {
    if (!referralId) return;
    document.querySelectorAll('a[href]').forEach(link => {
      const target = new URL(link.href, window.location.href);
      if (target.origin === window.location.origin && !target.searchParams.has("ref")) {
        target.searchParams.set("ref", referralId);
        link.href = target.href;
      }
    });
  };
  preserveReferralLinks();
  document.querySelectorAll("[data-demo-cta]").forEach(link => {
    if (referralPhone.length >= 10 && referralPhone.length <= 15) {
      const text = encodeURIComponent(`Hi, I would like to book a free water demo.${referralId ? ` I was referred by ${referralId}.` : ""}`);
      link.href = `https://wa.me/${referralPhone}?text=${text}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });
  const enquiryType = document.querySelector("#demo-form select[name='type']");
  if (enquiryType) {
    if (params.get("type") === "demo") enquiryType.value = "Free water demo";
    if (params.get("type") === "dtm") enquiryType.value = "Distributor Training Meeting";
    const product = params.get("product");
    if (product) {
      enquiryType.value = "Product enquiry";
      const subject = document.querySelector("#demo-form [name='subject']");
      if (subject) subject.value = `Product enquiry: ${product}`;
    }
  }

  try {
    const settings = JSON.parse(localStorage.getItem("meghpushpam_settings") || "{}");
    if (settings.heroTitle) {
      const title = document.querySelector("[data-site-hero-title]");
      if (title) title.innerHTML = settings.heroTitle;
    }
    if (settings.heroText) {
      const text = document.querySelector("[data-site-hero-text]");
      if (text) text.textContent = settings.heroText;
    }
    if (settings.contactEmail) {
      document.querySelectorAll("[data-site-email]").forEach(el => el.textContent = settings.contactEmail);
    }
    const content = JSON.parse(localStorage.getItem("meghpushpam_content") || "{}");
    if (content.brandTagline) document.querySelectorAll("[data-site-tagline]").forEach(el => el.textContent = content.brandTagline);
    if (content.publicPhone) document.querySelectorAll("[data-site-phone]").forEach(el => el.textContent = content.publicPhone);
    if (content.brandDescription) document.querySelectorAll("[data-site-brand-description]").forEach(el => el.textContent = content.brandDescription);
    if (content.footerText) document.querySelectorAll("[data-site-footer]").forEach(el => el.textContent = content.footerText);
  } catch (_) {}

  
  try {
    const pages = JSON.parse(localStorage.getItem("meghpushpam_pages") || "{}");
    const key = window.location.pathname.split("/").pop() || "index.html";
    const page = pages[key];
    if (page) {
      const heroTitle = document.querySelector(".page-hero h1");
      const heroSubtitle = document.querySelector(".page-hero p");
      if (heroTitle && page.title) heroTitle.textContent = page.title;
      if (heroSubtitle && page.subtitle) heroSubtitle.textContent = page.subtitle;
      if (page.title) document.title = `${page.title} | Meghpushpam`;
    }
  } catch (_) {}

  try {
    const distributorContent = JSON.parse(localStorage.getItem("meghpushpam_distributor") || "{}");
    Object.entries(distributorContent).forEach(([key, value]) => {
      const element = document.querySelector(`[data-distributor="${key}"]`);
      if (element && typeof value === "string") element.textContent = value;
    });
  } catch (error) {
    console.error("Could not load distributor page content.", error);
  }
  window.addEventListener("storage", event => {
    if (event.key !== "meghpushpam_distributor") return;
    try {
      const updatedContent = JSON.parse(event.newValue || "{}");
      Object.entries(updatedContent).forEach(([key, value]) => {
        const element = document.querySelector(`[data-distributor="${key}"]`);
        if (element && typeof value === "string") element.textContent = value;
      });
    } catch (error) {
      console.error("Could not update distributor page content.", error);
    }
  });

  const heroTitle = document.querySelector("[data-site-hero-title]");
  const heroText = document.querySelector("[data-site-hero-text]");
  const heroImage = document.querySelector(".hero-visual > img");
  if (heroTitle && heroText && heroImage && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let settings = {};
    try { settings = JSON.parse(localStorage.getItem("meghpushpam_settings") || "{}"); } catch (_) {}
    const slides = [
      {
        title: settings.heroTitle || "Live well, <span>Grow wealth. Go worldwide</span>",
        text: settings.heroText || "Explore a thoughtful world of wellness, innovative lifestyle solutions, and meaningful opportunities with Meghpushpam.",
        image: "images/banner-img5.png",
        alt: "Meghpushpam LEVELUK K8 wellness solution"
      },
      {
        title: "Live well, <span>Grow wealth. Go worldwide</span>",
        text: "Learn about hydration, balanced living, and practical choices that fit naturally into your everyday routine.",
        image: "images/banner-img3.png",
        alt: "LeveLuk SD 501 water ionizer"
      }
    ];
    let slideIndex = 0;
    window.setInterval(() => {
      slideIndex = (slideIndex + 1) % slides.length;
      const slide = slides[slideIndex];
      heroTitle.classList.add("hero-switch");
      heroText.classList.add("hero-switch");
      heroImage.classList.add("hero-switch");
      window.setTimeout(() => {
        heroTitle.innerHTML = slide.title;
        heroText.textContent = slide.text;
        heroImage.src = slide.image;
        heroImage.alt = slide.alt;
      }, 220);
      window.setTimeout(() => {
        heroTitle.classList.remove("hero-switch");
        heroText.classList.remove("hero-switch");
        heroImage.classList.remove("hero-switch");
      }, 520);
    }, 5200);
  }

  const header = document.querySelector(".header");
  const progress = document.querySelector(".progress");
  const backTop = document.querySelector(".back-top");
  const menuToggle = document.querySelector(".menu-toggle");
  const navList = document.querySelector(".nav-list");
  if (navList) {
    const path = window.location.pathname.replace(/\\/g, "/");
    const inSubfolder = /\/(products|blog)\//.test(path);
    if (inSubfolder && header) header.classList.add("inner-header");
    const prefix = inSubfolder ? "../" : "";
    const active = path.split("/").pop() || "index.html";
    const inProducts = active === "products.html" || (inSubfolder && path.includes("/products/"));
    const inOpportunity = active === "opportunity.html";
    const inDistributor = active === "distributor.html";
    navList.innerHTML = `
      <li><a class="nav-link${active === "index.html" ? " active" : ""}" href="${prefix}index.html">Home</a></li>
      <li><a class="nav-link${active === "about.html" ? " active" : ""}" href="${prefix}about.html">About</a></li>
      <li class="nav-item has-dropdown products-dropdown">
        <a class="nav-link${inProducts ? " active" : ""}" href="${prefix}products.html">Products <span class="dropdown-arrow" aria-hidden="true">⌄</span></a>
        <div class="dropdown products-menu">
          <span class="dropdown-label">Featured products</span>
          <a href="${prefix}products/leveluk-k8.html"><span>01</span><strong>Ionized Water Filtration</strong></a>
          <a href="${prefix}products/anespa-dx.html"><span>02</span><strong>Bathing</strong></a>
          <a href="${prefix}products.html"><span>03</span><strong>EMF Harmonizer</strong></a>
          <a class="dropdown-featured" href="${prefix}products.html">
            <span class="dropdown-featured-icon">MP</span>
            <span><strong>Explore the Collection</strong><small>View all Meghpushpam products</small></span>
          </a>
        </div>
      </li>
      <li><a class="nav-link${active === "wellness.html" ? " active" : ""}" href="${prefix}wellness.html">Wellness Academy</a></li>
      <li><a class="nav-link${inOpportunity ? " active" : ""}" href="${prefix}opportunity.html">Business Opportunity</a></li>
      <li><a class="nav-link${inDistributor ? " active" : ""}" href="${prefix}distributor.html">Distributor</a></li>
      <li><a class="nav-link nav-cta" href="${prefix}contact.html">Get in Touch</a></li>`;
  }

  const footer = document.querySelector(".footer");
  if (footer) {
    const path = window.location.pathname.replace(/\\/g, "/");
    const inSubfolder = /\/(products|blog)\//.test(path);
    const prefix = inSubfolder ? "../" : "";
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <img src="${prefix}images/logo.png" alt="Meghpushpam">
            <p><strong style="color:white" data-site-tagline>WELLNESS. WEALTH. WORLDWIDE.</strong></p>
            <p data-site-brand-description>A brand experience focused on education, balanced living and responsible opportunity.</p>
          </div>
          <div><h3>Explore</h3><div class="footer-links"><a href="${prefix}about.html">About Us</a><a href="${prefix}company.html">Our Company</a><a href="${prefix}opportunity.html">Opportunities</a><a href="${prefix}team.html">Our Team</a></div></div>
          <div><h3>Resources</h3><div class="footer-links"><a href="${prefix}products.html">Products</a><a href="${prefix}wellness.html">Wellness</a><a href="${prefix}news.html">News &amp; Blog</a><a href="${prefix}faq.html">FAQ</a></div></div>
          <div><h3>Stay Connected</h3><p data-site-footer>Receive thoughtful updates and editorial news.</p><form class="newsletter" data-newsletter><input type="email" aria-label="Email address" placeholder="Email address" required><button type="submit" aria-label="Subscribe">→</button></form><div class="footer-links" style="margin-top:15px"><a href="${prefix}contact.html">Contact Us</a><a href="${prefix}privacy-policy.html">Privacy Policy</a><a href="${prefix}terms.html">Terms &amp; Conditions</a></div></div>
        </div>
        <div class="footer-bottom"><span>© 2026 Meghpushpam. All rights reserved.</span><span>Website content should be reviewed before publication.</span></div>
      </div>`;
    try {
      const content = JSON.parse(localStorage.getItem("meghpushpam_content") || "{}");
      if (content.brandTagline) footer.querySelectorAll("[data-site-tagline]").forEach(el => el.textContent = content.brandTagline);
      if (content.brandDescription) footer.querySelectorAll("[data-site-brand-description]").forEach(el => el.textContent = content.brandDescription);
      if (content.footerText) footer.querySelectorAll("[data-site-footer]").forEach(el => el.textContent = content.footerText);
    } catch (_) {}
  }

  const updateScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 40);
    if (backTop) backTop.classList.toggle("show", y > 600);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
    }
  };
  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  if (menuToggle && navList) {
    menuToggle.addEventListener("click", () => {
      const open = navList.classList.toggle("open");
      document.body.classList.toggle("menu-open", open);
      menuToggle.textContent = open ? "×" : "☰";
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
  }
  document.querySelectorAll(".has-dropdown > .nav-link").forEach(link => {
    link.addEventListener("click", event => {
      if (window.innerWidth <= 1050) {
        event.preventEvent?.();
        event.preventDefault();
        link.parentElement.classList.toggle("open");
      }
    });
  });
  document.querySelectorAll(".nav-list a").forEach(link => {
    link.addEventListener("click", () => {
      navList?.classList.remove("open");
      document.body.classList.remove("menu-open");
      if (menuToggle) {
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-label", "Open navigation");
      }
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });
  document.querySelectorAll(".back-top").forEach(button => button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" })));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  document.querySelectorAll(".faq-question").forEach(button => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const open = item.classList.toggle("open");
      button.setAttribute("aria-expanded", String(open));
    });
  });

  document.querySelectorAll("[data-water-tab]").forEach((tab, index, tabs) => {
    tab.addEventListener("click", () => {
      const panel = document.querySelector("#water-panel");
      if (!panel) return;
      tabs.forEach(item => item.setAttribute("aria-selected", String(item === tab)));
      const title = panel.querySelector("[data-water-type-title]");
      const ph = panel.querySelector("[data-water-type-ph]");
      const pHValue = tab.textContent.match(/[\d.]+(?:–[\d.]+)?$/);
      if (title) title.textContent = tab.dataset.waterTab;
      if (ph) ph.textContent = `pH ${pHValue ? pHValue[0] : ""}`.trim();
      panel.setAttribute("aria-labelledby", tab.id);
    });
    tab.addEventListener("keydown", event => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const next = tabs[(index + direction + tabs.length) % tabs.length];
      next.focus();
      next.click();
    });
  });

  const articleGrid = document.querySelector(".article-grid");
  if (articleGrid) {
    try {
      const articles = JSON.parse(localStorage.getItem("meghpushpam_articles") || "[]");
      if (articles.length) {
        articleGrid.insertAdjacentHTML("beforeend", articles.map(article => `
          <article class="article-card reveal">
            <img src="${article.image||"images/img-1.png"}" alt="${String(article.title||"Article").replace(/"/g,"&quot;")}">
            <div class="article-content"><span class="product-category">${String(article.category||"Article")}</span><h3>${String(article.title||"Untitled")}</h3><p>${String(article.summary||"Editorial article.")}</p><a class="btn btn-blue-outline" href="news.html">Read More</a></div>
          </article>
        `).join(""));
      }
    } catch (_) {}
  }

  const productGrid = document.querySelector(".product-grid");
  if (productGrid) {
    try {
      const storedProducts = JSON.parse(localStorage.getItem("meghpushpam_products") || "null");
      if (storedProducts && Array.isArray(storedProducts)) {
        const productsToDisplay = storedProducts.slice();
        const sd501 = productsToDisplay.find(product => product.id === "leveluk-sd-501");
        if (sd501 && sd501.name === "LEVELUK SD 501") {
          sd501.name = "LeveLuk SD 501 / SD 501dx";
          sd501.description = "Explore the SD 501 model range and its available product information.";
        }
        if (!productsToDisplay.some(product => product.id === "emguarde" || String(product.name || "").toLowerCase() === "emguarde")) {
          productsToDisplay.push({
            id: "emguarde",
            name: "emGuarde",
            category: "Wellness",
            description: "Ask a distributor for product information about emGuarde.",
            image: "images/banner-img8.png",
            link: "contact.html?product=emGuarde"
          });
        }
        if (productsToDisplay.length !== storedProducts.length || productsToDisplay.some((product, index) => product.name !== storedProducts[index]?.name)) {
          localStorage.setItem("meghpushpam_products", JSON.stringify(productsToDisplay));
        }
        productGrid.innerHTML = productsToDisplay.map(product => `
          <article class="product-card" data-category="${String(product.category||"").toLowerCase().replace(/[^a-z0-9]+/g,"-")}" data-name="${String(product.name||"").replace(/"/g,"&quot;")}">
            <a class="product-image" href="${product.link || "product.html"}"><img src="${product.image || "images/logo.png"}" alt="${String(product.name||"Product").replace(/"/g,"&quot;")}"></a>
            <div class="product-info"><span class="product-category">${String(product.category||"Product")}</span><h3>${String(product.name||"Unnamed Product")}</h3><p>${String(product.description||"Product information available on request.")}</p><a class="btn btn-blue-outline" href="${product.link || "product.html"}">View Details</a></div>
          </article>
        `).join("");
      }
    } catch (_) {}
    const search = document.querySelector("[data-product-search]");
    const filter = document.querySelector("[data-product-filter]");
    const sort = document.querySelector("[data-product-sort]");
    const applyProducts = () => {
      const cards = [...productGrid.querySelectorAll(".product-card")];
      const term = (search?.value || "").toLowerCase();
      const category = filter?.value || "all";
      cards.forEach(card => {
        const matchesSearch = card.textContent.toLowerCase().includes(term);
        const matchesCategory = category === "all" || card.dataset.category === category;
        card.style.display = matchesSearch && matchesCategory ? "" : "none";
      });
      if (sort?.value === "name") {
        cards.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name)).forEach(card => productGrid.appendChild(card));
      }
    };
    [search, filter, sort].forEach(control => control?.addEventListener("input", applyProducts));
  }

  document.querySelectorAll("[data-validate-form]").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const message = form.querySelector(".form-message");
      if (!form.checkValidity()) {
        form.reportValidity();
        if (message) {
          message.className = "form-message error";
          message.textContent = "Please complete the required fields before submitting.";
        }
        return;
      }
      if (form.hasAttribute("data-whatsapp-enquiry")) {
        if (referralPhone.length < 10 || referralPhone.length > 15) {
          if (message) {
            message.className = "form-message error";
            message.textContent = referralId
              ? `WhatsApp contact details are not configured for referral "${referralId}". Please contact the website owner.`
              : "Use your distributor's personal referral link to send this demo request directly on WhatsApp.";
          }
          return;
        }
        const values = Object.fromEntries(new FormData(form).entries());
        const messageText = [
          "Free water demo enquiry",
          `Name: ${values.name || ""}`,
          `Email: ${values.email || ""}`,
          `Phone: ${values.phone || ""}`,
          `Enquiry: ${values.type || ""}`,
          `Message: ${values.message || ""}`,
          `Referral: ${referralId}`
        ].join("\n");
        window.location.href = `https://wa.me/${referralPhone}?text=${encodeURIComponent(messageText)}`;
        return;
      }
      if (message) {
        message.className = "form-message success";
        message.textContent = "Thank you. This demo form is ready for integration with a secure backend or form service.";
        try {
          const submissions = JSON.parse(localStorage.getItem("meghpushpam_enquiries") || "[]");
          const data = Object.fromEntries(new FormData(form).entries());
          submissions.unshift({ id: Date.now(), createdAt: new Date().toISOString(), ...data });
          localStorage.setItem("meghpushpam_enquiries", JSON.stringify(submissions));
        } catch (_) {}
      }
      form.reset();
    });
  });

  document.querySelectorAll("[data-newsletter]").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventEvent?.();
      event.preventDefault();
      const input = form.querySelector("input[type=email]");
      if (!input.checkValidity()) {
        input.reportValidity();
        return;
      }
      try {
        const subscribers = JSON.parse(localStorage.getItem("meghpushpam_subscribers") || "[]");
        subscribers.unshift({ id: Date.now(), email: input.value, createdAt: new Date().toISOString() });
        localStorage.setItem("meghpushpam_subscribers", JSON.stringify(subscribers));
      } catch (_) {}
      input.value = "";
      input.placeholder = "Thank you - integration required";
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const id = link.getAttribute("href");
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          event.preventDefault();
          target.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });
  preserveReferralLinks();
});
