import React, { useState, useEffect } from 'react';
import { Edit, Eye, RefreshCw, AlertCircle, Star, ArrowUp, ArrowDown, Plus, Trash2, Search } from 'lucide-react';

const FeaturedProductsTab = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(1);

  const API_BASE_URL = 'http://localhost/ecommerce/api';
  const FEATURED_PRODUCTS_ENDPOINT = `${API_BASE_URL}/featured/get.php`;
  const ALL_PRODUCTS_ENDPOINT = `${API_BASE_URL}/products/get.php`;

  // Fetch featured products
  const fetchFeaturedProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(FEATURED_PRODUCTS_ENDPOINT);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (result.success) {
        setFeaturedProducts(result.data || []);
      } else {
        throw new Error(result.message || 'Failed to fetch featured products');
      }
    } catch (err) {
      setError(err.message);
      console.error('Error fetching featured products:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch all products for adding to featured
  const fetchAllProducts = async () => {
    try {
      const response = await fetch(ALL_PRODUCTS_ENDPOINT);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (result.success) {
        setAllProducts(result.data || []);
      }
    } catch (err) {
      console.error('Error fetching all products:', err);
    }
  };

  useEffect(() => {
    fetchFeaturedProducts();
    fetchAllProducts();
  }, []);

  // Get products not currently featured
  const getAvailableProducts = () => {
    const featuredIds = new Set(featuredProducts.map(p => p.id));
    return allProducts
      .filter(product => !featuredIds.has(product.id))
      .filter(product => 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
  };

  // Add product to featured
  const addToFeatured = async (productId, featuredOrder) => {
    try {
      setIsUpdating(true);
      const response = await fetch(`${API_BASE_URL}/featured/add.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          product_id: parseInt(productId),
          featured_order: parseInt(featuredOrder)
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        await fetchFeaturedProducts();
        setIsAddModalOpen(false);
        setSelectedProduct('');
        setSelectedOrder(1);
        setSearchTerm('');
        alert('Product added to featured successfully!');
      } else {
        throw new Error(result.message || 'Failed to add product to featured');
      }
    } catch (err) {
      alert(`Error: ${err.message}`);
      console.error('Error adding to featured:', err);
    } finally {
      setIsUpdating(false);
    }
  };

  // Remove product from featured
  const removeFromFeatured = async (productId) => {
    if (window.confirm('Are you sure you want to remove this product from featured?')) {
      try {
        setIsUpdating(true);
        const response = await fetch(`${API_BASE_URL}/featured/remove.php`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            product_id: parseInt(productId)
          })
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();

        if (result.success) {
          await fetchFeaturedProducts();
          alert('Product removed from featured successfully!');
        } else {
          throw new Error(result.message || 'Failed to remove product from featured');
        }
      } catch (err) {
        alert(`Error: ${err.message}`);
        console.error('Error removing from featured:', err);
      } finally {
        setIsUpdating(false);
      }
    }
  };

  // Update featured order
  const updateFeaturedOrder = async (productId, newOrder) => {
    try {
      setIsUpdating(true);
      const response = await fetch(`${API_BASE_URL}/featured/update-order.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          product_id: parseInt(productId),
          featured_order: parseInt(newOrder)
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        await fetchFeaturedProducts();
      } else {
        throw new Error(result.message || 'Failed to update featured order');
      }
    } catch (err) {
      alert(`Error: ${err.message}`);
      console.error('Error updating featured order:', err);
    } finally {
      setIsUpdating(false);
    }
  };

  // Move product up in order
  const moveProductUp = (product) => {
    if (product.featured_order > 1) {
      const newOrder = product.featured_order - 1;
      updateFeaturedOrder(product.id, newOrder);
    }
  };

  // Move product down in order
  const moveProductDown = (product) => {
    if (product.featured_order < featuredProducts.length) {
      const newOrder = product.featured_order + 1;
      updateFeaturedOrder(product.id, newOrder);
    }
  };

  // Handle add to featured submission
  const handleAddToFeatured = (e) => {
    e.preventDefault();
    if (selectedProduct && selectedOrder) {
      addToFeatured(selectedProduct, selectedOrder);
    } else {
      alert('Please select a product and order');
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading featured products...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-8 text-red-600">
        <AlertCircle className="w-12 h-12 mx-auto mb-4" />
        <p>Error: {error}</p>
        <button 
          onClick={fetchFeaturedProducts}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-4 sm:space-y-0">
          <div>
            <h3 className="text-xl font-bold text-gray-800">Featured Products Management</h3>
            <p className="text-gray-600 text-sm mt-1">
              {featuredProducts.length} featured products • Manage homepage display order
            </p>
          </div>
          <div className="flex space-x-3">
            <button 
              onClick={() => setIsAddModalOpen(true)}
              disabled={isUpdating}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition-all duration-300"
            >
              <Plus className="w-4 h-4" />
              <span>Add to Featured</span>
            </button>
            <button 
              onClick={fetchFeaturedProducts}
              disabled={isUpdating}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-all duration-300"
            >
              <RefreshCw className={`w-4 h-4 ${isUpdating ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>
        </div>
      </div>

      {/* Featured Products List */}
      <div className="p-6">
        {featuredProducts.length === 0 ? (
          <div className="text-center py-12">
            <Star className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">No Featured Products</h3>
            <p className="text-gray-600 mb-4">Add products to feature them on the homepage</p>
            <button 
              onClick={() => setIsAddModalOpen(true)}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
            >
              Add Featured Product
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {featuredProducts.map((product) => (
              <div key={product.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {/* Order Controls */}
                    <div className="flex flex-col space-y-1">
                      <button
                        onClick={() => moveProductUp(product)}
                        disabled={product.featured_order <= 1 || isUpdating}
                        className="p-1 text-gray-500 hover:text-blue-600 disabled:opacity-30 transition-colors"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <span className="text-center font-bold text-blue-600">{product.featured_order}</span>
                      <button
                        onClick={() => moveProductDown(product)}
                        disabled={product.featured_order >= featuredProducts.length || isUpdating}
                        className="p-1 text-gray-500 hover:text-blue-600 disabled:opacity-30 transition-colors"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Product Image */}
                    <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
                      {product.image && product.image.length > 0 ? (
                        <img
                          src={`http://localhost/ecommerce/${product.image[0]}`}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                          <Star className="w-6 h-6" />
                        </div>
                      )}
                    </div>

                    {/* Product Info */}
                    <div>
                      <h4 className="font-semibold text-gray-800">{product.name}</h4>
                      <p className="text-sm text-gray-600">{product.category}</p>
                      <p className="text-lg font-bold text-gray-800">₹{parseFloat(product.price).toFixed(2)}</p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => window.open(`/products/${product.id}`, '_blank')}
                      className="px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                      title="View Product"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => removeFromFeatured(product.id)}
                      disabled={isUpdating}
                      className="px-3 py-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors duration-200 disabled:opacity-50"
                      title="Remove from Featured"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add to Featured Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-800">Add Product to Featured</h3>
            </div>
            
            <form onSubmit={handleAddToFeatured} className="p-6 space-y-4">
              {/* Search */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Search Products</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Product Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Product</label>
                <select
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Choose a product...</option>
                  {getAvailableProducts().map(product => (
                    <option key={product.id} value={product.id}>
                      {product.name} - ₹{parseFloat(product.price).toFixed(2)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Featured Order */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Featured Order</label>
                <input
                  type="number"
                  value={selectedOrder}
                  onChange={(e) => setSelectedOrder(parseInt(e.target.value) || 1)}
                  min="1"
                  max={featuredProducts.length + 1}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  Current featured products: {featuredProducts.length}
                </p>
              </div>

              {/* Form Actions */}
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddModalOpen(false);
                    setSearchTerm('');
                    setSelectedProduct('');
                    setSelectedOrder(1);
                  }}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
                >
                  {isUpdating ? 'Adding...' : 'Add to Featured'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FeaturedProductsTab;