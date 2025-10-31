import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Product.css';
import api from '../services/api';

// change if your server base is different
const SERVER_BASE = 'http://localhost:5000';

export default function ProductManager() {
  const navigate = useNavigate();
  const PER_PAGE = 25;

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Form / modal state
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [saving, setSaving] = useState(false);

  // Search & filters
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSubCategory, setSelectedSubCategory] = useState('all');
  const [showFutureProducts, setShowFutureProducts] = useState(false);

  const [page, setPage] = useState(1);

  // Local UI states for image URLs / manual URL input
  const [manualUrl, setManualUrl] = useState('');
  const [manualError, setManualError] = useState('');

  useEffect(() => {
    fetchInitial();
  }, []);

  async function fetchInitial() {
    try {
      setLoading(true);
      const [pRes, catRes] = await Promise.all([
        api.get('/products'),
        api.get('/categories'),
      ]);
      const productsData = Array.isArray(pRes.data) ? pRes.data : pRes.data?.data || [];
      setProducts(productsData);

      const cats = Array.isArray(catRes.data) ? catRes.data : catRes.data?.data || [];
      setCategories(cats);

      // Extract subcategories
      const subs = [];
      cats.forEach((c) => {
        if (Array.isArray(c.subcategories)) {
          c.subcategories.forEach((s) => subs.push({
            parent: c.name,
            name: s.name,
            parentId: c._id || c.id
          }));
        }
      });
      setSubCategories(subs);
    } catch (err) {
      console.error(err);
      setError('Failed to load products or categories');
    } finally {
      setLoading(false);
    }
  }

  // Default product shape
  function emptyProduct() {
    return {
      title: '',
      sku: '',
      rating: 0,
      oldPrice: '',
      newPrice: '',
      category: '',
      subCategory: '',
      images: [],       // stored image paths (relative or full)
      mediaFiles: [],   // new selected File objects (images/videos)
      descriptions: [{ text: '', image: null, imageUrl: null, showInFuture: false }],
      isActive: true,
      featured: false,
      inStock: true,
      stockQuantity: 0
    };
  }

  function openAddForm() {
    setEditingProduct(emptyProduct());
    setManualUrl('');
    setManualError('');
    setShowForm(true);
  }

  function openEditForm(product) {
    setEditingProduct({
      ...product,
      images: product.images || [],
      mediaFiles: [],
      descriptions: product.descriptions && product.descriptions.length ?
        product.descriptions.map(d => ({
          text: d.text || '',
          image: null,
          imageUrl: d.imageUrl || d.image || null,
          showInFuture: d.showInFuture || false
        })) :
        [{ text: '', image: null, imageUrl: null, showInFuture: false }],
    });
    setManualUrl('');
    setManualError('');
    setShowForm(true);
  }

  // Add a new description block
  function addDescriptionBlock() {
    setEditingProduct(p => ({
      ...p,
      descriptions: [
        ...p.descriptions,
        { text: '', image: null, imageUrl: null, showInFuture: false }
      ]
    }));
  }

  // Remove description block by index
  function removeDescriptionBlock(idx) {
    if (!editingProduct) return;
    if (editingProduct.descriptions.length > 1) {
      setEditingProduct(p => ({
        ...p,
        descriptions: p.descriptions.filter((_, i) => i !== idx)
      }));
    }
  }

  // Handle file inputs for product-level media
  function handleMediaFilesChange(e) {
    const files = Array.from(e.target.files || []);
    setEditingProduct(p => ({ ...p, mediaFiles: [...(p.mediaFiles || []), ...files] }));
  }

  // Remove newly added media file by index
  function removeNewMedia(index) {
    setEditingProduct(p => ({
      ...p,
      mediaFiles: p.mediaFiles.filter((_, i) => i !== index)
    }));
  }

  // Remove existing image from product (by path)
  function removeExistingImage(url) {
    setEditingProduct(p => ({
      ...p,
      images: p.images.filter((u) => u !== url)
    }));
  }

  // Handle description image change (file)
  function handleDescriptionImageChange(idx, file) {
    setEditingProduct(p => {
      const descriptions = [...p.descriptions];
      descriptions[idx] = { ...descriptions[idx], image: file, imageUrl: null };
      return { ...p, descriptions };
    });
  }

  // Handle description text change
  function handleDescriptionTextChange(idx, text) {
    setEditingProduct(p => {
      const descriptions = [...p.descriptions];
      descriptions[idx] = { ...descriptions[idx], text };
      return { ...p, descriptions };
    });
  }

  // Handle show in future toggle
  function handleShowInFutureChange(idx, showInFuture) {
    setEditingProduct(p => {
      const descriptions = [...p.descriptions];
      descriptions[idx] = { ...descriptions[idx], showInFuture };
      return { ...p, descriptions };
    });
  }

  // Generate SKU automatically
  function generateSKU() {
    const prefix = 'EZ';
    const random = Math.floor(100000 + Math.random() * 900000);
    return `${prefix}${random}`;
  }

  // ---------- Helper functions for manual URL UI ----------
  function isValidUrl(str) {
    try {
      if (!str) return false;
      if (str.startsWith('/')) return true; // allow relative paths
      const u = new URL(str);
      return !!u;
    } catch (e) {
      return false;
    }
  }

  function addManualUrl() {
    if (!manualUrl || !manualUrl.trim()) {
      setManualError('Enter a URL or path');
      return;
    }
    const v = manualUrl.trim();
    if (!isValidUrl(v)) {
      setManualError('Invalid URL or path');
      return;
    }
    setEditingProduct(p => ({ ...p, images: [...(p.images || []), v] }));
    setManualUrl('');
    setManualError('');
  }

  // Upload helper: accepts File[] and returns array of URLs from server
  async function uploadImages(files) {
    if (!files || files.length === 0) return [];
    const fd = new FormData();
    files.forEach((f) => fd.append('files', f));
    const { data } = await api.post('/upload/images', fd, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    // expecting { urls: ['/uploads/filename.jpg', ...] }
    return data.urls || data.data || [];
  }

  // Compose absolute url for preview
  const getImageUrl = (imagePath) => {
    if (!imagePath) return '';
    // full url already
    if (imagePath.startsWith('http')) return imagePath;
    // relative starting with slash
    if (imagePath.startsWith('/')) return SERVER_BASE + imagePath;
    // filename only -> assume uploads folder
    return `${SERVER_BASE}/uploads/${imagePath}`;
  };

  // handle form submit: upload new files first, then send product payload JSON
  async function handleFormSubmit(e) {
    e.preventDefault();
    if (!editingProduct) return;

    // Validation
    if (!editingProduct.title.trim()) {
      alert('Please enter product title');
      return;
    }
    if (!editingProduct.sku.trim()) {
      alert('Please enter SKU');
      return;
    }
    if (!editingProduct.newPrice) {
      alert('Please enter new price');
      return;
    }
    if (!editingProduct.category) {
      alert('Please select category');
      return;
    }

    setSaving(true);
    try {
      // 1) Upload product-level new files (mediaFiles)
      let newMediaUrls = [];
      if (editingProduct.mediaFiles && editingProduct.mediaFiles.length > 0) {
        newMediaUrls = await uploadImages(editingProduct.mediaFiles);
      }

      // 2) Upload description images (if any)
      const descriptions = (editingProduct.descriptions || []).map(d => ({ ...d }));
      for (let i = 0; i < descriptions.length; i++) {
        const d = descriptions[i];
        if (d.image instanceof File) {
          try {
            const resUrls = await uploadImages([d.image]);
            descriptions[i].imageUrl = resUrls[0] || null;
            descriptions[i].image = null;
          } catch (err) {
            descriptions[i].imageUrl = null;
          }
        } else {
          descriptions[i].imageUrl = d.imageUrl || null;
        }
      }

      // Combine existing images (relative/urls) and newly uploaded ones
      const combinedImages = [
        ...(editingProduct.images || []),
        ...newMediaUrls
      ];

      // final payload (JSON)
      const payload = {
        title: editingProduct.title.trim(),
        sku: editingProduct.sku.trim(),
        rating: editingProduct.rating || 0,
        oldPrice: editingProduct.oldPrice || 0,
        newPrice: editingProduct.newPrice,
        category: editingProduct.category,
        subCategory: editingProduct.subCategory || '',
        isActive: !!editingProduct.isActive,
        featured: !!editingProduct.featured,
        inStock: !!editingProduct.inStock,
        stockQuantity: editingProduct.stockQuantity || 0,
        descriptions: descriptions.map(d => ({
          text: d.text || '',
          showInFuture: !!d.showInFuture,
          imageUrl: d.imageUrl || null
        })),
        images: combinedImages // send array of image paths (relative or full)
      };

      let res;
      if (editingProduct._id) {
        res = await api.put(`/products/${editingProduct._id}`, payload);
        const updated = res.data.data || res.data.product || res.data;
        setProducts(prev => prev.map(p => p._id === editingProduct._id ? updated : p));
      } else {
        res = await api.post('/products', payload);
        const created = res.data.data || res.data.product || res.data;
        setProducts(prev => [created, ...prev]);
      }

      setShowForm(false);
      setEditingProduct(null);
      alert(res.data.message || 'Product saved successfully!');
    } catch (err) {
      console.error('Error saving product:', err);
      alert(err.response?.data?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  }

  // Delete product
  async function handleDeleteProduct(id) {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await api.delete(`/products/${id}`);
      setProducts(prev => prev.filter(p => p._id !== id));
      alert('Product deleted successfully!');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Delete failed');
    }
  }

  // Toggle product status
  async function toggleProductStatus(product) {
    try {
      const id = product._id;
      const res = await api.patch(`/products/${id}`, {
        isActive: !product.isActive
      });
      setProducts(prev => prev.map(p => p._id === id ? res.data.data : p));
      alert('Product status updated!');
    } catch (err) {
      console.error(err);
      alert('Failed to update product status');
    }
  }

  // Search & filters
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter(p => {
      if (selectedCategory !== 'all' && (p.category || '').toLowerCase() !== selectedCategory.toLowerCase()) return false;
      if (selectedSubCategory !== 'all' && (p.subCategory || '').toLowerCase() !== selectedSubCategory.toLowerCase()) return false;
      if (showFutureProducts) {
        const hasFutureDesc = p.descriptions?.some(d => d.showInFuture);
        if (!hasFutureDesc) return false;
      }
      if (!q) return true;
      return (
        (p.title || '').toLowerCase().includes(q) ||
        (p.sku || '').toLowerCase().includes(q) ||
        (p.category || '').toLowerCase().includes(q) ||
        (p.subCategory || '').toLowerCase().includes(q)
      );
    });
  }, [products, search, selectedCategory, selectedSubCategory, showFutureProducts]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const pageHasNext = page < totalPages;
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  function nextPage() {
    if (pageHasNext) setPage(p => p + 1);
  }

  function openView(id) {
    navigate(`/products/${id}`);
  }

  return (
    <div className="product-manager-container">
      <div className="product-manager-header">
        <h2 className="product-manager-title">Product Management</h2>
        <div>
          <button className="btn-add-product" onClick={openAddForm}>
            + Add Product
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-container">
        <div className="search-section">
          <input
            className="search-input"
            placeholder="Search by title, SKU, category..."
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
          />
        </div>

        <div className="filter-section">
          <select
            value={selectedCategory}
            onChange={e => { setSelectedCategory(e.target.value); setPage(1); }}
            className="filter-select"
          >
            <option value="all">All Categories</option>
            {categories.map(c => <option key={c._id} value={c.name}>{c.name}</option>)}
          </select>
        </div>

        <div className="filter-section">
          <select
            value={selectedSubCategory}
            onChange={e => { setSelectedSubCategory(e.target.value); setPage(1); }}
            className="filter-select"
          >
            <option value="all">All Subcategories</option>
            {subCategories.map(s => (
              <option key={`${s.parentId}_${s.name}`} value={s.name}>
                {s.parent} / {s.name}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-section">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={showFutureProducts}
              onChange={e => { setShowFutureProducts(e.target.checked); setPage(1); }}
              className="checkbox-input"
            />
            <span className="checkbox-custom"></span>
            Show Future Products
          </label>
        </div>
      </div>

      {loading && <div className="loading-state loading-pulse">Loading products...</div>}
      {error && <div className="error-state">{error}</div>}

      {/* Products Table */}
      <div className="table-container">
        <table className="products-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>SKU</th>
              <th>Title</th>
              <th>Category</th>
              <th>Price</th>
              <th>Rating</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 && (
              <tr>
                <td colSpan={9} className="empty-state">No products found</td>
              </tr>
            )}
            {paginated.map(p => {
              const firstImageUrl = p.images && p.images.length > 0 ? getImageUrl(p.images[0]) : null;
              return (
                <tr key={p._id} className={!p.isActive ? 'inactive-product' : ''}>
                  <td>
                    <div className="product-image-cell">
                      {firstImageUrl ? (
                        <img
                          src={firstImageUrl}
                          alt={p.title}
                          className="product-thumb"
                          onError={(e) => { e.target.onerror = null; e.target.src = ''; }}
                        />
                      ) : (
                        <div className="no-image">No Image</div>
                      )}
                    </div>
                  </td>
                  <td><span className="sku-code">{p.sku}</span></td>
                  <td>
                    <div className="product-title">
                      <strong>{p.title}</strong>
                      {p.featured && <span className="featured-badge">Featured</span>}
                    </div>
                  </td>
                  <td>
                    <div className="category-info">
                      <span className="category">{p.category}</span>
                      {p.subCategory && <span className="subcategory">/ {p.subCategory}</span>}
                    </div>
                  </td>
                  <td>
                    <div className="price-info">
                      <span className="new-price">₹{p.newPrice}</span>
                      {p.oldPrice && p.oldPrice > 0 && <span className="old-price">₹{p.oldPrice}</span>}
                    </div>
                  </td>
                  <td>
                    <div className="rating-display">
                      <span className="stars">{'★'.repeat(Math.floor(p.rating || 0))}</span>
                      <span className="rating-value">({p.rating || 0})</span>
                    </div>
                  </td>
                  <td>
                    <div className={`stock-status ${p.inStock ? 'in-stock' : 'out-of-stock'}`}>
                      {p.inStock ? `${p.stockQuantity} in stock` : 'Out of stock'}
                    </div>
                  </td>
                  <td>
                    <button onClick={() => toggleProductStatus(p)} className={`status-toggle ${p.isActive ? 'active' : 'inactive'}`}>
                      {p.isActive ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button onClick={() => openEditForm(p)} className="btn btn-edit">Edit</button>
                      <button onClick={() => openView(p._id)} className="btn btn-view">View</button>
                      <button onClick={() => handleDeleteProduct(p._id)} className="btn btn-delete">Delete</button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="pagination-container">
        <div className="pagination-info">
          Showing {filtered.length === 0 ? 0 : Math.min((page - 1) * PER_PAGE + 1, filtered.length)} - {Math.min(page * PER_PAGE, filtered.length)} of {filtered.length}
        </div>
        <div>
          <button className="btn-next" onClick={nextPage} disabled={!pageHasNext}>Next</button>
        </div>
      </div>

      {/* Add/Edit Product Modal */}
      {showForm && editingProduct && (
        <div className="modal-overlay">
          <form onSubmit={handleFormSubmit} className="modal-content product-form-modal">
            <div className="modal-header">
              <h3>{editingProduct._id ? 'Edit Product' : 'Add New Product'}</h3>
              <button type="button" onClick={() => { setShowForm(false); setEditingProduct(null); }} className="close-btn">×</button>
            </div>

            <div className="modal-body">
              {/* Basic Info */}
              <div className="form-section">
                <h4 className="section-title">Basic Information</h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label required">Product Title</label>
                    <input type="text" value={editingProduct.title} onChange={e => setEditingProduct(p => ({ ...p, title: e.target.value }))} className="form-input" placeholder="Enter product title" required />
                  </div>

                  <div className="form-group">
                    <label className="form-label required">SKU Code</label>
                    <div className="sku-input-group">
                      <input type="text" value={editingProduct.sku} onChange={e => setEditingProduct(p => ({ ...p, sku: e.target.value }))} className="form-input" placeholder="Enter SKU code" required />
                      <button type="button" onClick={() => setEditingProduct(p => ({ ...p, sku: generateSKU() }))} className="generate-sku-btn">Generate</button>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Rating (0-5)</label>
                    <input type="number" min="0" max="5" step="0.1" value={editingProduct.rating} onChange={e => setEditingProduct(p => ({ ...p, rating: parseFloat(e.target.value) || 0 }))} className="form-input" placeholder="0.0" />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Old Price</label>
                    <input type="number" step="0.01" value={editingProduct.oldPrice} onChange={e => setEditingProduct(p => ({ ...p, oldPrice: e.target.value }))} className="form-input" placeholder="0.00" />
                  </div>

                  <div className="form-group">
                    <label className="form-label required">New Price</label>
                    <input type="number" step="0.01" value={editingProduct.newPrice} onChange={e => setEditingProduct(p => ({ ...p, newPrice: e.target.value }))} className="form-input" placeholder="0.00" required />
                  </div>

                  <div className="form-group">
                    <label className="form-label required">Category</label>
                    <select value={editingProduct.category} onChange={e => setEditingProduct(p => ({ ...p, category: e.target.value, subCategory: '' }))} className="form-input" required>
                      <option value="">Select Category</option>
                      {categories.map(c => <option key={c._id} value={c.name}>{c.name}</option>)}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Subcategory</label>
                    <select value={editingProduct.subCategory} onChange={e => setEditingProduct(p => ({ ...p, subCategory: e.target.value }))} className="form-input" disabled={!editingProduct.category}>
                      <option value="">Select Subcategory</option>
                      {subCategories.filter(s => s.parent === editingProduct.category).map(s => (
                        <option key={`${s.parentId}_${s.name}`} value={s.name}>{s.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Stock Quantity</label>
                    <input type="number" value={editingProduct.stockQuantity} onChange={e => setEditingProduct(p => ({ ...p, stockQuantity: parseInt(e.target.value) || 0 }))} className="form-input" placeholder="0" />
                  </div>
                </div>

                <div className="form-checkboxes">
                  <label className="checkbox-label">
                    <input type="checkbox" checked={editingProduct.isActive} onChange={e => setEditingProduct(p => ({ ...p, isActive: e.target.checked }))} className="checkbox-input" />
                    <span className="checkbox-custom"></span> Active Product
                  </label>

                  <label className="checkbox-label">
                    <input type="checkbox" checked={editingProduct.featured} onChange={e => setEditingProduct(p => ({ ...p, featured: e.target.checked }))} className="checkbox-input" />
                    <span className="checkbox-custom"></span> Featured Product
                  </label>

                  <label className="checkbox-label">
                    <input type="checkbox" checked={editingProduct.inStock} onChange={e => setEditingProduct(p => ({ ...p, inStock: e.target.checked }))} className="checkbox-input" />
                    <span className="checkbox-custom"></span> In Stock
                  </label>
                </div>
              </div>

              {/* Product Images */}
              <div className="form-section">
                <h4 className="section-title">Product Images & Media</h4>

                {/* Existing Images */}
                {editingProduct.images && editingProduct.images.length > 0 && (
                  <div className="existing-media-section">
                    <label className="form-label">Current Images</label>
                    <div className="existing-images-grid">
                      {editingProduct.images.map((url, index) => {
                        const displayUrl = getImageUrl(url);
                        return (
                          <div key={index} className="image-preview-item url-chip">
                            <img src={displayUrl} alt={`Product ${index + 1}`} onError={(e) => { e.target.onerror = null; e.target.src = ''; }} />
                            <div className="url-text">{(url.length > 40) ? `${url.slice(0,40)}...` : url}</div>
                            <button type="button" onClick={() => removeExistingImage(url)} className="remove-media-btn">×</button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Manual URL input */}
                <div className="block">
                  <label className="lbl">Add image URL or path</label>
                  <div style={{display:'flex', gap:8, alignItems:'flex-start'}}>
                    <input className="input" placeholder="https://example.com/image.jpg or /uploads/xyz.jpg" value={manualUrl} onChange={e=>{ setManualUrl(e.target.value); setManualError(''); }} />
                    <button type="button" className="btn" onClick={addManualUrl}>Add</button>
                  </div>
                  {manualError && <div className="muted" style={{color:'#c00', marginTop:6}}>{manualError}</div>}
                </div>

                {/* Add New Media (files) */}
                <div className="new-media-section">
                  <label className="form-label">Add New Images (select multiple)</label>
                  <div className="file-input-wrapper">
                    <input type="file" accept="image/*" multiple onChange={handleMediaFilesChange} className="file-input" />
                    <div className="file-input-label">📁 Click to select images <span className="file-hint">(Multiple files allowed)</span></div>
                  </div>

                  {editingProduct.mediaFiles && editingProduct.mediaFiles.length > 0 && (
                    <div className="new-media-preview">
                      {editingProduct.mediaFiles.map((file, index) => (
                        <div key={index} className="media-file-item">
                          <div style={{display:'flex', alignItems:'center', gap:10}}>
                            <img src={URL.createObjectURL(file)} alt="" style={{width:60, height:60, objectFit:'cover', borderRadius:6, background:'#eee'}} />
                            <div className="file-info">
                              <div className="file-name">{file.name}</div>
                              <div className="file-size">({(file.size / 1024).toFixed(1)} KB)</div>
                            </div>
                          </div>
                          <button type="button" onClick={() => removeNewMedia(index)} className="remove-file-btn">Remove</button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Product Descriptions */}
              <div className="form-section">
                <h4 className="section-title">Product Descriptions</h4>
                {editingProduct.descriptions.map((desc, index) => (
                  <div key={index} className="description-block">
                    <div className="description-header">
                      <h5>Description {index + 1}</h5>
                      {editingProduct.descriptions.length > 1 && (
                        <button type="button" onClick={() => removeDescriptionBlock(index)} className="remove-description-btn">Remove</button>
                      )}
                    </div>

                    <div className="description-content">
                      <textarea value={desc.text} onChange={e => handleDescriptionTextChange(index, e.target.value)} className="description-textarea" placeholder="Enter product description..." rows="4" />

                      <div className="description-image-section">
                        <label className="form-label">Description Image (Optional)</label>
                        <div className="file-input-wrapper">
                          <input type="file" accept="image/*" onChange={e => handleDescriptionImageChange(index, e.target.files[0])} className="file-input" />
                          <div className="file-input-label">🖼️ Add image for this description</div>
                        </div>

                        {(desc.imageUrl || desc.image) && (
                          <div className="description-image-preview">
                            {desc.imageUrl && !desc.image && (
                              <img src={getImageUrl(desc.imageUrl)} alt="Description" style={{maxWidth:160}} onError={(e)=>{ e.target.onerror=null; e.target.style.display='none'; }} />
                            )}
                            {desc.image && (
                              <div className="new-image-preview">
                                <img src={URL.createObjectURL(desc.image)} alt="New description" style={{maxWidth:160, maxHeight:160}} />
                                <span className="image-name">{desc.image.name}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      <label className="checkbox-label future-checkbox">
                        <input type="checkbox" checked={desc.showInFuture} onChange={e => handleShowInFutureChange(index, e.target.checked)} className="checkbox-input" />
                        <span className="checkbox-custom"></span> Show in future products section
                      </label>
                    </div>
                  </div>
                ))}

                <button type="button" onClick={addDescriptionBlock} className="add-description-btn">+ Add Another Description</button>
              </div>
            </div>

            <div className="modal-actions">
              <button type="button" onClick={() => { setShowForm(false); setEditingProduct(null); }} className="btn-cancel">Cancel</button>
              <button type="submit" className="btn-save" disabled={saving}>
                {saving ? <> <div className="button-spinner"></div> Saving...</> : (editingProduct._id ? 'Update Product' : 'Add Product')}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
