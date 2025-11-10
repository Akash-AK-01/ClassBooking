import { useState } from 'react';
import { Plus, Edit2, Trash2, Save, X, Upload, LogOut, LogIn } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Admin.css';

const Admin = () => {
  const { products, addProduct, updateProduct, deleteProduct, isAdmin, setIsAdmin } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'Savory',
    description: '',
    image: '',
    inStock: true
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      updateProduct(editingId, {
        ...formData,
        price: parseFloat(formData.price)
      });
      setIsEditing(false);
      setEditingId(null);
    } else {
      addProduct({
        ...formData,
        price: parseFloat(formData.price)
      });
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      category: 'Savory',
      description: '',
      image: '',
      inStock: true
    });
    setShowForm(false);
  };

  const startEdit = (product) => {
    setFormData(product);
    setEditingId(product.id);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteProduct(id);
    }
  };

  const toggleAdmin = () => {
    setIsAdmin(!isAdmin);
  };

  if (!isAdmin) {
    return (
      <div className="admin-login">
        <div className="login-card">
          <h2>Admin Access</h2>
          <p>Click below to access admin panel</p>
          <button onClick={toggleAdmin} className="login-btn">
            <LogIn size={20} />
            Enter Admin Mode
          </button>
          <p className="login-note">
            Note: This is a demo. In production, use proper authentication.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div>
          <h1>Admin Panel</h1>
          <p>Manage your products</p>
        </div>
        <div className="admin-actions">
          <button onClick={() => setShowForm(!showForm)} className="add-product-btn">
            <Plus size={20} />
            Add New Product
          </button>
          <button onClick={toggleAdmin} className="logout-btn">
            <LogOut size={20} />
            Exit Admin
          </button>
        </div>
      </div>

      {/* Product Form */}
      {showForm && (
        <div className="form-overlay">
          <div className="product-form">
            <div className="form-header">
              <h2>{isEditing ? 'Edit Product' : 'Add New Product'}</h2>
              <button onClick={resetForm} className="close-btn">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Product Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., Murukku"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Price (₹) *</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    required
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                  />
                </div>

                <div className="form-group">
                  <label>Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="Savory">Savory</option>
                    <option value="Sweet">Sweet</option>
                    <option value="Spicy">Spicy</option>
                    <option value="Mixed">Mixed</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows="3"
                  placeholder="Describe your product..."
                />
              </div>

              <div className="form-group">
                <label>Image Upload</label>
                <div className="image-upload">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    id="image-upload"
                    className="file-input"
                  />
                  <label htmlFor="image-upload" className="file-label">
                    <Upload size={20} />
                    Choose Image
                  </label>
                  <span className="file-name">
                    {formData.image ? 'Image selected' : 'No file chosen'}
                  </span>
                </div>
                <input
                  type="text"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  placeholder="Or paste image URL"
                  className="url-input"
                />
                {formData.image && (
                  <div className="image-preview">
                    <img src={formData.image} alt="Preview" />
                  </div>
                )}
              </div>

              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    name="inStock"
                    checked={formData.inStock}
                    onChange={handleInputChange}
                  />
                  <span>In Stock</span>
                </label>
              </div>

              <div className="form-actions">
                <button type="button" onClick={resetForm} className="cancel-btn">
                  Cancel
                </button>
                <button type="submit" className="submit-btn">
                  <Save size={20} />
                  {isEditing ? 'Update Product' : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Products Table */}
      <div className="products-table">
        <h2>All Products ({products.length})</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product.id}>
                  <td>
                    <div className="table-image">
                      <img src={product.image} alt={product.name} />
                    </div>
                  </td>
                  <td className="product-name-cell">{product.name}</td>
                  <td>
                    <span className="category-badge">{product.category}</span>
                  </td>
                  <td className="price-cell">₹{product.price}</td>
                  <td>
                    <span className={`status-badge ${product.inStock ? 'in-stock' : 'out-of-stock'}`}>
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button onClick={() => startEdit(product)} className="edit-btn">
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => handleDelete(product.id)} className="delete-btn">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Admin;
