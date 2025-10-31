// src/components/FilterBar.jsx
import React, { useMemo } from "react";
import "./FilterBar.css";

export default function FilterBar({
  categories = [],      // array of category names or { name, subCategories }
  filters = {},        // { sort, category, subCategory, priceMin, priceMax }
  onChange = () => {}, // callback receives partial filters object
  onOpenFilters = () => {} // optional: open advanced filter panel
}) {
  const selectedCategory = filters.category || "";

  // derive subcategories for selected category (if provided as objects)
  const subCategories = useMemo(() => {
    const catObj = categories.find(c => {
      if (!c) return false;
      if (typeof c === "string") return (c.toLowerCase() === (selectedCategory || "").toLowerCase());
      return (c.name || "").toLowerCase() === (selectedCategory || "").toLowerCase();
    });
    if (!catObj) return [];
    const subs = typeof catObj === "string" ? [] : (catObj.subCategories || catObj.subcategories || []);
    return subs.map(s => (typeof s === "string" ? s : (s.name || s.title || "")));
  }, [categories, selectedCategory]);

  return (
    <div className="fb-root" role="region" aria-label="Product filters">
      <div className="fb-inner">
        {/* Sort */}
        <div className="fb-item fb-sort" title="Sort">
          <button
            className="fb-btn"
            onClick={() => {
              // cycle or open a sort menu - for now call onChange with toggle example
              const next = (filters.sort === "asc") ? "desc" : "asc";
              onChange({ sort: next });
            }}
            aria-label="Sort products"
          >
            <svg className="icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden>
              <path fill="currentColor" d="M7 10h4v4H7zM3 6h8v4H3zM11 14h8v4h-8zM3 18h6v2H3z" opacity="0.9"></path>
            </svg>
            <span className="fb-label">Sort</span>
            <span className="fb-sub">{filters.sort === "asc" ? "Low → High" : (filters.sort === "desc" ? "High → Low" : "")}</span>
            <svg className="chev" viewBox="0 0 24 24" width="14" height="14" aria-hidden>
              <path fill="currentColor" d="M7 10l5 5 5-5z"></path>
            </svg>
          </button>
        </div>

        {/* Category */}
        <div className="fb-item fb-category">
          <label className="fb-label-top">Category</label>
          <select
            value={filters.category || ""}
            onChange={(e) => onChange({ category: e.target.value, subCategory: "" })}
            aria-label="Select category"
          >
            <option value="">All Categories</option>
            {categories.map((c, i) => (
              <option key={i} value={typeof c === "string" ? c : (c.name || "")}>
                {typeof c === "string" ? c : (c.name || c.title || c.name)}
              </option>
            ))}
          </select>
        </div>

        {/* Sub-category (shows only if category selected & has subs) */}
        <div className="fb-item fb-subcat">
          <label className="fb-label-top">Sub-category</label>
          <select
            value={filters.subCategory || ""}
            onChange={(e) => onChange({ subCategory: e.target.value })}
            aria-label="Select sub-category"
            disabled={subCategories.length === 0}
          >
            <option value="">All Sub-categories</option>
            {subCategories.map((s, i) => <option key={i} value={s}>{s}</option>)}
          </select>
        </div>

        {/* Price fields */}
        <div className="fb-item fb-price">
          <label className="fb-label-top">Price</label>
          <div className="fb-price-row">
            <input
              type="number"
              min="0"
              placeholder="Min"
              value={filters.priceMin ?? ""}
              onChange={(e) => onChange({ priceMin: e.target.value })}
              aria-label="Minimum price"
            />
            <span className="sep">—</span>
            <input
              type="number"
              min="0"
              placeholder="Max"
              value={filters.priceMax ?? ""}
              onChange={(e) => onChange({ priceMax: e.target.value })}
              aria-label="Maximum price"
            />
          </div>
        </div>

        {/* Filter / More */}
        <div className="fb-item fb-filter">
          <button className="fb-filter-btn" onClick={() => onOpenFilters()}>
            <svg className="icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden>
              <path fill="currentColor" d="M10 18h4v-2h-4v2zm-7-8v2h18v-2H3zm3-6v2h12V4H6z"></path>
            </svg>
            <span className="fb-label">Filters</span>
            <svg className="chev" viewBox="0 0 24 24" width="14" height="14" aria-hidden>
              <path fill="currentColor" d="M7 10l5 5 5-5z"></path>
            </svg>
          </button>
        </div>

        {/* Reset */}
        <div className="fb-item fb-reset">
          <button
            className="reset-small"
            onClick={() => onChange({ sort: "", category: "", subCategory: "", priceMin: "", priceMax: "" })}
            aria-label="Reset filters"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
