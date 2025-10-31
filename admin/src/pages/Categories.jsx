import React, { useState, useEffect } from 'react';
import api from '../services/api';
import './SetupPages.css';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState('');
  const [newSubcategory, setNewSubcategory] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(false);

  // Fetch categories
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await api.get('/categories');
      setCategories(response.data.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCategory.trim()) return;

    setLoading(true);
    try {
      await api.post('/categories', { name: newCategory });
      setNewCategory('');
      fetchCategories();
      alert('Category added successfully!');
    } catch (error) {
      console.error('Error adding category:', error);
      alert('Error adding category');
    } finally {
      setLoading(false);
    }
  };

  const handleAddSubcategory = async (e) => {
    e.preventDefault();
    if (!selectedCategory || !newSubcategory.trim()) return;

    setLoading(true);
    try {
      await api.post(`/categories/${selectedCategory}/subcategories`, {
        name: newSubcategory
      });
      setNewSubcategory('');
      setSelectedCategory('');
      fetchCategories();
      alert('Subcategory added successfully!');
    } catch (error) {
      console.error('Error adding subcategory:', error);
      alert('Error adding subcategory');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    if (!window.confirm('Are you sure?')) return;
    
    try {
      await api.delete(`/categories/${categoryId}`);
      fetchCategories();
      alert('Category deleted!');
    } catch (error) {
      console.error('Error deleting category:', error);
      alert('Error deleting category');
    }
  };

  const handleDeleteSubcategory = async (categoryId, subcategoryId) => {
    if (!window.confirm('Are you sure?')) return;
    
    try {
      await api.delete(`/categories/${categoryId}/subcategories/${subcategoryId}`);
      fetchCategories();
      alert('Subcategory deleted!');
    } catch (error) {
      console.error('Error deleting subcategory:', error);
      alert('Error deleting subcategory');
    }
  };

  return (
    <div className="setup-page">
      <div className="page-header">
        <h2>📁 Categories Management</h2>
        <p>Create and manage product categories and subcategories</p>
      </div>

      <div className="page-content">
        {/* Add Category */}
        <div className="content-section">
          <h3>Add New Category</h3>
          <form onSubmit={handleAddCategory} className="input-group">
            <input 
              type="text" 
              placeholder="Enter category name"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              disabled={loading}
            />
            <button type="submit" disabled={loading}>
              {loading ? 'Adding...' : 'Add Category'}
            </button>
          </form>
        </div>

        {/* Add Subcategory */}
        <div className="content-section">
          <h3>Add Subcategory</h3>
          <form onSubmit={handleAddSubcategory} className="input-group">
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              disabled={loading}
            >
              <option value="">Select Category</option>
              {categories.map(cat => (
                <option key={cat._id} value={cat._id}>{cat.name}</option>
              ))}
            </select>
            <input 
              type="text" 
              placeholder="Enter subcategory name"
              value={newSubcategory}
              onChange={(e) => setNewSubcategory(e.target.value)}
              disabled={loading}
            />
            <button type="submit" disabled={loading || !selectedCategory}>
              {loading ? 'Adding...' : 'Add Subcategory'}
            </button>
          </form>
        </div>

        {/* Categories List */}
        <div className="content-section">
          <h3>Existing Categories</h3>
          <div className="categories-list">
            {categories.length === 0 ? (
              <p>No categories found</p>
            ) : (
              categories.map(category => (
                <div key={category._id} className="category-item">
                  <div className="category-header">
                    <span>{category.name}</span>
                    <button 
                      className="btn-danger"
                      onClick={() => handleDeleteCategory(category._id)}
                    >
                      Delete
                    </button>
                  </div>
                  <div className="subcategories">
                    {category.subcategories?.map(sub => (
                      <div key={sub._id} className="subcategory-item">
                        <span>{sub.name}</span>
                        <button 
                          onClick={() => handleDeleteSubcategory(category._id, sub._id)}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}