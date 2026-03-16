'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { EnhancedProductForm } from '@/components/products/EnhancedProductForm';
import { Alert } from '@/components/ui';
import api from '@/utils/api';

export default function CreateProductPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true);
    setError(null);
    
    try {
      // Call the API to create a product
      const response = await api.products.create(formData);
      
      if (response.success) {
        // Redirect to product list on success
        router.push('/dashboard/products');
      } else {
        setError(response.message || 'Failed to create product');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred while creating the product');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Add New Product</h1>
        <p className="text-sm text-gray-500 mt-1">
          Fill in the details to add a new product to your inventory
        </p>
      </div>
      
      {error && <Alert variant="error">{error}</Alert>}
      
      <div className="bg-white rounded-lg shadow-sm p-6">
        <EnhancedProductForm
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
        />
      </div>
    </div>
  );
} 