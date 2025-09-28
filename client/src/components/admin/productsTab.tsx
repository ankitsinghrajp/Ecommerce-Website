import { Plus, Trash2, Edit, Eye, Search, Filter, Download, Upload, ChevronLeft, ChevronRight, X } from 'lucide-react'
import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom';

const ProductsTab = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [stockFilter, setStockFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [animateItems, setAnimateItems] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [imagesToDelete, setImagesToDelete] = useState([]);
  const [newProductImages, setNewProductImages] = useState([]);
  
  // New product form state
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    description: '',
    category: '',
    inStock: true,
    rating: 0,
    reviews: 0
  });
  const [productImages, setProductImages] = useState([]);
  
  const ITEMS_PER_PAGE = 8;
  const API_BASE_URL = 'http://localhost/ecommerce/api/products';
  const GET_PRODUCTS_ENDPOINT = `${API_BASE_URL}/get.php`;
  const CREATE_PRODUCT_ENDPOINT = `${API_BASE_URL}/create.php`;

  // Fetch products from API
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(GET_PRODUCTS_ENDPOINT);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (result.success) {
        setProducts(result.data || []);
      } else {
        throw new Error(result.message || 'Failed to fetch products');
      }
    } catch (err) {
      setError(err.message);
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewProduct(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Handle image selection
  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files);
    setProductImages(prev => [...prev, ...files]);
  };

  // Remove selected image
  const removeImage = (index) => {
    setProductImages(prev => prev.filter((_, i) => i !== index));
  };

  // Reset form
  const resetForm = () => {
    setNewProduct({
      name: '',
      price: '',
      description: '',
      category: '',
      inStock: true,
      rating: 0,
      reviews: 0
    });
    setProductImages([]);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
        const formData = new FormData();
        
        // Append product data
        Object.keys(newProduct).forEach(key => {
            formData.append(key, newProduct[key]);
        });

        // Append images with BRACKET NOTATION for multiple files
        productImages.forEach((image, index) => {
            formData.append('images[]', image); // Use images[] instead of images
        });

        // Debug: Log what's being sent
        console.log('FormData contents:');
        for (let pair of formData.entries()) {
            console.log(pair[0] + ': ', pair[1]);
        }

        const response = await fetch(CREATE_PRODUCT_ENDPOINT, {
            method: 'POST',
            body: formData,
        });

        const result = await response.json();
        console.log('Create product response:', result);

        if (result.success) {
            await fetchProducts();
            setIsAddModalOpen(false);
            resetForm();
            alert('Product created successfully!');
        } else {
            throw new Error(result.message || 'Failed to create product');
        }
    } catch (err) {
        console.error('Error creating product:', err);
        alert(`Error creating product: ${err.message}`);
    } finally {
        setIsSubmitting(false);
    }
};

  // Animate items when filters change
  useEffect(() => {
    setAnimateItems(true);
    const timer = setTimeout(() => setAnimateItems(false), 50);
    return () => clearTimeout(timer);
  }, [searchTerm, selectedCategory, stockFilter, currentPage]);

  // Filter products based on search and filters
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.category?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesStock = stockFilter === 'All' || 
                        (stockFilter === 'In Stock' && product.inStock) ||
                        (stockFilter === 'Out of Stock' && !product.inStock);

    return matchesSearch && matchesCategory && matchesStock;
  });

  // Pagination calculations
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, stockFilter]);

  // Get unique categories for filter
  const categories = ['All', ...new Set(products.map(product => product.category).filter(Boolean))];

  // Handle delete product
  const handleDeleteProduct = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product? This action cannot be undone.')) {
      try {
        const response = await fetch(`${API_BASE_URL}/delete.php`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: `id=${productId}`
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        
        if (result.success) {
          // Remove from local state
          setProducts(prev => prev.filter(p => p.id !== productId));
          alert('Product deleted successfully!');
        } else {
          throw new Error(result.message || 'Failed to delete product');
        }
      } catch (err) {
        console.error('Error deleting product:', err);
        alert(`Error deleting product: ${err.message}`);
      }
    }
  };

  // Handle edit product click - FIXED
  const handleEditProduct = (product) => {
    // Ensure product data is properly set
    setEditingProduct({
      ...product,
      // Ensure these fields have proper values
      name: product.name || '',
      price: product.price || '',
      description: product.description || '',
      category: product.category || '',
      inStock: Boolean(product.inStock),
      rating: product.rating || 0,
      reviews: product.reviews || 0,
      // Ensure image is always an array
      image: Array.isArray(product.image) ? product.image : (product.image ? [product.image] : [])
    });
    setImagesToDelete([]);
    setNewProductImages([]);
    setIsEditModalOpen(true);
  };

  // Handle edit form input changes - FIXED
  const handleEditInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditingProduct(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Handle edit form submission - FIXED
const handleEditSubmit = async (e) => {
    e.preventDefault();
    setIsUpdating(true);

    try {
        const formData = new FormData();
        
        // Append product data with proper formatting
        formData.append('id', editingProduct.id);
        formData.append('name', editingProduct.name);
        formData.append('price', parseFloat(editingProduct.price).toFixed(2));
        formData.append('description', editingProduct.description);
        formData.append('category', editingProduct.category);
        formData.append('inStock', editingProduct.inStock ? '1' : '0');
        formData.append('rating', editingProduct.rating);
        formData.append('reviews', editingProduct.reviews);

        // Append images to delete as individual array fields
        if (imagesToDelete.length > 0) {
            imagesToDelete.forEach(image => {
                formData.append('images_to_delete[]', image);
            });
        }

        // Append new images
        newProductImages.forEach((image, index) => {
            formData.append('new_images[]', image);
        });

        console.log('Submitting edit form with data:', {
            id: editingProduct.id,
            name: editingProduct.name,
            price: editingProduct.price,
            imagesToDelete,
            newImagesCount: newProductImages.length
        });

        const response = await fetch(`${API_BASE_URL}/edit.php`, {
            method: 'POST',
            body: formData,
        });

        const result = await response.json();
        console.log('Edit response:', result);

        if (result.success) {
            // Refresh products list
            await fetchProducts();
            
            // Close modal and reset form
            setIsEditModalOpen(false);
            setEditingProduct(null);
            setImagesToDelete([]);
            setNewProductImages([]);
            
            // Show success message
            alert('Product updated successfully!');
        } else {
            throw new Error(result.message || 'Failed to update product');
        }
    } catch (err) {
        console.error('Error updating product:', err);
        alert(`Error updating product: ${err.message}`);
    } finally {
        setIsUpdating(false);
    }
};

  // Handle image deletion in edit mode - FIXED
  const handleDeleteImage = (imagePath) => {
    if (!imagesToDelete.includes(imagePath)) {
      setImagesToDelete(prev => [...prev, imagePath]);
    }
  };

  // Handle new image selection for edit
  const handleNewImageSelect = (e) => {
    const files = Array.from(e.target.files);
    setNewProductImages(prev => [...prev, ...files]);
  };

  // Remove new image from edit
  const removeNewImage = (index) => {
    setNewProductImages(prev => prev.filter((_, i) => i !== index));
  };

  // Restore image that was marked for deletion
  const restoreImage = (imagePath) => {
    setImagesToDelete(prev => prev.filter(img => img !== imagePath));
  };

  // Pagination handlers
  const handlePageChange = (page) => {
    setCurrentPage(page);
    document.querySelector('.products-grid')?.scrollIntoView({ 
      behavior: 'smooth', 
      block: 'start' 
    });
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      handlePageChange(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      handlePageChange(currentPage + 1);
    }
  };

  // Close edit modal handler
  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setEditingProduct(null);
    setImagesToDelete([]);
    setNewProductImages([]);
  };

  if (loading) {
    return (
      <div className="bg-gradient-to-br from-white via-blue-50 to-purple-50 rounded-3xl shadow-xl border border-white/50 backdrop-blur-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100/50 bg-gradient-to-r from-indigo-600/10 to-purple-600/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-3 sm:space-y-0">
            <div className="space-y-2">
              <div className="w-48 h-7 bg-gradient-to-r from-gray-300 to-gray-200 rounded-lg shimmer"></div>
              <div className="w-32 h-4 bg-gradient-to-r from-gray-200 to-gray-100 rounded shimmer"></div>
            </div>
            <div className="w-32 h-10 bg-gradient-to-r from-blue-200 to-purple-200 rounded-xl shimmer"></div>
          </div>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, index) => (
              <div key={index} className="bg-white/70 backdrop-blur-sm border border-white/50 rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-500">
                <div className="aspect-square bg-gradient-to-br from-gray-200 to-gray-100 rounded-xl mb-4 shimmer"></div>
                <div className="space-y-3">
                  <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-100 rounded-lg shimmer"></div>
                  <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-100 rounded-lg w-3/4 shimmer"></div>
                  <div className="flex space-x-2">
                    <div className="h-8 bg-gradient-to-r from-blue-200 to-purple-200 rounded-lg flex-1 shimmer"></div>
                    <div className="h-8 bg-gradient-to-r from-red-200 to-pink-200 rounded-lg w-8 shimmer"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gradient-to-br from-white to-red-50 rounded-3xl shadow-xl border border-red-100 overflow-hidden">
        <div className="p-8 text-center">
          <div className="bg-gradient-to-r from-red-50 to-red-100 border border-red-200 text-red-800 px-8 py-6 rounded-2xl shadow-lg">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <X className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="font-bold text-xl mb-3">Error Loading Products</h3>
            <p className="mb-6 text-red-700">{error}</p>
            <button 
              onClick={fetchProducts}
              className="bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-3 rounded-xl hover:from-red-700 hover:to-red-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 rounded-3xl shadow-2xl border border-white/50 backdrop-blur-sm overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-white/20 bg-gradient-to-r from-indigo-500/5 via-purple-500/5 to-pink-500/5 backdrop-blur-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                Product Management
              </h3>
              <p className="text-gray-600 text-sm">
                {filteredProducts.length} of {products.length} products
                {totalPages > 1 && ` • Page ${currentPage} of ${totalPages}`}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
              <button 
                onClick={() => setIsAddModalOpen(true)}
                className="group flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-xl hover:from-emerald-700 hover:to-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
                <span className="font-medium">Add Product</span>
              </button>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Search */}
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-800 w-5 h-5 " />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/80 backdrop-blur-sm border-2 border-gray-700/50 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all duration-300 hover:bg-white/90 shadow-sm hover:shadow-md"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-white/80 backdrop-blur-sm border-2 border-gray-700/50 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all duration-300 hover:bg-white/90 shadow-sm hover:shadow-md"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="p-6 products-grid">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">No products found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your search or filters</p>
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                  setStockFilter('All');
                }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 transition-all duration-500 ${animateItems ? 'opacity-0 transform translate-y-4' : 'opacity-100 transform translate-y-0'}`}>
                {paginatedProducts.map((product, index) => (
                  <div 
                    key={product.id} 
                    className="group bg-white/80 backdrop-blur-sm border border-white/50 rounded-2xl p-5 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:bg-white/90"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {/* Product Image */}
                    <div className="relative aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl mb-4 overflow-hidden shadow-inner">
                      {product.image && product.image.length > 0 ? (
                        <img
                          src={`http://localhost/ecommerce/${product.image[0]}`}
                          alt={product.name}
                          className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/300x300?text=No+Image';
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gradient-to-br from-gray-100 to-gray-200">
                          <div className="text-center">
                            <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center mx-auto mb-2">
                              <Eye className="w-6 h-6" />
                            </div>
                            <span className="text-sm">No Image</span>
                          </div>
                        </div>
                      )}
                      
                      {/* Stock Badge */}
                      <div className={`absolute top-3 left-3 text-xs px-3 py-1 rounded-full font-medium backdrop-blur-sm transition-all duration-300 ${
                        product.inStock 
                          ? 'bg-emerald-100/80 text-emerald-800 border border-emerald-200/50' 
                          : 'bg-red-100/80 text-red-800 border border-red-200/50'
                      }`}>
                        {product.inStock ? 'In Stock' : 'Out of Stock'}
                      </div>

                      {/* Quick View Button */}
                      <Link to={`/products/${product.id}`}
                        className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1 group-hover:translate-y-0 hover:bg-black/80"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                    </div>

                    {/* Product Info */}
                    <div className="space-y-3">
                      <h4 className="font-semibold text-gray-800 text-base line-clamp-2 group-hover:text-indigo-600 transition-colors duration-300">
                        {product.name}
                      </h4>
                      <p className="text-gray-500 text-sm font-medium line-clamp-1 bg-gray-100 px-2 py-1 rounded-md inline-block">
                        {product.category}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                          ₹{parseFloat(product.price || 0).toFixed(2)}
                        </span>
                        <div className="flex items-center space-x-1 bg-amber-50 px-2 py-1 rounded-lg">
                          <span className="text-amber-500">⭐</span>
                          <span className="text-sm font-medium text-gray-700">{product.rating || 0}</span>
                          <span className="text-xs text-gray-500">({product.reviews || 0})</span>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center space-x-2 pt-2">
                        <button 
                          onClick={() => handleEditProduct(product)}
                          className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2.5 px-4 rounded-xl text-sm font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 shadow-md hover:shadow-lg"
                        >
                          <Edit className="w-4 h-4" />
                          <span>Edit</span>
                        </button>
                        <button 
                          onClick={() => handleDeleteProduct(product.id)}
                          className="p-2.5 text-red-600 hover:bg-red-50 hover:text-red-700 rounded-xl transition-all duration-300 transform hover:scale-105 border border-red-200 hover:border-red-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between mt-10 bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-white/50">
                  <div className="text-sm text-gray-600 font-medium">
                    Showing <span className="text-indigo-600 font-semibold">{startIndex + 1}</span> to <span className="text-indigo-600 font-semibold">{Math.min(startIndex + ITEMS_PER_PAGE, filteredProducts.length)}</span> of <span className="text-indigo-600 font-semibold">{filteredProducts.length}</span> products
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={handlePrevPage}
                      disabled={currentPage === 1}
                      className="flex items-center space-x-2 px-4 py-2 text-sm bg-white/80 border border-gray-200/50 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-all duration-300 transform hover:scale-105 disabled:hover:scale-100 shadow-sm hover:shadow-md"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Previous</span>
                    </button>
                    
                    <div className="flex space-x-1">
                      {[...Array(totalPages)].map((_, index) => {
                        const page = index + 1;
                        const isCurrentPage = page === currentPage;
                        const shouldShow = page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1;
                        const shouldShowEllipsis = (page === 2 && currentPage > 4) || (page === totalPages - 1 && currentPage < totalPages - 3);
                        
                        if (!shouldShow && !shouldShowEllipsis) {
                          return null;
                        }
                        
                        if (shouldShowEllipsis) {
                          return <span key={page} className="px-3 py-2 text-gray-500">...</span>;
                        }
                        
                        return (
                          <button
                            key={page}
                            onClick={() => handlePageChange(page)}
                            className={`px-4 py-2 text-sm rounded-xl transition-all duration-300 transform hover:scale-105 font-medium ${
                              isCurrentPage
                                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                                : 'bg-white/80 border border-gray-200/50 text-gray-700 hover:bg-white shadow-sm hover:shadow-md'
                            }`}
                          >
                            {page}
                          </button>
                        );
                      })}
                    </div>
                    
                    <button
                      onClick={handleNextPage}
                      disabled={currentPage === totalPages}
                      className="flex items-center space-x-2 px-4 py-2 text-sm bg-white/80 border border-gray-200/50 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-all duration-300 transform hover:scale-105 disabled:hover:scale-100 shadow-sm hover:shadow-md"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Add Product Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/20">
            <div className="p-6 border-b border-gray-100/50 bg-gradient-to-r from-indigo-500/5 to-purple-500/5">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">Add New Product</h3>
                <button 
                  onClick={() => setIsAddModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600 transition-all duration-300 p-2 hover:bg-gray-100 rounded-xl"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Product Name */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={newProduct.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all duration-300 hover:bg-white/90 shadow-sm"
                    placeholder="Enter product name"
                  />
                </div>

                {/* Price */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Price (₹) *
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={newProduct.price}
                    onChange={handleInputChange}
                    required
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all duration-300 hover:bg-white/90 shadow-sm"
                    placeholder="0.00"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Category
                  </label>
                  <input
                    type="text"
                    name="category"
                    value={newProduct.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all duration-300 hover:bg-white/90 shadow-sm"
                    placeholder="Enter category"
                  />
                </div>

                {/* Rating */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Rating
                  </label>
                  <input
                    type="number"
                    name="rating"
                    value={newProduct.rating}
                    onChange={handleInputChange}
                    min="0"
                    max="5"
                    step="0.1"
                    className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all duration-300 hover:bg-white/90 shadow-sm"
                    placeholder="0.0"
                  />
                </div>

                {/* Reviews */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Reviews
                  </label>
                  <input
                    type="number"
                    name="reviews"
                    value={newProduct.reviews}
                    onChange={handleInputChange}
                    min="0"
                    className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all duration-300 hover:bg-white/90 shadow-sm"
                    placeholder="0"
                  />
                </div>

                {/* In Stock */}
                <div className="flex items-center space-x-3 bg-gray-50/50 p-4 rounded-xl">
                  <input
                    type="checkbox"
                    name="inStock"
                    checked={newProduct.inStock}
                    onChange={handleInputChange}
                    className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500 transition-all duration-200"
                  />
                  <label className="text-sm font-medium text-gray-700">In Stock</label>
                </div>

                {/* Description */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={newProduct.description}
                    onChange={handleInputChange}
                    rows="4"
                    className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all duration-300 hover:bg-white/90 shadow-sm resize-none"
                    placeholder="Enter product description"
                  />
                </div>

                {/* Image Upload */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Product Images
                  </label>
                  <div className="border-2 border-dashed border-gray-300/50 rounded-2xl p-8 text-center bg-gradient-to-br from-blue-50/30 to-purple-50/30 hover:from-blue-50/50 hover:to-purple-50/50 transition-all duration-300">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageSelect}
                      className="hidden"
                      id="product-images"
                    />
                    <label
                      htmlFor="product-images"
                      className="cursor-pointer flex flex-col items-center justify-center space-y-4"
                    >
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center">
                        <Upload className="w-8 h-8 text-gray-500" />
                      </div>
                      <div className="space-y-2">
                        <span className="text-sm font-medium text-gray-700">
                          Click to upload images or drag and drop
                        </span>
                        <span className="text-xs text-gray-500 block">
                          PNG, JPG, GIF, WEBP up to 5MB each
                        </span>
                      </div>
                    </label>
                  </div>

                  {/* Selected Images Preview */}
                  {productImages.length > 0 && (
                    <div className="mt-6">
                      <h4 className="text-sm font-semibold text-gray-700 mb-4">
                        Selected Images ({productImages.length})
                      </h4>
                      <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                        {productImages.map((image, index) => (
                          <div key={index} className="relative group">
                            <img
                              src={URL.createObjectURL(image)}
                              alt={`Preview ${index + 1}`}
                              className="w-full aspect-square object-cover rounded-xl border-2 border-white shadow-md"
                            />
                            <button
                              type="button"
                              onClick={() => removeImage(index)}
                              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-red-600 shadow-lg"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex justify-end space-x-4 pt-6 border-t border-gray-100/50">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-300 font-medium"
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-xl hover:from-emerald-700 hover:to-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 font-medium flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:hover:scale-100"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Creating...</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-5 h-5" />
                      <span>Create Product</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Product Modal */}
      {isEditModalOpen && editingProduct && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/20">
            <div className="p-6 border-b border-gray-100/50 bg-gradient-to-r from-blue-500/5 to-indigo-500/5">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">Edit Product</h3>
                <button 
                  onClick={closeEditModal}
                  className="text-gray-400 hover:text-gray-600 transition-all duration-300 p-2 hover:bg-gray-100 rounded-xl"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <form onSubmit={handleEditSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Product Name */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={editingProduct.name || ''}
                    onChange={handleEditInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all duration-300 hover:bg-white/90 shadow-sm"
                    placeholder="Enter product name"
                  />
                </div>

                {/* Price */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Price (₹) *
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={editingProduct.price || ''}
                    onChange={handleEditInputChange}
                    required
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all duration-300 hover:bg-white/90 shadow-sm"
                    placeholder="0.00"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Category
                  </label>
                  <input
                    type="text"
                    name="category"
                    value={editingProduct.category || ''}
                    onChange={handleEditInputChange}
                    className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all duration-300 hover:bg-white/90 shadow-sm"
                    placeholder="Enter category"
                  />
                </div>

                {/* Rating */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Rating
                  </label>
                  <input
                    type="number"
                    name="rating"
                    value={editingProduct.rating || 0}
                    onChange={handleEditInputChange}
                    min="0"
                    max="5"
                    step="0.1"
                    className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all duration-300 hover:bg-white/90 shadow-sm"
                    placeholder="0.0"
                  />
                </div>

                {/* Reviews */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Reviews
                  </label>
                  <input
                    type="number"
                    name="reviews"
                    value={editingProduct.reviews || 0}
                    onChange={handleEditInputChange}
                    min="0"
                    className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all duration-300 hover:bg-white/90 shadow-sm"
                    placeholder="0"
                  />
                </div>

                {/* In Stock */}
                <div className="flex items-center space-x-3 bg-gray-50/50 p-4 rounded-xl">
                  <input
                    type="checkbox"
                    name="inStock"
                    checked={editingProduct.inStock || false}
                    onChange={handleEditInputChange}
                    className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500 transition-all duration-200"
                  />
                  <label className="text-sm font-medium text-gray-700">In Stock</label>
                </div>

                {/* Description */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={editingProduct.description || ''}
                    onChange={handleEditInputChange}
                    rows="4"
                    className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all duration-300 hover:bg-white/90 shadow-sm resize-none"
                    placeholder="Enter product description"
                  />
                </div>

                {/* Current Images */}
                {editingProduct.image && editingProduct.image.length > 0 && (
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Current Images
                      {imagesToDelete.length > 0 && (
                        <span className="text-red-600 ml-2 text-xs bg-red-100 px-2 py-1 rounded-full">
                          {imagesToDelete.length} marked for deletion
                        </span>
                      )}
                    </label>
                    <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                      {editingProduct.image.map((image, index) => {
                        const isMarkedForDeletion = imagesToDelete.includes(image);
                        return (
                          <div key={index} className={`relative group transition-all duration-300 ${isMarkedForDeletion ? 'opacity-50 scale-95' : ''}`}>
                            <div className={`border-2 rounded-xl overflow-hidden ${isMarkedForDeletion ? 'border-red-400' : 'border-white'}`}>
                              <img
                                src={`http://localhost/ecommerce/${image}`}
                                alt={`Product ${index + 1}`}
                                className="w-full aspect-square object-cover"
                                onError={(e) => {
                                  e.target.src = 'https://via.placeholder.com/64x64?text=Error';
                                }}
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() => isMarkedForDeletion ? restoreImage(image) : handleDeleteImage(image)}
                              className={`absolute -top-2 -right-2 rounded-full p-1.5 transition-all duration-200 shadow-lg ${
                                isMarkedForDeletion 
                                  ? 'bg-emerald-500 text-white hover:bg-emerald-600' 
                                  : 'bg-red-500 text-white hover:bg-red-600'
                              }`}
                            >
                              {isMarkedForDeletion ? (
                                <span className="text-xs font-bold">↻</span>
                              ) : (
                                <Trash2 className="w-3 h-3" />
                              )}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* New Image Upload */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Add New Images
                  </label>
                  <div className="border-2 border-dashed border-gray-300/50 rounded-2xl p-8 text-center bg-gradient-to-br from-blue-50/30 to-purple-50/30 hover:from-blue-50/50 hover:to-purple-50/50 transition-all duration-300">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleNewImageSelect}
                      className="hidden"
                      id="edit-product-images"
                    />
                    <label
                      htmlFor="edit-product-images"
                      className="cursor-pointer flex flex-col items-center justify-center space-y-4"
                    >
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center">
                        <Upload className="w-8 h-8 text-gray-500" />
                      </div>
                      <div className="space-y-2">
                        <span className="text-sm font-medium text-gray-700">
                          Click to upload new images
                        </span>
                        <span className="text-xs text-gray-500 block">
                          PNG, JPG, GIF, WEBP up to 5MB each
                        </span>
                      </div>
                    </label>
                  </div>

                  {/* New Images Preview */}
                  {newProductImages.length > 0 && (
                    <div className="mt-6">
                      <h4 className="text-sm font-semibold text-gray-700 mb-4">
                        New Images ({newProductImages.length})
                      </h4>
                      <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                        {newProductImages.map((image, index) => (
                          <div key={index} className="relative group">
                            <img
                              src={URL.createObjectURL(image)}
                              alt={`New preview ${index + 1}`}
                              className="w-full aspect-square object-cover rounded-xl border-2 border-white shadow-md"
                            />
                            <button
                              type="button"
                              onClick={() => removeNewImage(index)}
                              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-red-600 shadow-lg"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex justify-end space-x-4 pt-6 border-t border-gray-100/50">
                <button
                  type="button"
                  onClick={closeEditModal}
                  className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-300 font-medium"
                  disabled={isUpdating}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 font-medium flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:hover:scale-100"
                >
                  {isUpdating ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Updating...</span>
                    </>
                  ) : (
                    <>
                      <Edit className="w-5 h-5" />
                      <span>Update Product</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }

        .animate-slideUp {
          animation: slideUp 0.6s ease-out;
        }

        .animate-slideDown {
          animation: slideDown 0.6s ease-out;
        }

        .shimmer {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
        }

        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </>
  );
}

export default ProductsTab;