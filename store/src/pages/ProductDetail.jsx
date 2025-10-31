import React, { useEffect, useState, useLayoutEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import api from "../../api";
import "./ProductDetail.css";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [related, setRelated] = useState([]);
  const [relatedLoading, setRelatedLoading] = useState(true);
  const [showShareOptions, setShowShareOptions] = useState(false);

  const BASE = import.meta.env.VITE_API_BASEURL || "http://localhost:5000";

  /* ---------- Scroll to top whenever product changes ---------- */
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [id, location.pathname]);

  /* ---------- helpers ---------- */
  const resolveImage = (img) => {
    if (!img) return "";
    const path = Array.isArray(img) ? (img.length ? img[0] : "") : img;
    if (!path) return "";
    if (/^https?:\/\//i.test(path)) return path;
    const cleaned = path.startsWith("/") ? path.slice(1) : path;
    const maybe = cleaned.startsWith("uploads/") ? cleaned : `uploads/${cleaned}`;
    return `${BASE}/${maybe}`;
  };

  const normalizeDescriptions = (rawDescriptions) => {
    if (!rawDescriptions) return [];
    if (!Array.isArray(rawDescriptions)) return [];

    return rawDescriptions.map((d) => {
      if (typeof d === "string") return { text: d, imageUrl: null, showInFuture: undefined };
      return {
        text: d?.text ?? d?.description ?? d?.desc ?? "",
        imageUrl: d?.imageUrl ?? d?.image ?? d?.img ?? null,
        showInFuture:
          typeof d?.showInFuture === "boolean"
            ? d.showInFuture
            : typeof d?.visible === "boolean"
              ? d.visible
              : undefined,
      };
    });
  };

  const normalizeProduct = (raw) => {
    if (!raw) return null;
    const data = raw.raw ?? raw;

    const descriptionsRaw = Array.isArray(data.descriptions)
      ? data.descriptions
      : Array.isArray(data.description)
        ? data.description
        : [];

    const descriptions = normalizeDescriptions(descriptionsRaw);
    const images = data.images ?? data.image ?? [];

    return {
      _id: data._id || data.id || raw._id || raw.id,
      title: data.title || data.name || "Untitled product",
      descriptions,
      price: Number(data.newPrice ?? data.price ?? 0),
      originalPrice: Number(data.oldPrice ?? data.originalPrice ?? 0),
      discount:
        data.discount ??
        (data.oldPrice && (data.newPrice ?? data.price)
          ? Math.round(
              ((data.oldPrice - (data.newPrice ?? data.price)) / data.oldPrice) * 100
            )
          : 0),
      images,
      rating: Number(data.rating ?? 0),
      stockQuantity: data.stockQuantity,
      inStock: data.inStock,
      category: data.category ?? "",
      subCategory: data.subCategory ?? data.subcategory ?? "",
      attributes: data.attributes ?? data.specs ?? [],
      raw: data,
    };
  };

  /* ---------- Share functionality ---------- */
  const shareProduct = async (platform = null) => {
    const productUrl = window.location.href;
    const shareText = `🌟 ${product.title} 🌟\n\n💰 Price: ₹${product.price?.toLocaleString()}\n\n🛒 Buy now: ${productUrl}\n\n#EzyShopping #BestDeals`;
    
    try {
      if (platform === 'whatsapp') {
        // WhatsApp share
        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      } else if (platform === 'instagram') {
        // Instagram - Opens in new tab (user can manually share)
        alert('📸 To share on Instagram:\n1. Copy the product link\n2. Open Instagram\n3. Create a story/post\n4. Paste the link');
        await copyToClipboard(productUrl);
      } else if (platform === 'facebook') {
        // Facebook share
        const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(productUrl)}&quote=${encodeURIComponent(shareText)}`;
        window.open(facebookUrl, '_blank', 'noopener,noreferrer');
      } else {
        // Copy to clipboard
        await copyToClipboard(shareText);
      }
    } catch (err) {
      console.error('Error sharing:', err);
      // Final fallback
      await copyToClipboard(shareText);
    }
    
    setShowShareOptions(false);
  };

  // Copy to clipboard function
  const copyToClipboard = async (text) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        alert('✅ Product details copied to clipboard!\n\nYou can now paste it anywhere.');
      } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        
        if (successful) {
          alert('✅ Product details copied to clipboard!\n\nYou can now paste it anywhere.');
        } else {
          throw new Error('Copy failed');
        }
      }
    } catch (err) {
      console.error('Copy failed:', err);
      alert('📋 Please copy manually:\n\n' + text);
    }
  };

  /* ---------- data + effects ---------- */
  useEffect(() => {
    let cancelled = false;

    async function fetchFullProduct() {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get(`/products/${id}`);
        const payload = res?.data?.data ?? res?.data ?? res;
        const data = payload?.data ?? payload;
        if (cancelled) return;
        const p = normalizeProduct(data);
        setProduct(p);
        const initial = Array.isArray(p.images) ? p.images[0] : p.images;
        setMainImage(resolveImage(initial));
        fetchRelated(p);
      } catch (err) {
        console.error("Fetch product error:", err);
        if (!cancelled) setError("Could not load product.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    if (location.state?.product) {
      const partial = normalizeProduct(location.state.product);
      setProduct(partial);
      const initial = Array.isArray(partial?.images)
        ? partial.images[0]
        : partial?.images;
      setMainImage(resolveImage(initial));
      fetchFullProduct();
    } else {
      fetchFullProduct();
    }

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, location.state?.product]);

  useEffect(() => {
    console.log("PRODUCT (render):", product);
    console.log("DESCRIPTIONS (normalized):", product?.descriptions ?? []);
    const visible = (product?.descriptions || []).filter(
      (d) => d?.showInFuture !== false
    );
    console.log("VISIBLE DESCRIPTIONS:", visible);
  }, [product]);

  async function fetchRelated(p) {
    setRelatedLoading(true);
    try {
      if (!p || !p.subCategory) {
        setRelated([]);
        setRelatedLoading(false);
        return;
      }
      const res = await api.get("/products");
      const payload = res?.data?.data ?? res?.data ?? res;
      const raw = Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.data)
          ? payload.data
          : [];

      const rel = raw
        .filter((item) => {
          const sub = (item.subCategory ?? item.subcategory ?? "")
            .toString()
            .toLowerCase();
          return (
            sub &&
            sub === p.subCategory.toString().toLowerCase() &&
            (item._id || item.id) !== p._id
          );
        })
        .slice(0, 6)
        .map((item) => ({
          _id: item._id || item.id,
          title: item.title || item.name || "Untitled",
          images: item.images ?? item.image ?? [],
          price: item.newPrice ?? item.price ?? 0,
          originalPrice: item.oldPrice ?? item.originalPrice ?? 0,
          rating: item.rating ?? 0,
        }));

      setRelated(rel);
    } catch (err) {
      console.error("Fetch related error:", err);
      setRelated([]);
    } finally {
      setRelatedLoading(false);
    }
  }

  /* ---------- UI helpers ---------- */
  const onBuyNow = () => {
    navigate("/checkout", { state: { product, qty } });
  };

  const isOutOfStock = () => {
    if (!product) return true;
    if (product.stockQuantity !== undefined && product.stockQuantity !== null)
      return product.stockQuantity === 0;
    return product.inStock === false;
  };

  /* ---------- render guards ---------- */
  if (loading)
    return (
      <div className="ezy-pd-root pd-page">
        <div className="pd-loading">Loading product...</div>
      </div>
    );

  if (error)
    return (
      <div className="ezy-pd-root pd-page">
        <div className="pd-error">{error}</div>
      </div>
    );

  if (!product)
    return (
      <div className="ezy-pd-root pd-page">
        <div className="pd-error">Product not found.</div>
      </div>
    );

  const visibleDescriptions = (product.descriptions || []).filter(
    (desc) => desc?.showInFuture !== false
  );

  // SEO values
  const pageUrl = typeof window !== "undefined" ? window.location.href : `https://ezyshopping.site/product/${product?._id ?? id}`;
  const imageForShare = mainImage || (Array.isArray(product.images) && product.images[0] ? resolveImage(product.images[0]) : `${window.location.origin}/logo.png`);
  const shortDesc = (visibleDescriptions.length && visibleDescriptions[0].text) ? visibleDescriptions[0].text.slice(0, 150) : `Buy ${product.title} on Ezy Shopping. Best price, COD available.`;

  const availabilitySchema = product.inStock || (product.stockQuantity && product.stockQuantity > 0) ? "http://schema.org/InStock" : "http://schema.org/OutOfStock";

  const productSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: product.title || "Product",
    image: Array.isArray(product.images) ? product.images.map((i) => (/^https?:\/\//i.test(i) ? i : resolveImage(i))) : [imageForShare],
    description: shortDesc,
    sku: product._id || id,
    brand: {
      "@type": "Brand",
      name: product.raw?.brand || "Ezy Shopping"
    },
    offers: {
      "@type": "Offer",
      url: pageUrl,
      priceCurrency: "INR",
      price: product.price?.toString?.() ?? `${product.price}`,
      availability: availabilitySchema,
      seller: {
        "@type": "Organization",
        name: "Ezy Shopping"
      }
    }
  };

  /* ---------- final JSX ---------- */
  return (
    <div className="ezy-pd-root pd-page">
      <Helmet>
        <title>{product.title} — Ezy Shopping</title>
        <meta name="description" content={shortDesc} />
        <link rel="canonical" href={pageUrl} />

        {/* Open Graph */}
        <meta property="og:type" content="product" />
        <meta property="og:title" content={`${product.title} — Ezy Shopping`} />
        <meta property="og:description" content={shortDesc} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={imageForShare} />
        <meta property="product:price:amount" content={product.price?.toString?.() ?? `${product.price}`} />
        <meta property="product:price:currency" content="INR" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${product.title} — Ezy Shopping`} />
        <meta name="twitter:description" content={shortDesc} />
        <meta name="twitter:image" content={imageForShare} />

        {/* Structured Data */}
        <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
      </Helmet>

      <div className="pd-wrapper">
        {/* Left: Images */}
        <div className="pd-left">
          <div className="pd-main-image">
            {mainImage ? (
              <img src={mainImage} alt={product.title} />
            ) : (
              <div className="pd-noimg">No Image</div>
            )}
          </div>

          {Array.isArray(product.images) && product.images.length > 1 && (
            <div className="pd-thumbs">
              {product.images.map((img, index) => {
                const src = resolveImage(img);
                return (
                  <button
                    key={index}
                    className={`pd-thumb ${src === mainImage ? "active" : ""}`}
                    onClick={() => setMainImage(src)}
                    aria-label={`View image ${index + 1}`}
                  >
                    <img src={src} alt={`${product.title} ${index + 1}`} />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Product Details */}
        <div className="pd-right">
          <h1 className="pd-title">{product.title}</h1>

          <div className="pd-meta">
            <div className="pd-rating">
              <span className="pd-stars">
                {"★".repeat(Math.floor(product.rating || 0))}
                {"☆".repeat(5 - Math.floor(product.rating || 0))}
              </span>
              <span className="pd-rating-text">({product.rating || 0})</span>
            </div>
          </div>

          <div className="pd-price-section">
            <div className="pd-price-current">
              ₹{product.price?.toLocaleString() || 0}
            </div>
            {product.originalPrice > product.price && (
              <div className="pd-price-original">
                ₹{product.originalPrice?.toLocaleString()}
              </div>
            )}
            {product.discount > 0 && (
              <div className="pd-discount">{product.discount}% OFF</div>
            )}
          </div>

          <div className="pd-quantity">
            <label>Quantity:</label>
            <div className="pd-qty-controls">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)}>+</button>
            </div>
          </div>

          <div className="pd-actions">
            <button
              className="pd-buy-now"
              onClick={onBuyNow}
              disabled={isOutOfStock()}
            >
              {isOutOfStock() ? "Out of Stock" : "Buy Now"}
            </button>
            
            {/* Share Button */}
            <div className="pd-share-container">
              <button 
                className="pd-share-btn"
                onClick={() => setShowShareOptions(!showShareOptions)}
              >
                <span className="share-icon">📤</span>
                Share
              </button>
              
              {showShareOptions && (
                <div className="pd-share-options">
                  <button onClick={() => shareProduct('whatsapp')} className="share-option whatsapp">
                    <span className="share-platform-icon">💚</span>
                    WhatsApp
                  </button>
                  <button onClick={() => shareProduct('facebook')} className="share-option facebook">
                    <span className="share-platform-icon">🔵</span>
                    Facebook
                  </button>
                  <button onClick={() => shareProduct('instagram')} className="share-option instagram">
                    <span className="share-platform-icon">📸</span>
                    Instagram
                  </button>
                  <button onClick={() => shareProduct()} className="share-option copy">
                    <span className="share-platform-icon">📋</span>
                    Copy Link
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Product Descriptions */}
          <div className="pd-descriptions">
            <h3>Product Description</h3>
            {visibleDescriptions.length === 0 ? (
              <p className="pd-no-description">
                No description available for this product.
              </p>
            ) : (
              visibleDescriptions.map((desc, index) => (
                <div key={index} className="pd-description-item">
                  {desc.imageUrl && (
                    <img
                      src={
                        /^https?:\/\//i.test(desc.imageUrl)
                          ? desc.imageUrl
                          : resolveImage(desc.imageUrl)
                      }
                      alt={`Description ${index + 1}`}
                      className="pd-desc-image"
                    />
                  )}
                  <p className="pd-desc-text">
                    {desc.text || "No description text"}
                  </p>
                </div>
              ))
            )}
          </div>

          {/* Product Specifications */}
          {product.attributes && product.attributes.length > 0 && (
            <div className="pd-specifications">
              <h3>Specifications</h3>
              <div className="pd-specs-list">
                {product.attributes.map((attr, index) => (
                  <div key={index} className="pd-spec-item">
                    <span className="pd-spec-name">
                      {attr.name || attr.key || "Specification"}:
                    </span>
                    <span className="pd-spec-value">
                      {attr.value || attr.val || "N/A"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      <div className="pd-related-section">
        <h2>Related Products</h2>
        {relatedLoading ? (
          <div className="pd-related-loading">Loading related products...</div>
        ) : related.length === 0 ? (
          <div className="pd-no-related">No related products found.</div>
        ) : (
          <div className="pd-related-grid">
            {related.map((relatedProduct) => (
              <div
                key={relatedProduct._id}
                className="pd-related-card"
                onClick={() =>
                  navigate(`/product/${relatedProduct._id}`, {
                    state: { product: relatedProduct },
                  })
                }
              >
                <div className="pd-related-image">
                  <img
                    src={resolveImage(relatedProduct.images[0])}
                    alt={relatedProduct.title}
                  />
                </div>
                <div className="pd-related-info">
                  <h4>{relatedProduct.title}</h4>
                  <div className="pd-related-price">
                    ₹{relatedProduct.price?.toLocaleString() || 0}
                  </div>
                  <div className="pd-related-rating">
                    {"★".repeat(Math.floor(relatedProduct.rating || 0))}
                    {"☆".repeat(5 - Math.floor(relatedProduct.rating || 0))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}