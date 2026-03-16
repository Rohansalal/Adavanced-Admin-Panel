'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { FiUpload, FiX } from 'react-icons/fi';
import { Button, Input, Alert } from '@/components/ui';
import api from '@/utils/api';

interface ProductFormData {
  name: string;
  price: number;
  quantity: number;
  description: string;
  category: string;
  image: FileList | null;
}

interface Category {
  id: number;
  name: string;
  children: Category[];
}

export default function ProductUploadForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ProductFormData>();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  const onSubmit = async (data: ProductFormData) => {
    try {
      setIsLoading(true);
      setError('');
      
      // Handle form submission
      console.log('Form data:', data);
      
      // Show success message
      setSuccess('Product added successfully');
      reset();
      setSelectedImage(null);
    } catch (err) {
      setError('Failed to add product');
    } finally {
      setIsLoading(false);
    }
  };
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const categoryId = e.target.value;
    setSelectedCategory(categoryId);
    const category = categories.find(c => c.id.toString() === categoryId);
    setSubcategories(category?.children || []);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      if (files.length > 5) {
        setError('Maximum 5 images allowed');
        return;
      }
      setSelectedImages(Array.from(files));
    }
  };

  const removeImage = (index: number) => {
    setSelectedImages(prev => prev.filter((_, i) => i !== index));
  };

  const onSubmit = async (data: ProductFormData) => {
    setIsLoading(true);
    setError('');
    setSuccess('');

    if (!selectedImages.length) {
      setError('At least one image is required');
      setIsLoading(false);
      return;
    }

    try {
      const formData = new FormData();
      Object.keys(data).forEach(key => {
        if (key !== 'images') {
          formData.append(key, data[key as keyof ProductFormData].toString());
        }
      });

      selectedImages.forEach((image, index) => {
        formData.append(`images`, image);
      });

      const response = await api.products.create(formData);

      if (response.success) {
        setSuccess('Product created successfully');
        reset();
        setSelectedImages([]);
      } else {
        setError(response.message || 'Failed to create product');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred while creating the product');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {error && <Alert type="error" message={error} />}
      {success && <Alert type="success" message={success} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Input
            label="Product ID"
            {...register('productId', { 
              required: 'Product ID is required',
              pattern: {
                value: /^[A-Za-z0-9-_]+$/,
                message: 'Product ID can only contain letters, numbers, hyphens and underscores'
              }
            })}
            error={errors.productId?.message}
          />
        </div>

        <div>
          <Input
            label="SKU"
            {...register('sku', { required: 'SKU is required' })}
            error={errors.sku?.message}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Brand</label>
          <select
            {...register('brand', { required: 'Brand is required' })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          >
            <option value="">Select Brand</option>
            <option value="indikriti">Indikriti</option>
            <option value="winsomeLane">Winsome Lane</option>
          </select>
          {errors.brand && <p className="mt-1 text-sm text-red-600">{errors.brand.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Category</label>
          <select
            {...register('category', { required: 'Category is required' })}
            onChange={handleCategoryChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          >
            <option value="">Select Category</option>
            {categories.map(category => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </select>
          {errors.category && <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Subcategory</label>
          <select
            {...register('subcategory', { required: 'Subcategory is required' })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          >
            <option value="">Select Subcategory</option>
            {subcategories.map(subcategory => (
              <option key={subcategory.id} value={subcategory.id}>{subcategory.name}</option>
            ))}
          </select>
          {errors.subcategory && <p className="mt-1 text-sm text-red-600">{errors.subcategory.message}</p>}
        </div>

        <div>
          <Input
            type="number"
            label="MRP"
            {...register('mrp', { 
              required: 'MRP is required',
              min: { value: 0, message: 'MRP must be greater than 0' }
            })}
            error={errors.mrp?.message}
          />
        </div>

        <div>
          <Input
            type="number"
            label="Quantity"
            {...register('quantity', { 
              required: 'Quantity is required',
              min: { value: 0, message: 'Quantity must be greater than 0' }
            })}
            error={errors.quantity?.message}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Description</label>
        <textarea
          {...register('description', { required: 'Description is required' })}
          rows={4}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        />
        {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Product Images</label>
        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
          <div className="space-y-1 text-center">
            <FiUpload className="mx-auto h-12 w-12 text-gray-400" />
            <div className="flex text-sm text-gray-600">
              <label className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
                <span>Upload images</span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageChange}
                  className="sr-only"
                />
              </label>
              <p className="pl-1">or drag and drop</p>
            </div>
            <p className="text-xs text-gray-500">PNG, JPG, GIF up to 5 images</p>
          </div>
        </div>

        {selectedImages.length > 0 && (
          <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-4">
            {selectedImages.map((image, index) => (
              <div key={index} className="relative">
                <img
                  src={URL.createObjectURL(image)}
                  alt={`Preview ${index + 1}`}
                  className="h-24 w-24 object-cover rounded-md"
                />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"
                >
                  <FiX size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex justify-end">
        <Button
          type="submit"
          disabled={isLoading}
          className="bg-indigo-600 hover:bg-indigo-700 text-white"
        >
          {isLoading ? 'Creating...' : 'Create Product'}
        </Button>
      </div>
    </form>
  );
}