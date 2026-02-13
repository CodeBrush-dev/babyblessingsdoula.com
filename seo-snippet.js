// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.babyblessingsdoula.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.babyblessingsdoula.com/","title_tag":"Doula Services Santa Barbara | Baby Blessings Doula","meta_description":"Birth Doula and Postpartum Doula Santa Barbara with compassionate pregnancy support, emotional care, and breastfeeding guidance for families."},{"page_url":"https://www.babyblessingsdoula.com/home","title_tag":"Birth Doula Santa Barbara Support | Baby Blessings","meta_description":"Experienced birth and postpartum doula in Santa Barbara offering emotional support, maternal care, and breastfeeding guidance for your motherhood journey."},{"page_url":"https://www.babyblessingsdoula.com/services-1","title_tag":"Doula Services Santa Barbara | Birth & Postpartum Care","meta_description":"Comprehensive doula services in Santa Barbara: birth doula, postpartum doula, lactation support, childbirth and newborn care education for growing families."},{"page_url":"https://www.babyblessingsdoula.com/services","title_tag":"Birth & Postpartum Doula Santa Barbara | Pricing","meta_description":"Transparent pricing for birth doula, postpartum doula, and lactation support in Santa Barbara, tailored packages for pregnancy and postpartum care."},{"page_url":"https://www.babyblessingsdoula.com/testimonials-faq-s","title_tag":"Emotional Support Doula Santa Barbara | Reviews","meta_description":"Read client testimonials for birth and postpartum doula services in Santa Barbara, highlighting emotional support, maternal care, and newborn guidance."},{"page_url":"https://www.babyblessingsdoula.com/contact-3","title_tag":"Doula Services Santa Barbara | Contact Pamela","meta_description":"Contact Baby Blessings for birth doula, postpartum doula, and lactation support in Santa Barbara. Compassionate pregnancy, maternal, and breastfeeding care."}],"keywords":["Birth Doula Santa Barbara","Postpartum Doula Santa Barbara","Lactation Support Santa Barbara","Doula Services Santa Barbara","Pregnancy Support Santa Barbara","Childbirth Education Santa Barbara","Newborn Care Education Santa Barbara","Emotional Support Doula Santa Barbara","Breastfeeding Guidance Santa Barbara","Maternal Care Santa Barbara"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.babyblessingsdoula.com/#localbusiness",
  "name": "Baby Blessings Doula & Lactation Specialist LLC",
  "url": "https://www.babyblessingsdoula.com/",
  "description": "Baby Blessings Doula & Lactation Specialist LLC provides comprehensive nurturing support to individuals and families during the prenatal, childbirth, and postpartum periods in Santa Barbara County, including birth doula care, postpartum doula support, and lactation consulting.",
  "image": [
    "https://static.wixstatic.com/media/95f9f5_fee1aad8ed8f403d81e46336fd173852~mv2.png/v1/fill/w_114,h_144,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/95f9f5_fee1aad8ed8f403d81e46336fd173852~mv2.png",
    "https://static.wixstatic.com/media/95f9f5_8a9ca83d5ee7459f9e557f06dcb1e7d5~mv2.jpg/v1/fill/w_114,h_138,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/95f9f5_8a9ca83d5ee7459f9e557f06dcb1e7d5~mv2.jpg",
    "https://static.wixstatic.com/media/95f9f5_f49a9bba8da24478aff7b15fcfa989c0~mv2.jpeg/v1/crop/x_648,y_0,w_2038,h_2790/fill/w_327,h_448,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_3773.jpeg"
  ],
  "logo": "https://static.wixstatic.com/media/95f9f5_fee1aad8ed8f403d81e46336fd173852~mv2.png/v1/fill/w_114,h_144,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/95f9f5_fee1aad8ed8f403d81e46336fd173852~mv2.png",
  "telephone": "+1-805-455-5353",
  "email": "pamela@babyblessingsdoula.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "3905 State St. Ste 7-256",
    "addressLocality": "Santa Barbara",
    "addressRegion": "CA",
    "postalCode": "93105",
    "addressCountry": "US"
  },
  "areaServed": {
    "@type": "AdministrativeArea",
    "name": "Santa Barbara County"
  },
  "founder": {
    "@type": "Person",
    "name": "Pamela",
    "description": "Pamela is a DONA-trained Birth/Postpartum Doula, certified Lactation Specialist, and nurse with over three decades of experience who has attended over 160 childbirths and supported many families through their postpartum journey in Santa Barbara, CA."
  },
  "sameAs": [
    "https://www.facebook.com",
    "https://www.instagram.com"
  ],
  "priceRange": "$$",
  "slogan": "Nurturing support through pregnancy, birth, and beyond.",
  "knowsAbout": [
    "birth doula",
    "postpartum doula",
    "lactation specialist",
    "breastfeeding support",
    "prenatal support",
    "newborn care",
    "postpartum recovery"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Doula and Lactation Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "Standard Birth Doula Package",
        "price": "1950",
        "priceCurrency": "USD",
        "category": "Birth Doula Service",
        "description": "Includes 2 prenatal visits, 24/7 on-call support from 37 weeks, continuous labor and birth support, initial breastfeeding support after delivery, and 1-2 postpartum visits within 2 weeks."
      },
      {
        "@type": "Offer",
        "name": "Deluxe Birth Doula Package",
        "price": "2300",
        "priceCurrency": "USD",
        "category": "Birth Doula Service",
        "description": "Includes the Standard Birth Doula Package plus 12 hours of daytime postpartum support at a discounted value."
      },
      {
        "@type": "Offer",
        "name": "VIP Birth Doula Package",
        "price": "2950",
        "priceCurrency": "USD",
        "category": "Birth Doula Service",
        "description": "Includes the Standard Birth Doula Package plus 24 hours of overnight postpartum support at a discounted value."
      },
      {
        "@type": "Offer",
        "name": "Lactation Consultation",
        "price": "55",
        "priceCurrency": "USD",
        "category": "Lactation Service",
        "description": "Lactation consultation charged per hour, including initial in-home or virtual consultation, latch and positioning guidance, baby weight checks for in-person visits, customized feeding plans, and breast pump flange measurement and pump use tutorials."
      },
      {
        "@type": "Offer",
        "name": "Postpartum Daytime Doula Support",
        "price": "45",
        "priceCurrency": "USD",
        "category": "Postpartum Doula Service",
        "description": "Daytime postpartum doula support at an hourly rate, with standard 4-hour visits and sessions ranging from 4 to 8 hours depending on family needs."
      },
      {
        "@type": "Offer",
        "name": "Postpartum Overnight Doula Support",
        "price": "50",
        "priceCurrency": "USD",
        "category": "Postpartum Doula Service",
        "description": "Overnight postpartum doula support at an hourly rate, with standard 8-hour night visits and sessions ranging from 8 to 12 hours depending on family needs."
      }
    ]
  },
  "review": {
    "@type": "Review",
    "author": {
      "@type": "Person",
      "name": "Melanie R."
    },
    "reviewBody": "When we had our daughter, upon arriving at the hospital, I was extremely anxious. As soon as Pamela joined us, I immediately felt calm and at ease. She was awesome throughout the entire process! I couldn’t have asked for more. We also hired her as our postpartum doula after our baby was born, which was a lifesaver during these first few weeks of “sleepless” nights!",
    "itemReviewed": {
      "@id": "https://www.babyblessingsdoula.com/#localbusiness"
    }
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
