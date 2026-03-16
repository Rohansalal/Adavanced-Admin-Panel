'use client';

import React, { useState, useEffect } from 'react';
import { FiEdit, FiTrash2, FiEye, FiGrid, FiList, FiFilter, FiSearch } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Alert } from '@/components/ui/Alert';
import Modal from '@/components/ui/Modal';
import Link from 'next/link';

interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category: string;
  description: string;
  image?: string;
}

interface ProductListProps {
  onDelete?: (id: string) => void;
}

export default function ProductList({ onDelete }: ProductListProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    category: '',
    brand: '',
    status: '',
    minPrice: '',
    maxPrice: '',
    inStock: false
  });

  useEffect(() => {
    // Fetch products (simulated)
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate API call to fetch products
      setTimeout(() => {
        setProducts([
          {
            id: '1',
            name: 'Wireless Headphones',
            sku: 'WH-001',
            price: 99.99,
            stockQuantity: 25,
            category: 'Electronics',
            brand: 'AudioTech',
            status: 'active',
            image: '/assets/images/placeholder.jpg'
          },
          {
            id: '2',
            name: 'Smart Watch',
            sku: 'SW-002',
            price: 149.99,
            stockQuantity: 15,
            category: 'Electronics',
            brand: 'TechGear',
            status: 'active',
            image: '/assets/images/placeholder.jpg'
          },
          {
            id: '3',
            name: 'Bluetooth Speaker',
            sku: 'BS-003',
            price: 79.99,
            stockQuantity: 0,
            category: 'Electronics',
            brand: 'AudioTech',
            status: 'inactive',
            image: '/assets/images/placeholder.jpg'
          },
          {
            id: '4',
            name: 'Laptop Backpack',
            sku: 'LB-004',
            price: 49.99,
            stockQuantity: 50,
            category: 'Accessories',
            brand: 'TravelGear',
            status: 'active',
            image: '/assets/images/placeholder.jpg'
          },
          {
            id: '5',
            name: 'Wireless Mouse',
            sku: 'WM-005',
            price: 29.99,
            stockQuantity: 30,
            category: 'Electronics',
            brand: 'TechGear',
            status: 'active',
            image: '/assets/images/placeholder.jpg'
          }
        ]);
        setLoading(false);
      }, 1000);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch products');
      setLoading(false);
    }
  };

  const handleDeleteClick = (id: string) => {
    setProductToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!productToDelete) return;
    
    try {
      // Here you would call your API to delete the product
      // await api.products.delete(productToDelete);
      
      // For now, simulate a successful deletion
      setProducts(products.filter(product => product.id !== productToDelete));
      setIsDeleteModalOpen(false);
      setProductToDelete(null);
      
      // Call parent onDelete if provided
      if (onDelete) {
        onDelete(productToDelete);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to delete product');
      setIsDeleteModalOpen(false);
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    
    setFilters({
      ...filters,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    });
  };

  const applyFilters = () => {
    setIsFilterModalOpen(false);
    // In a real application, you would apply the filters to your API request
    // For now, we'll just close the modal
  };

  const resetFilters = () => {
    setFilters({
      category: '',
      brand: '',
      status: '',
      minPrice: '',
      maxPrice: '',
      inStock: false
    });
  };

  // Filter products based on search term
  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="p-6 text-center">Loading products...</div>;
  }

  if (error) {
    return <div className="p-6"><Alert variant="error">{error}</Alert></div>;
  }

  return (
    <div className="space-y-4">
      <div className="mb-6 flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiSearch className="text-gray-400" />
          </div>
          <Input
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Search products..."
            className="pl-10"
          />
        </div>
        
        <div className="flex space-x-3">
          <Button 
            onClick={() => setIsFilterModalOpen(true)} 
            className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            <FiFilter className="mr-2" />
            Filter
          </Button>
          
          <div className="flex rounded-md overflow-hidden border border-gray-300">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 ${viewMode === 'grid' ? 'bg-indigo-100 text-indigo-700' : 'bg-white text-gray-700'}`}
            >
              <FiGrid />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 ${viewMode === 'list' ? 'bg-indigo-100 text-indigo-700' : 'bg-white text-gray-700'}`}
            >
              <FiList />
            </button>
          </div>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow-sm">
          <p className="text-gray-500">No products found. Try adjusting your search or filters.</p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="relative h-48 bg-gray-200">
                {product.image ? (
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    No image
                  </div>
                )}
                
                <div className={`absolute top-2 right-2 px-2 py-1 text-xs font-medium rounded-full ${
                  product.status === 'active' ? 'bg-green-100 text-green-800' : 
                  product.status === 'inactive' ? 'bg-yellow-100 text-yellow-800' : 
                  'bg-gray-100 text-gray-800'
                }`}>
                  {product.status.charAt(0).toUpperCase() + product.status.slice(1)}
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="text-lg font-medium text-gray-900 truncate">{product.name}</h3>
                <p className="text-sm text-gray-500 mb-2">SKU: {product.sku}</p>
                
                <div className="flex justify-between items-center mb-3">
                  <p className="text-lg font-semibold text-gray-900">${product.price.toFixed(2)}</p>
                  <p className={`text-sm ${product.stockQuantity > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {product.stockQuantity > 0 ? `${product.stockQuantity} in stock` : 'Out of stock'}
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full">
                    {product.category}
                  </span>
                  <span className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full">
                    {product.brand}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <Link href={`/products/${product.id}`}>
                    <Button className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200 text-sm px-3 py-1">
                      <FiEye className="mr-1" size={14} />
                      View
                    </Button>
                  </Link>
                  
                  <div className="flex space-x-2">
                    <Link href={`/products/${product.id}/edit`}>
                      <Button className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200 text-sm px-3 py-1">
                        <FiEdit size={14} />
                      </Button>
                    </Link>
                    
                    <Button 
                      className="bg-red-100 text-red-700 hover:bg-red-200 text-sm px-3 py-1"
                      onClick={() => handleDeleteClick(product.id)}
                    >
                      <FiTrash2 size={14} />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  SKU
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stock
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.map(product => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 flex-shrink-0">
                        {product.image ? (
                          <img 
                            src={product.image} 
                            alt={product.name} 
                            className="h-10 w-10 rounded-full object-cover"
                          />
                        ) : (
                          <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-400">
                            <span className="text-xs">No img</span>
                          </div>
                        )}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{product.name}</div>
                        <div className="text-sm text-gray-500">{product.brand}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {product.sku}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">${product.price.toFixed(2)}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`text-sm ${product.stockQuantity > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {product.stockQuantity > 0 ? `${product.stockQuantity} in stock` : 'Out of stock'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      product.status === 'active' ? 'bg-green-100 text-green-800' : 
                      product.status === 'inactive' ? 'bg-yellow-100 text-yellow-800' : 
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {product.status.charAt(0).toUpperCase() + product.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {product.category}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end space-x-2">
                      <Link href={`/products/${product.id}`}>
                        <Button className="bg-gray-100 text-gray-700 hover:bg-gray-200 text-sm px-2 py-1">
                          <FiEye size={14} />
                        </Button>
                      </Link>
                      
                      <Link href={`/products/${product.id}/edit`}>
                        <Button className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200 text-sm px-2 py-1">
                          <FiEdit size={14} />
                        </Button>
                      </Link>
                      
                      <Button 
                        className="bg-red-100 text-red-700 hover:bg-red-200 text-sm px-2 py-1"
                        onClick={() => handleDeleteClick(product.id)}
                      >
                        <FiTrash2 size={14} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Filter Modal */}
      <Modal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        title="Filter Products"
        size="md"
      >
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              name="category"
              value={filters.category}
              onChange={handleFilterChange}
              className="w-full p-2 border border-gray-300 rounded-md"
            >
              <option value="">All Categories</option>
              <option value="Electronics">Electronics</option>
              <option value="Clothing">Clothing</option>
              <option value="Home & Kitchen">Home & Kitchen</option>
              <option value="Accessories">Accessories</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Brand</label>
            <select
              name="brand"
              value={filters.brand}
              onChange={handleFilterChange}
              className="w-full p-2 border border-gray-300 rounded-md"
            >
              <option value="">All Brands</option>
              <option value="AudioTech">AudioTech</option>
              <option value="TechGear">TechGear</option>
              <option value="TravelGear">TravelGear</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              name="status"
              value={filters.status}
              onChange={handleFilterChange}
              className="w-full p-2 border border-gray-300 rounded-md"
            >
              <option value="">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="draft">Draft</option>
            </select>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Min Price</label>
              <Input
                type="number"
                name="minPrice"
                value={filters.minPrice}
                onChange={handleFilterChange}
                placeholder="0"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Max Price</label>
              <Input
                type="number"
                name="maxPrice"
                value={filters.maxPrice}
                onChange={handleFilterChange}
                placeholder="1000"
              />
            </div>
          </div>
          
          <div className="flex items-center">
            <input
              type="checkbox"
              id="inStock"
              name="inStock"
              checked={filters.inStock}
              onChange={handleFilterChange}
              className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
            />
            <label htmlFor="inStock" className="ml-2 block text-sm text-gray-700">
              In Stock Only
            </label>
          </div>
          
          <div className="flex justify-end pt-4 space-x-3">
            <Button
              onClick={resetFilters}
              className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              Reset
            </Button>
            <Button
              onClick={applyFilters}
              className="bg-indigo-600 hover:bg-indigo-700 text-white"
            >
              Apply Filters
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Delete Product"
        size="sm"
      >
        <div className="p-6">
          <p className="mb-6">Are you sure you want to delete this product? This action cannot be undone.</p>
          <div className="flex justify-end space-x-3">
            <Button 
              className="bg-gray-100 text-gray-700 hover:bg-gray-200"
              onClick={() => setIsDeleteModalOpen(false)}
            >
              Cancel
            </Button>
            <Button 
              className="bg-red-600 hover:bg-red-700 text-white"
              onClick={confirmDelete}
            >
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}