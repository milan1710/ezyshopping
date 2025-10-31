// src/components/Recommendation.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api"; // ensure this path matches your project
import "./Recommendation.css";

/**
 * Props:
 *  - products (optional) : array of product objects (normalized)
 *  - mode (optional) : "featured" | "topRated" | "sameSubcategory"  (default: featured->topRated)
 *  - subCategory (optional): string, used when mode === "sameSubcategory"
 *  - title (optional) : string
 *  - limit (optional) : number
 *  - excludeId (optional) : string (product id to exclude, e.g., current product)
 */
export default function Recommendation({
  products: initialProducts = null,
  mode = "default",
  subCategory = "",
  title = "Recommended for you",
  limit = 6,
  excludeId = null,
}) {
  const navigate = useNavigate();
  const scrollerRef = useRef(null);
  const [fetched, setFetched] = useState(false);
  const [items, setItems] = useState(initialProducts ?? []);
  const [loading, setLoading] = useState(!initialProducts);
  const [error, setError] = useState(null);

  useEffect(() => {
    // if parent supplied products, use them
    if (initialProducts && initialProducts.length) {
      setItems(initialProducts);
      setLoading(false);
      setFetched(true);
      return;
    }
    // else fetch from API
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get("/products");
        const payload = res?.data?.data ?? res?.data ?? res;
        const raw = Array.isArray(payload) ? payload : (Array.isArray(payload?.data) ? payload.data : []);
        if (cancelled) return;
        setItems(raw);
      } catch (err) {
        console.error("Recommendation fetch error", err);
        if (!cancelled) setError("Failed to load recommendations");
      } finally {
        if (!cancelled) {
          setLoading(false);
          setFetched(true);
        }
      }
    }
    load();
    return () => { cancelled = true; };
  }, [initialProducts]);

  // compute recommended list based on mode
  const recommended = useMemo(() => {
    if (!items || items.length === 0) return [];

    // normalize helper
    const normalize = (p) => ({
      _id: p._id || p.id,
      title: p.title || p.name || "",
      images: p.images ?? p.image ?? [],
      price: p.newPrice ?? p.price ?? 0,
      originalPrice: p.oldPrice ?? p.originalPrice ?? 0,
      rating: p.rating ?? 0,
      featured: !!p.featured,
      subCategory: p.subCategory ?? p.subcategory ?? "",
    });

    const pool = items.map(normalize).filter(p => p._id !== excludeId);

    if (mode === "sameSubcategory" && subCategory) {
      return pool.filter(p => (p.subCategory || "").toString().toLowerCase() === subCategory.toString().toLowerCase()).slice(0, limit);
    }

    if (mode === "featured") {
      const f = pool.filter(p => p.featured).slice(0, limit);
      return (f.length ? f : pool.sort((a,b) => (b.rating||0) - (a.rating||0)).slice(0, limit));
    }

    if (mode === "topRated") {
      return pool.sort((a,b) => (b.rating||0) - (a.rating||0)).slice(0, limit);
    }

    // default: featured first then top rated
    const featured = pool.filter(p => p.featured);
    if (featured.length >= limit) return featured.slice(0, limit);
    const top = pool.filter(p => !p.featured).sort((a,b) => (b.rating||0) - (a.rating||0));
    return [...featured, ...top].slice(0, limit);
  }, [items, mode, subCategory, limit, excludeId]);

  // scroller controls
  const scroll = (dir = "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = Math.min(el.clientWidth * 0.7, 420);
    if (dir === "left") el.scrollBy({ left: -amount, behavior: "smooth" });
    else el.scrollBy({ left: amount, behavior: "smooth" });
  };

  if (loading) return <div className="rec-wrapper rec-loading">Loading recommendations...</div>;
  if (error) return <div className="rec-wrapper rec-error">{error}</div>;
  if (!recommended || recommended.length === 0) return null;

  return (
    <section className="rec-wrapper" aria-label={title}>
      <div className="rec-header">
        <h3>{title}</h3>
        <div className="rec-controls">
          <button aria-label="Scroll left" onClick={() => scroll("left")} className="rec-arrow">◀</button>
          <button aria-label="Scroll right" onClick={() => scroll("right")} className="rec-arrow">▶</button>
        </div>
      </div>

      <div className="rec-scroller" ref={scrollerRef} role="list">
        {recommended.map((p) => {
          const img = Array.isArray(p.images) ? (p.images[0] || "") : p.images || "";
          const src = img && /^https?:\/\//i.test(img) ? img : (img ? `${(import.meta.env.VITE_API_BASEURL || "http://localhost:5000")}/${img.replace(/^\//,"")}` : "");
          return (
            <article
              key={p._id}
              className="rec-item"
              role="listitem"
              onClick={() => navigate(`/product/${p._id}`, { state: { product: p } })}
            >
              <div className="rec-thumb">
                {src ? <img src={src} alt={p.title} loading="lazy" /> : <div className="rec-placeholder">No image</div>}
              </div>
              <div className="rec-info">
                <div className="rec-title" title={p.title}>{p.title}</div>
                <div className="rec-meta">
                  <div className="rec-price">₹{Number(p.price || 0).toLocaleString()}</div>
                  <div className="rec-rating">{"★".repeat(Math.floor(p.rating || 0))}</div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}