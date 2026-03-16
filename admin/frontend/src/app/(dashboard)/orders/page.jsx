'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FiPlus } from 'react-icons/fi';
import { OrderList } from '@/components/orders/OrderList';
import { OrderFilters } from '@/components/orders/OrderFilters';
import { BulkOrderOps } from '@/components/orders/BulkOrderOps';
import { Button, Alert } from '@/components/ui';
import { api } from '@/lib/api';

export default function OrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOrders, setSelectedOrders] = useState([]);
  const [filters, setFilters] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 10
  });
  
  // List of companies for filter dropdown
  const [companies, setCompanies] = useState([]);

  // Fetch orders with pagination and filters
  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        // Construct query parameters
        const queryParams = new URLSearchParams();
        queryParams.append('page', pagination.currentPage);
        queryParams.append('limit', pagination.itemsPerPage);
        
        if (searchTerm) {
          queryParams.append('search', searchTerm);
        }
        
        // Add filters to query params
        Object.entries(filters).forEach(([key, value]) => {
          if (value) queryParams.append(key, value);
        });
        
        const response = await api.get(`/orders?${queryParams.toString()}`);
        
        setOrders(response.data.orders);
        setPagination({
          currentPage: response.data.currentPage,
          totalPages: response.data.totalPages,
          totalItems: response.data.totalItems,
          itemsPerPage: response.data.itemsPerPage
        });
      } catch (err) {
        console.error('Error fetching orders:', err);
        setError('Failed to load orders. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [pagination.currentPage, pagination.itemsPerPage, searchTerm, filters]);

  // Fetch companies for filter dropdown
  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const response = await api.get('/companies');
        setCompanies(response.data.map(company => company.name));
      } catch (err) {
        console.error('Error fetching companies:', err);
      }
    };

    fetchCompanies();
  }, []);

  // Handle page change
  const handlePageChange = (newPage) => {
    setPagination(prev => ({
      ...prev,
      currentPage: newPage
    }));
  };

  // Handle search
  const handleSearch = (term) => {
    setSearchTerm(term);
    setPagination(prev => ({
      ...prev,
      currentPage: 1 // Reset to first page on new search
    }));
  };

  // Handle filter changes
  const handleApplyFilters = (newFilters) => {
    setFilters(newFilters);
    setPagination(prev => ({
      ...prev,
      currentPage: 1 // Reset to first page on filter change
    }));
  };

  // Handle filter reset
  const handleResetFilters = () => {
    setFilters({});
    setPagination(prev => ({
      ...prev,
      currentPage: 1 // Reset to first page on filter reset
    }));
  };

  // Handle order selection for bulk operations
  const handleOrderSelection = (orderIds) => {
    setSelectedOrders(orderIds);
  };

  // Handle view order details
  const handleViewOrder = (orderId) => {
    router.push(`/orders/${orderId}`);
  };

  // Handle edit order
  const handleEditOrder = (orderId) => {
    router.push(`/orders/${orderId}/edit`);
  };

  // Handle order tracking
  const handleTrackOrder = (orderId) => {
    router.push(`/orders/${orderId}/tracking`);
  };

  // Handle order processing
  const handleProcessOrder = (orderId) => {
    router.push(`/orders/processing?id=${orderId}`);
  };

  // Handle bulk operations navigation
  const handleBulkOperations = () => {
    if (selectedOrders.length === 0) {
      setError('Please select at least one order to perform bulk operations');
      return;
    }
    
    const orderIds = selectedOrders.join(',');
    router.push(`/orders/bulk-operations?ids=${orderIds}`);
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col justify-between space-y-4 md:flex-row md:items-center md:space-y-0">
        <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
        <div className="flex space-x-2">
          <Button 
            onClick={() => router.push('/orders/processing')}
            variant="outline"
          >
            Process Orders
          </Button>
          <Button 
            onClick={() => router.push('/orders/bulk-operations')}
            variant="outline"
            disabled={selectedOrders.length === 0}
          >
            Bulk Operations
          </Button>
          <Button>
            <FiPlus className="mr-2 h-4 w-4" />
            Create Order
          </Button>
        </div>
      </div>

      {error && (
        <Alert variant="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <OrderFilters
            onApplyFilters={handleApplyFilters}
            onResetFilters={handleResetFilters}
            initialFilters={filters}
            companies={companies}
          />
        </div>

        <div className="lg:col-span-3">
          <OrderList
            orders={orders}
            loading={loading}
            pagination={pagination}
            onPageChange={handlePageChange}
            onSearch={handleSearch}
            searchTerm={searchTerm}
            onViewOrder={handleViewOrder}
            onEditOrder={handleEditOrder}
            onTrackOrder={handleTrackOrder}
            onProcessOrder={handleProcessOrder}
            onOrderSelection={handleOrderSelection}
            selectedOrders={selectedOrders}
          />
        </div>
      </div>

      {selectedOrders.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white p-4 shadow-md">
          <BulkOrderOps
            selectedCount={selectedOrders.length}
            onBulkOperations={handleBulkOperations}
            onClearSelection={() => setSelectedOrders([])}
          />
        </div>
      )}
    </div>
  );
}