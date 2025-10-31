// src/lib/pixel.js
// Simple FB Pixel loader + wrapper. Uses VITE_PIXEL_ID from env.

const PIXEL_ID = import.meta.env.VITE_PIXEL_ID || "";

function loadPixel() {
  if (!PIXEL_ID) {
    console.warn("Pixel ID not set (VITE_PIXEL_ID). Pixel not loaded.");
    return;
  }
  if (window.fbq) return; // already loaded

  // standard FB Pixel snippet
  !(function(f,b,e,v,n,t,s){
    if(f.fbq) return;
    n = f.fbq = function(){ n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) };
    if(!f._fbq) f._fbq = n;
    n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
    t = b.createElement(e); t.async = !0;
    t.src = v;
    s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t,s);
  })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

  window.fbq('init', PIXEL_ID);
  window.fbq('consent', 'grant'); // optional; you may manage consent separately
}

function fbqReady() {
  return !!(window && window.fbq);
}

export function initPixel() {
  try {
    loadPixel();
    // basic page view on init (optional)
    if (fbqReady()) window.fbq('track', 'PageView');
  } catch (err) {
    console.error("Failed to init pixel:", err);
  }
}

/**
 * track custom event
 * @param {string} eventName - e.g. 'ViewContent', 'InitiateCheckout', 'Purchase'
 * @param {object} params - event parameters (value, currency, content_ids, contents, content_name etc)
 */
export function trackEvent(eventName, params = {}) {
  if (!PIXEL_ID) return;
  if (!fbqReady()) {
    // attempt to load once and then track
    loadPixel();
  }
  if (fbqReady()) {
    try {
      window.fbq('track', eventName, params);
    } catch (e) {
      console.warn("fbq track failed", e);
    }
  }
}

// helper for Product content structure
export function contentForProduct(p) {
  // expects product object with _id, title, price
  if (!p) return {};
  const id = p._id || p.sku || p.id || "";
  const price = Number(p.price ?? p.newPrice ?? p.price) || 0;
  return {
    content_ids: [String(id)],
    content_name: p.title || "",
    content_type: "product",
    value: price,
    currency: "INR",
    contents: [{id: String(id), quantity: 1, item_price: price}]
  };
}

export default {
  initPixel,
  trackEvent,
  contentForProduct
};
