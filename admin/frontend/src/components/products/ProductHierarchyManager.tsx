'use client';

import React, { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiChevronRight, FiChevronDown } from 'react-icons/fi';
import { Button, Input, Alert, Modal } from '@/components/ui';
import api from '@/utils/api';

// Define interfaces for the hierarchy
interface ProductType {
  id: string;
  name: string;
  description?: string;
}

interface Category {
  id: string;
  name: string;
  productTypeId: string;
  description?: string;
}

interface Subcategory {
  id: string;
  name: string;
  categoryId: string;
  description?: string;
}

interface ProductHierarchyManagerProps {
  onSelect?: (data: { productType: string, category: string, subcategory: string }) => void;
  mode?: 'view' | 'manage';
}

export default function ProductHierarchyManager({ 
  onSelect, 
  mode = 'view' 
}: ProductHierarchyManagerProps) {
  // State for the hierarchy data
  const [productTypes, setProductTypes] = useState<ProductType[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  
  // State for expanded items
  const [expandedTypes, setExpandedTypes] = useState<Record<string, boolean>>({});
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});
  
  // State for selection
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);
  
  // State for modal forms
  const [isTypeModalOpen, setIsTypeModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [isSubcategoryModalOpen, setIsSubcategoryModalOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  
  // State for loading and errors
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    fetchProductTypes();
  }, []);

  // Fetch product types from API
  const fetchProductTypes = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // In a real app, you'd use api.productTypes.getAll() 
      // Using mock data for development
      setTimeout(() => {
        const mockTypes: ProductType[] = [
          { id: '1', name: 'Handloom', description: 'Traditional handloom products' },
          { id: '2', name: 'Readymade', description: 'Ready to wear garments' }
        ];
        setProductTypes(mockTypes);
        setLoading(false);
      }, 500);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch product types');
      setLoading(false);
    }
  };

  // Fetch categories for a product type
  const fetchCategories = async (productTypeId: string) => {
    setLoading(true);
    setError(null);
    
    try {
      // In a real app, you'd use api.categories.getByType(productTypeId)
      // Using mock data for development
      setTimeout(() => {
        const mockCategories: Category[] = [
          { id: '1', name: 'Bedsheet', productTypeId: '1', description: 'Handloom bedsheets' },
          { id: '2', name: 'Runner', productTypeId: '1', description: 'Table runners' },
          { id: '3', name: 'Suits', productTypeId: '1', description: 'Traditional suits' },
          { id: '4', name: 'Shirts', productTypeId: '2', description: 'Ready to wear shirts' }
        ].filter(cat => cat.productTypeId === productTypeId);
        
        setCategories(mockCategories);
        setLoading(false);
      }, 500);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch categories');
      setLoading(false);
    }
  };

  // Fetch subcategories for a category
  const fetchSubcategories = async (categoryId: string) => {
    setLoading(true);
    setError(null);
    
    try {
      // In a real app, you'd use api.subcategories.getByCategory(categoryId)
      // Using mock data for development
      setTimeout(() => {
        const mockSubcategories: Subcategory[] = [
          { id: '1', name: 'Cotton', categoryId: '1', description: 'Cotton bedsheets' },
          { id: '2', name: 'Silk', categoryId: '1', description: 'Silk bedsheets' },
          { id: '3', name: 'Linen', categoryId: '2', description: 'Linen table runners' },
          { id: '4', name: 'Traditional', categoryId: '3', description: 'Traditional suits' },
          { id: '5', name: 'Modern', categoryId: '3', description: 'Modern suits' }
        ].filter(sub => sub.categoryId === categoryId);
        
        setSubcategories(mockSubcategories);
        setLoading(false);
      }, 500);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch subcategories');
      setLoading(false);
    }
  };

  // Toggle expansion of a product type
  const toggleProductType = (id: string) => {
    setExpandedTypes(prev => {
      const newExpanded = { ...prev, [id]: !prev[id] };
      
      // Fetch categories if expanding
      if (newExpanded[id]) {
        fetchCategories(id);
      }
      
      return newExpanded;
    });
  };

  // Toggle expansion of a category
  const toggleCategory = (id: string) => {
    setExpandedCategories(prev => {
      const newExpanded = { ...prev, [id]: !prev[id] };
      
      // Fetch subcategories if expanding
      if (newExpanded[id]) {
        fetchSubcategories(id);
      }
      
      return newExpanded;
    });
  };

  // Select a product type
  const selectProductType = (id: string) => {
    setSelectedType(id);
    setSelectedCategory(null);
    setSelectedSubcategory(null);
    
    if (onSelect) {
      onSelect({ productType: id, category: '', subcategory: '' });
    }
  };

  // Select a category
  const selectCategory = (id: string) => {
    setSelectedCategory(id);
    setSelectedSubcategory(null);
    
    if (onSelect) {
      onSelect({ 
        productType: selectedType || '', 
        category: id, 
        subcategory: '' 
      });
    }
  };

  // Select a subcategory
  const selectSubcategory = (id: string) => {
    setSelectedSubcategory(id);
    
    if (onSelect) {
      onSelect({ 
        productType: selectedType || '', 
        category: selectedCategory || '', 
        subcategory: id 
      });
    }
  };

  // Handle form submit for new product type
  const handleTypeSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const description = formData.get('description') as string;
    
    if (isEditing && currentItem) {
      // Update existing type
      const updatedType = { ...currentItem, name, description };
      setProductTypes(prev => 
        prev.map(type => type.id === currentItem.id ? updatedType : type)
      );
    } else {
      // Add new type
      const newType = { 
        id: Math.random().toString(36).substring(2, 9), 
        name, 
        description 
      };
      setProductTypes(prev => [...prev, newType]);
    }
    
    setIsTypeModalOpen(false);
    setCurrentItem(null);
    setIsEditing(false);
    setSuccess('Product type saved successfully');
  };

  // Handle form submit for new category
  const handleCategorySubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const description = formData.get('description') as string;
    
    if (isEditing && currentItem) {
      // Update existing category
      const updatedCategory = { ...currentItem, name, description };
      setCategories(prev => 
        prev.map(cat => cat.id === currentItem.id ? updatedCategory : cat)
      );
    } else {
      // Add new category
      const newCategory = { 
        id: Math.random().toString(36).substring(2, 9), 
        name, 
        description,
        productTypeId: selectedType || ''
      };
      setCategories(prev => [...prev, newCategory]);
    }
    
    setIsCategoryModalOpen(false);
    setCurrentItem(null);
    setIsEditing(false);
    setSuccess('Category saved successfully');
  };

  // Handle form submit for new subcategory
  const handleSubcategorySubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const description = formData.get('description') as string;
    
    if (isEditing && currentItem) {
      // Update existing subcategory
      const updatedSubcategory = { ...currentItem, name, description };
      setSubcategories(prev => 
        prev.map(sub => sub.id === currentItem.id ? updatedSubcategory : sub)
      );
    } else {
      // Add new subcategory
      const newSubcategory = { 
        id: Math.random().toString(36).substring(2, 9), 
        name, 
        description,
        categoryId: selectedCategory || ''
      };
      setSubcategories(prev => [...prev, newSubcategory]);
    }
    
    setIsSubcategoryModalOpen(false);
    setCurrentItem(null);
    setIsEditing(false);
    setSuccess('Subcategory saved successfully');
  };

  // Open edit modal for a product type
  const editProductType = (type: ProductType) => {
    setCurrentItem(type);
    setIsEditing(true);
    setIsTypeModalOpen(true);
  };

  // Open edit modal for a category
  const editCategory = (category: Category) => {
    setCurrentItem(category);
    setIsEditing(true);
    setIsCategoryModalOpen(true);
  };

  // Open edit modal for a subcategory
  const editSubcategory = (subcategory: Subcategory) => {
    setCurrentItem(subcategory);
    setIsEditing(true);
    setIsSubcategoryModalOpen(true);
  };

  // Delete a product type
  const deleteProductType = (id: string) => {
    setProductTypes(prev => prev.filter(type => type.id !== id));
    setSuccess('Product type deleted successfully');
  };

  // Delete a category
  const deleteCategory = (id: string) => {
    setCategories(prev => prev.filter(cat => cat.id !== id));
    setSuccess('Category deleted successfully');
  };

  // Delete a subcategory
  const deleteSubcategory = (id: string) => {
    setSubcategories(prev => prev.filter(sub => sub.id !== id));
    setSuccess('Subcategory deleted successfully');
  };

  if (loading && productTypes.length === 0) {
    return <div className="p-4 text-center">Loading...</div>;
  }

  return (
    <div className="space-y-4">
      {error && <Alert variant="error">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}
      
      {mode === 'manage' && (
        <div className="flex justify-end">
          <Button
            onClick={() => {
              setCurrentItem(null);
              setIsEditing(false);
              setIsTypeModalOpen(true);
            }}
          >
            <FiPlus className="mr-2" />
            Add Product Type
          </Button>
        </div>
      )}
      
      <div className="bg-white rounded-lg shadow-sm">
        {productTypes.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            No product types found. Add your first product type to get started.
          </div>
        ) : (
          <ul className="divide-y divide-gray-200">
            {productTypes.map(type => (
              <li key={type.id} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <button
                      onClick={() => toggleProductType(type.id)}
                      className="mr-2 text-gray-500 hover:text-gray-700"
                    >
                      {expandedTypes[type.id] ? <FiChevronDown /> : <FiChevronRight />}
                    </button>
                    <div
                      className={`cursor-pointer ${selectedType === type.id ? 'font-semibold text-indigo-600' : ''}`}
                      onClick={() => selectProductType(type.id)}
                    >
                      {type.name}
                    </div>
                  </div>
                  
                  {mode === 'manage' && (
                    <div className="flex space-x-2">
                      <button
                        onClick={() => editProductType(type)}
                        className="text-gray-500 hover:text-gray-700"
                      >
                        <FiEdit2 />
                      </button>
                      <button
                        onClick={() => deleteProductType(type.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <FiTrash2 />
                      </button>
                      <button
                        onClick={() => {
                          setSelectedType(type.id);
                          setCurrentItem(null);
                          setIsEditing(false);
                          setIsCategoryModalOpen(true);
                        }}
                        className="text-indigo-500 hover:text-indigo-700"
                      >
                        <FiPlus />
                      </button>
                    </div>
                  )}
                </div>
                
                {expandedTypes[type.id] && (
                  <div className="mt-2 pl-8">
                    {categories.length === 0 ? (
                      <div className="text-sm text-gray-500 py-2">
                        No categories found. Add your first category.
                      </div>
                    ) : (
                      <ul className="space-y-2">
                        {categories.map(category => (
                          <li key={category.id}>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <button
                                  onClick={() => toggleCategory(category.id)}
                                  className="mr-2 text-gray-500 hover:text-gray-700"
                                >
                                  {expandedCategories[category.id] ? <FiChevronDown /> : <FiChevronRight />}
                                </button>
                                <div
                                  className={`cursor-pointer ${selectedCategory === category.id ? 'font-semibold text-indigo-600' : ''}`}
                                  onClick={() => selectCategory(category.id)}
                                >
                                  {category.name}
                                </div>
                              </div>
                              
                              {mode === 'manage' && (
                                <div className="flex space-x-2">
                                  <button
                                    onClick={() => editCategory(category)}
                                    className="text-gray-500 hover:text-gray-700"
                                  >
                                    <FiEdit2 />
                                  </button>
                                  <button
                                    onClick={() => deleteCategory(category.id)}
                                    className="text-red-500 hover:text-red-700"
                                  >
                                    <FiTrash2 />
                                  </button>
                                  <button
                                    onClick={() => {
                                      setSelectedCategory(category.id);
                                      setCurrentItem(null);
                                      setIsEditing(false);
                                      setIsSubcategoryModalOpen(true);
                                    }}
                                    className="text-indigo-500 hover:text-indigo-700"
                                  >
                                    <FiPlus />
                                  </button>
                                </div>
                              )}
                            </div>
                            
                            {expandedCategories[category.id] && (
                              <div className="mt-1 pl-8">
                                {subcategories.length === 0 ? (
                                  <div className="text-sm text-gray-500 py-2">
                                    No subcategories found. Add your first subcategory.
                                  </div>
                                ) : (
                                  <ul className="space-y-1">
                                    {subcategories.map(subcategory => (
                                      <li key={subcategory.id}>
                                        <div className="flex items-center justify-between">
                                          <div
                                            className={`cursor-pointer ${selectedSubcategory === subcategory.id ? 'font-semibold text-indigo-600' : ''}`}
                                            onClick={() => selectSubcategory(subcategory.id)}
                                          >
                                            {subcategory.name}
                                          </div>
                                          
                                          {mode === 'manage' && (
                                            <div className="flex space-x-2">
                                              <button
                                                onClick={() => editSubcategory(subcategory)}
                                                className="text-gray-500 hover:text-gray-700"
                                              >
                                                <FiEdit2 />
                                              </button>
                                              <button
                                                onClick={() => deleteSubcategory(subcategory.id)}
                                                className="text-red-500 hover:text-red-700"
                                              >
                                                <FiTrash2 />
                                              </button>
                                            </div>
                                          )}
                                        </div>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
      
      {/* Product Type Modal */}
      <Modal
        isOpen={isTypeModalOpen}
        onClose={() => setIsTypeModalOpen(false)}
        title={isEditing ? "Edit Product Type" : "Add Product Type"}
      >
        <form onSubmit={handleTypeSubmit} className="space-y-4">
          <Input
            label="Name"
            name="name"
            defaultValue={currentItem?.name || ''}
            required
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              rows={3}
              defaultValue={currentItem?.description || ''}
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button
              type="button"
              onClick={() => setIsTypeModalOpen(false)}
              variant="outline"
            >
              Cancel
            </Button>
            <Button type="submit">
              {isEditing ? "Update" : "Save"}
            </Button>
          </div>
        </form>
      </Modal>
      
      {/* Category Modal */}
      <Modal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        title={isEditing ? "Edit Category" : "Add Category"}
      >
        <form onSubmit={handleCategorySubmit} className="space-y-4">
          <Input
            label="Name"
            name="name"
            defaultValue={currentItem?.name || ''}
            required
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              rows={3}
              defaultValue={currentItem?.description || ''}
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button
              type="button"
              onClick={() => setIsCategoryModalOpen(false)}
              variant="outline"
            >
              Cancel
            </Button>
            <Button type="submit">
              {isEditing ? "Update" : "Save"}
            </Button>
          </div>
        </form>
      </Modal>
      
      {/* Subcategory Modal */}
      <Modal
        isOpen={isSubcategoryModalOpen}
        onClose={() => setIsSubcategoryModalOpen(false)}
        title={isEditing ? "Edit Subcategory" : "Add Subcategory"}
      >
        <form onSubmit={handleSubcategorySubmit} className="space-y-4">
          <Input
            label="Name"
            name="name"
            defaultValue={currentItem?.name || ''}
            required
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              rows={3}
              defaultValue={currentItem?.description || ''}
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button
              type="button"
              onClick={() => setIsSubcategoryModalOpen(false)}
              variant="outline"
            >
              Cancel
            </Button>
            <Button type="submit">
              {isEditing ? "Update" : "Save"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
} 