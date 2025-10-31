// src/lib/analytics.js

// =========================
// FACEBOOK PIXEL SETUP
// =========================
const PIXEL_ID = import.meta.env.VITE_PIXEL_ID || "";
const GA_ID = import.meta.env.VITE_GA_ID || "";

function loadFacebookPixel() {
  if (!PIXEL_ID || window.fbq) return;
  !(function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = !0;
    n.version = "2.0";
    n.queue = [];
    t = b.createElement(e);
    t.async = !0;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");

  window.fbq("init", PIXEL_ID);
  window.fbq("consent", "grant");
  window.fbq("track", "PageView");
}

export function trackFbEvent(eventName, params = {}) {
  if (!window.fbq) loadFacebookPixel();
  try {
    window.fbq("track", eventName, params);
  } catch (err) {
    console.warn("FB Pixel error:", err);
  }
}

// =========================
// GOOGLE ANALYTICS SETUP
// =========================
function loadGA() {
  if (!GA_ID || window.gtag) return;
  const script1 = document.createElement("script");
  script1.async = true;
  script1.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script1);

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", GA_ID);
}

export function trackGAEvent(name, params = {}) {
  if (!window.gtag) loadGA();
  try {
    window.gtag("event", name, params);
  } catch (err) {
    console.warn("GA track error:", err);
  }
}

// =========================
// SHARED INIT FUNCTION
// =========================
export function initAnalytics() {
  loadFacebookPixel();
  loadGA();
}

export function trackEvent(eventName, params = {}) {
  // Send to both
  trackFbEvent(eventName, params);
  trackGAEvent(eventName, params);
}

export function contentForProduct(p) {
  if (!p) return {};
  const id = p._id || p.sku || p.id || "";
  const price = Number(p.price ?? p.newPrice ?? p.price) || 0;
  return {
    content_ids: [String(id)],
    content_name: p.title || "",
    content_type: "product",
    value: price,
    currency: "INR",
    contents: [{ id: String(id), quantity: 1, item_price: price }],
  };
}
