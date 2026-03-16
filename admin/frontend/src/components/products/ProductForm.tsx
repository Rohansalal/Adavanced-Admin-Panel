'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { FiUpload, FiX, FiSave } from 'react-icons/fi';
import { Button, Input, Alert } from '@/components/ui';

interface ProductFormProps {
  initialData?: Product;
  onSubmit: (data: FormData) => void;
  isSubmitting: boolean;
}

interface Product {
  id?: string;
  name: string;
  sku: string;
  description: string;
  price: number;
  salePrice?: number;
  stockQuantity: number;
  category: string;
  brand: string;
  status: 'active' | 'inactive' | 'draft';
}

interface Category {
  id: string;
  name: string;
  children?: Category[];
}

export default function ProductForm({ initialData, onSubmit, isSubmitting }: ProductFormProps) {
  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<Product>({
    defaultValues: initialData || {
      name: '',
      sku: '',
      description: '',
      price: 0,
      stockQuantity: 0,
      category: '',
      brand: '',
      status: 'draft'
    }
  });
  
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [imagePreviewUrls, setImagePreviewUrls] = useState<string[]>([]);
  const [hasExistingImages, setHasExistingImages] = useState(false);

  useEffect(() => {
    // Reset form when initialData changes
    if (initialData) {
      reset(initialData);
      
      // If editing an existing product, it may have images
      if (initialData.id) {
        setHasExistingImages(true);
        // Fetch and display existing images here
      }
    }
    
    // Fetch categories (simulated)
    fetchCategories();
  }, [initialData, reset]);

  const fetchCategories = async () => {
    // Simulate API call to fetch categories
    setTimeout(() => {
      setCategories([
        { id: '1', name: 'Electronics' },
        { id: '2', name: 'Clothing' },
        { id: '3', name: 'Home & Kitchen' },
        { id: '4', name: 'Beauty & Personal Care' },
        { id: '5', name: 'Books' }
      ]);
    }, 500);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    
    const newFiles = Array.from(files);
    
    if (newFiles.length > 5) {
      alert('Maximum 5 images allowed');
      return;
    }
    
    setSelectedImages(newFiles);
    
    // Generate preview URLs
    const newImageUrls: string[] = [];
    
    newFiles.forEach(file => {
      const url = URL.createObjectURL(file);
      newImageUrls.push(url);
    });
    
    setImagePreviewUrls(newImageUrls);
  };

  const removeImage = (index: number) => {
    setSelectedImages(prev => {
      const newFiles = [...prev];
      newFiles.splice(index, 1);
      return newFiles;
    });
    
    setImagePreviewUrls(prev => {
      const newUrls = [...prev];
      URL.revokeObjectURL(newUrls[index]);
      newUrls.splice(index, 1);
      return newUrls;
    });
  };

  const handleFormSubmit = (data: Product) => {
    const formData = new FormData();
    
    // Add product data to FormData
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value.toString());
    });
    
    // Add images to FormData
    selectedImages.forEach((image, index) => {
      formData.append(`images`, image);
    });
    
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Input
            label="Product Name"
            {...register('name', { required: 'Product name is required' })}
            error={errors.name?.message}
            placeholder="Enter product name"
          />
        </div>

        <div>
          <Input
            label="SKU"
            {...register('sku', { required: 'SKU is required' })}
            error={errors.sku?.message}
            placeholder="Enter product SKU"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Brand</label>
          <select
            {...register('brand', { required: 'Brand is required' })}
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">Select Brand</option>
            <option value="Brand 1">Brand 1</option>
            <option value="Brand 2">Brand 2</option>
            <option value="Brand 3">Brand 3</option>
          </select>
          {errors.brand && <p className="mt-1 text-sm text-red-600">{errors.brand.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <select
            {...register('category', { required: 'Category is required' })}
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">Select Category</option>
            {categories.map(category => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </select>
          {errors.category && <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>}
        </div>

        <div>
          <Input
            type="number"
            label="Price"
            {...register('price', { 
              required: 'Price is required',
              min: { value: 0, message: 'Price must be greater than 0' }
            })}
            error={errors.price?.message}
            placeholder="0.00"
          />
        </div>

        <div>
          <Input
            type="number"
            label="Sale Price (Optional)"
            {...register('salePrice')}
            placeholder="0.00"
          />
        </div>

        <div>
          <Input
            type="number"
            label="Stock Quantity"
            {...register('stockQuantity', { 
              required: 'Stock quantity is required',
              min: { value: 0, message: 'Stock quantity must be 0 or greater' }
            })}
            error={errors.stockQuantity?.message}
            placeholder="0"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select
            {...register('status')}
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="draft">Draft</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          {...register('description', { required: 'Description is required' })}
          rows={4}
          className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Enter product description"
        ></textarea>
        {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Product Images</label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <input
            type="file"
            id="product-images"
            className="hidden"
            multiple
            accept="image/*"
            onChange={handleImageChange}
          />
          <label htmlFor="product-images" className="cursor-pointer">
            <div className="flex flex-col items-center justify-center space-y-2">
              <FiUpload className="h-8 w-8 text-gray-400" />
              <p className="text-sm text-gray-500">
                Drag and drop images here, or click to select files
              </p>
              <p className="text-xs text-gray-400">
                (Maximum 5 images, PNG, JPG or WEBP)
              </p>
              <Button 
                type="button"
                className="mt-2 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Select Files
              </Button>
            </div>
          </label>
        </div>

        {/* Image previews */}
        {imagePreviewUrls.length > 0 && (
          <div className="mt-4">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Selected Images</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {imagePreviewUrls.map((url, index) => (
                <div key={index} className="relative group">
                  <img 
                    src={url} 
                    alt={`Preview ${index + 1}`} 
                    className="w-full h-24 object-cover rounded-lg border border-gray-200"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <FiX size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-end pt-4">
        <Button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white"
          disabled={isSubmitting}
        >
          <FiSave className="mr-2" />
          {isSubmitting ? 'Saving...' : initialData?.id ? 'Update Product' : 'Create Product'}
        </Button>
      </div>
    </form>
  );
} 