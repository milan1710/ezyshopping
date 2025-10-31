// src/pages/Home.jsx
import React, { useState, useEffect, useMemo } from "react";
import HeroSection from "../Components/HeroSection";
import FilterBar from "../components/FilterBar";
import ProductsGrid from "../components/ProductsGrid";
import Recommendations from "../Components/Recommendations";
import api from "../../api";
import "./Home.css";

export default function Home() {
  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // filters / ui state
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({
    category: "",
    subCategory: "",
    priceMin: 0,
    priceMax: 0,
  });
  const [sortBy, setSortBy] = useState("relevance");

  // batching
  const [pageSize] = useState(25);
  const [page, setPage] = useState(1);

  useEffect(() => {
    let cancelled = false;
    async function fetchAll() {
      setLoading(true);
      try {
        const [pRes, cRes] = await Promise.all([
          api.get("/products"),
          api.get("/categories"),
        ]);

        const prodPayload = pRes?.data?.data ?? pRes?.data ?? pRes;
        const rawProducts = Array.isArray(prodPayload)
          ? prodPayload
          : Array.isArray(prodPayload?.data)
          ? prodPayload.data
          : [];

        const catPayload = cRes?.data?.data ?? cRes?.data ?? cRes;
        const rawCats = Array.isArray(catPayload)
          ? catPayload
          : Array.isArray(catPayload?.data)
          ? catPayload.data
          : [];

        if (cancelled) return;

        const normalized = rawProducts.map((p) => ({
          _id: p._id || p.id,
          title: p.title || p.name,
          images: p.images ?? p.image ?? [],
          price: Number(p.newPrice ?? p.price ?? 0),
          originalPrice: Number(p.oldPrice ?? p.originalPrice ?? 0),
          category: p.category ?? "",
          subCategory: p.subCategory ?? p.subcategory ?? "",
          rating: Number(p.rating ?? 0),
          featured: !!p.featured,
          createdAt: p.createdAt ? new Date(p.createdAt) : new Date(),
          inStock:
            typeof p.stockQuantity === "number"
              ? p.stockQuantity > 0
              : typeof p.inStock === "boolean"
              ? p.inStock
              : true,
        }));

        setAllProducts(normalized);

        const cats = rawCats.map((c) => ({
          name: c.name || c.title || c.category,
          subCategories: c.subCategories || c.subcategories || [],
        }));
        setCategories(cats);
      } catch (err) {
        console.error("Home load error", err);
        setError("Failed to load products or categories.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchAll();
    return () => {
      cancelled = true;
    };
  }, []);

  // Reset page when filters/search/sort change
  useEffect(() => setPage(1), [filters, query, sortBy]);

  // filtered + searched list
  const filtered = useMemo(() => {
    return allProducts.filter((p) => {
      if (filters.category && p.category.toLowerCase() !== filters.category.toLowerCase()) return false;
      if (filters.subCategory && p.subCategory.toLowerCase() !== filters.subCategory.toLowerCase()) return false;
      if (filters.priceMin && p.price < Number(filters.priceMin)) return false;
      if (filters.priceMax && filters.priceMax > 0 && p.price > Number(filters.priceMax)) return false;
      if (query) {
        const q = query.toLowerCase();
        if (
          !(
            (p.title || "").toLowerCase().includes(q) ||
            (p.category || "").toLowerCase().includes(q) ||
            (p.subCategory || "").toLowerCase().includes(q)
          )
        )
          return false;
      }
      return true;
    });
  }, [allProducts, filters, query]);

  // sorted list
  const sorted = useMemo(() => {
    const arr = [...filtered];
    switch (sortBy) {
      case "price-asc":
        arr.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        arr.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        arr.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        arr.sort((a, b) => b.createdAt - a.createdAt);
        break;
      default:
        arr.sort((a, b) => {
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          if (b.rating !== a.rating) return b.rating - a.rating;
          return b.createdAt - a.createdAt;
        });
    }
    return arr;
  }, [filtered, sortBy]);

  // visible products
  const visibleProducts = useMemo(() => sorted.slice(0, page * pageSize), [sorted, page, pageSize]);

  // compute total pages so we can jump to last page in one click
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const hasMore = visibleProducts.length < sorted.length;

  const onFiltersChange = (next) =>
    setFilters((prev) => ({ ...prev, ...next }));

  // click handler to show ALL remaining products in one click
  const handleViewMoreAll = () => {
    // set page to last page (this will make visibleProducts === sorted)
    setPage(totalPages);
    // no scrolling — user stays where they are
  };

  return (
    <div className="home-page">
      <HeroSection />

      <div className="container">
        <FilterBar
          categories={categories}
          filters={filters}
          query={query}
          setQuery={setQuery}
          sortBy={sortBy}
          setSortBy={setSortBy}
          onChange={onFiltersChange}
        />

        {loading ? (
          <div className="center">Loading products…</div>
        ) : error ? (
          <div className="center error">{error}</div>
        ) : (
          <>
            <Recommendations products={allProducts} currentFiltered={sorted} />

            <ProductsGrid products={visibleProducts} />

            {/* single-click load all remaining */}
            {hasMore && (
              <div className="view-more-wrap">
                <button className="view-more-btn" onClick={handleViewMoreAll}>
                  View more
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
