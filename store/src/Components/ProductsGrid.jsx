// src/components/ProductsGrid.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./ProductsGrid.css";

const resolveImage = (img) => {
  if (!img) return "";
  if (Array.isArray(img)) img = img[0] ?? "";
  if (!img) return "";
  if (/^https?:\/\//i.test(img)) return img;
  const cleaned = img.startsWith("/") ? img.slice(1) : img;
  return `${(import.meta.env.VITE_API_BASEURL || "http://localhost:5000")}/${cleaned}`;
};

export default function ProductsGrid({ products = [] }) {
  const navigate = useNavigate();

  if (!products || products.length === 0) {
    return <div className="pg-empty">No products to show.</div>;
  }

  return (
    <section className="products-section">
      <div className="products-grid">
        {products.map((p) => {
          const img = resolveImage(p.images);
          const discount = p.originalPrice && p.price ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100) : 0;
          return (
            <article
              className="product-card"
              key={p._id}
              onClick={() => navigate(`/product/${p._id}`, { state: { product: p } })}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === "Enter") navigate(`/product/${p._id}`, { state: { product: p } }); }}
              aria-label={p.title}
            >
              <div className="pc-media">
                <div className="pc-image-wrap">
                  {img ? <img src={img} alt={p.title} loading="lazy" /> : <div className="placeholder">No image</div>}
                  {discount > 0 && <div className="pc-badge">{discount}% OFF</div>}
                </div>
              </div>

              <div className="pc-body">
                <h4 className="pc-title" title={p.title}>{p.title}</h4>

                <div className="pc-price-row">
                  <div className="pc-price">₹{Number(p.price || 0).toLocaleString()}</div>
                  {p.originalPrice ? <div className="pc-old">₹{Number(p.originalPrice).toLocaleString()}</div> : null}
                </div>

                <div className="pc-meta">
                  <div className="pc-rating">
                    <span className="stars">{"★".repeat(Math.floor(p.rating || 0))}{"☆".repeat(Math.max(0, 5 - Math.floor(p.rating || 0)))}</span>
                  </div>
                  <div className={`pc-stock ${p.inStock ? "instock": "out"}`}>{p.inStock ? "In stock" : "Out"}</div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
