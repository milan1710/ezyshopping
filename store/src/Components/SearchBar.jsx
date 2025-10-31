// src/Components/SearchBar.jsx
import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api"; // ensure your api.js exists (baseURL -> /api)
import "./SearchBar.css";

/**
 * Simple Levenshtein distance (iterative, good for small strings)
 * returns integer distance
 */
function levenshtein(a = "", b = "") {
  const al = a.length, bl = b.length;
  if (al === 0) return bl;
  if (bl === 0) return al;
  const dp = Array.from({ length: al + 1 }, () => new Array(bl + 1).fill(0));
  for (let i = 0; i <= al; i++) dp[i][0] = i;
  for (let j = 0; j <= bl; j++) dp[0][j] = j;
  for (let i = 1; i <= al; i++) {
    for (let j = 1; j <= bl; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[al][bl];
}

/**
 * Basic fuzzy match:
 * - returns true if token included
 * - or small edit distance (<=2 for short token, <=3 for longer)
 */
function fuzzyMatchToken(token, hay) {
  if (!token) return true;
  const t = token.toLowerCase().trim();
  const h = hay.toLowerCase();
  if (h.includes(t)) return true;
  // split hay into words and check small distance
  const words = h.split(/\s+/);
  for (let w of words) {
    const d = levenshtein(t, w);
    const threshold = t.length <= 4 ? 1 : 2;
    if (d <= threshold) return true;
  }
  // also try whole-hay distance for very short queries
  const wholeDist = levenshtein(t, h);
  if (wholeDist <= (t.length <= 3 ? 1 : 2)) return true;
  return false;
}

/**
 * Composite matching across fields: title, descriptions, category, subCategory
 * We treat query as tokens; each token must match at least one field
 */
function fuzzyMatchProduct(product, query) {
  if (!query || !product) return true;
  const tokens = query.toString().toLowerCase().split(/\s+/).filter(Boolean);
  const hay = [
    product.title || "",
    (product.descriptions || []).map(d => d.text || "").join(" "),
    product.category || "",
    product.subCategory || "",
    product.sku || ""
  ].join(" ");
  // each token must match
  return tokens.every(token => fuzzyMatchToken(token, hay));
}

export default function SearchBar() {
  const [q, setQ] = useState("");
  const [allProducts, setAllProducts] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  // fetch products once (client-side fuzzy). For large catalogs change to server search.
  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      try {
        const res = await api.get("/products");
        const payload = res?.data?.data ?? res?.data ?? res;
        const raw = Array.isArray(payload) ? payload : (Array.isArray(payload?.data) ? payload.data : []);
        if (cancelled) return;
        // normalize minimal fields
        const normalized = raw.map(p => ({
          _id: p._id || p.id,
          title: p.title || p.name || "",
          price: p.newPrice ?? p.price ?? 0,
          images: p.images ?? p.image ?? [],
          descriptions: p.descriptions ?? [],
          category: p.category ?? "",
          subCategory: p.subCategory ?? p.subcategory ?? "",
          rating: p.rating ?? 0,
          featured: !!p.featured
        }));
        setAllProducts(normalized);
      } catch (err) {
        console.error("Search load products:", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  // debounce input
  useEffect(() => {
    if (!q) {
      setSuggestions([]);
      return;
    }
    const t = setTimeout(() => {
      const matches = allProducts.filter(p => fuzzyMatchProduct(p, q));
      // sort: exact title starts first, then featured, then rating desc
      matches.sort((a, b) => {
        const at = (a.title || "").toLowerCase();
        const bt = (b.title || "").toLowerCase();
        const ql = q.toLowerCase();
        const aStarts = at.startsWith(ql) ? 1 : 0;
        const bStarts = bt.startsWith(ql) ? 1 : 0;
        if (aStarts !== bStarts) return bStarts - aStarts;
        if ((a.featured?1:0) !== (b.featured?1:0)) return (b.featured?1:0)-(a.featured?1:0);
        return (b.rating || 0) - (a.rating || 0);
      });
      setSuggestions(matches.slice(0, 10));
      setOpen(true);
    }, 220);
    return () => clearTimeout(t);
  }, [q, allProducts]);

  // click outside to close
  useEffect(() => {
    const onDoc = (e) => {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  const onSelectProduct = (p) => {
    setQ("");
    setOpen(false);
    // navigate to product detail, pass product in state to avoid refetch
    navigate(`/product/${p._id}`, { state: { product: p } });
  };

  return (
    <div className="searchbar-root" ref={containerRef}>
      <div className="search-input-wrap" role="search" aria-label="Search products">
        <svg className="search-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden>
          <path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16a6.471 6.471 0 004.23-1.57l.27.28v.79L20 21.49 21.49 20 15.5 14zM4 9.5C4 6.46 6.46 4 9.5 4S15 6.46 15 9.5 12.54 15 9.5 15 4 12.54 4 9.5z"></path>
        </svg>

        <input
          className="search-input"
          placeholder="Search products, titles, descriptions — try 'coock' or 'pan set'..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => { if (suggestions.length) setOpen(true); }}
          aria-label="Search products"
        />

        {q && <button className="clear-btn" onClick={() => { setQ(""); setSuggestions([]); setOpen(false); }} aria-label="Clear search">✕</button>}

        <button
          className="search-go"
          onClick={() => {
            if (!q) return;
            // show all matches in suggestions area (open)
            const matches = allProducts.filter(p => fuzzyMatchProduct(p, q));
            setSuggestions(matches.slice(0, 20));
            setOpen(true);
          }}
          aria-label="Search"
        >
          Search
        </button>
      </div>

      {/* suggestions dropdown */}
      {open && (
        <div className="search-suggestions" role="list">
          {loading && <div className="ss-loading">Loading products...</div>}

          {!loading && suggestions.length === 0 && (
            <div className="ss-empty">No products found. Try different keywords.</div>
          )}

          {!loading && suggestions.map((p) => {
            const img = (p.images && p.images.length) ? (p.images[0].startsWith("http") ? p.images[0] : `${(import.meta.env.VITE_API_BASEURL || "http://localhost:5000")}/${p.images[0].replace(/^\//,"")}`) : "";
            return (
              <button
                key={p._id}
                className="ss-item"
                onClick={() => onSelectProduct(p)}
                role="listitem"
              >
                <div className="ss-thumb">
                  {img ? <img src={img} alt={p.title} /> : <div className="ss-placeholder">No</div>}
                </div>
                <div className="ss-info">
                  <div className="ss-title">{p.title}</div>
                  <div className="ss-meta">
                    <span className="ss-price">₹{Number(p.price || 0).toLocaleString()}</span>
                    <span className="ss-cat">{p.subCategory || p.category}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
