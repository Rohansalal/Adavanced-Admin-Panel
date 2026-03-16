import axios from 'axios';
import { User } from '@/context/AuthContext';

// API base URL - use mock mode for development
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

// This flag enables mock data mode when true (no real API calls)
const USE_MOCK_DATA = true;

// Create an axios instance with default config
const instance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  // Do not use withCredentials to avoid CORS issues
  withCredentials: false,
  // Add timeout to prevent hanging requests
  timeout: 10000
});

// Add authorization token to requests
instance.interceptors.request.use(config => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
}, error => {
  console.error('Request error:', error);
  return Promise.reject(error);
});

// Handle token expiration or auth errors
instance.interceptors.response.use(
  response => response,
  error => {
    const originalRequest = error.config;
    
    // Handle network errors
    if (!error.response) {
      console.error('Network Error: No response from server. Please check if the backend server is running.');
      return Promise.reject(new Error('Network error. Please check your connection and ensure the server is running.'));
    }
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      // Redirect to login on auth error
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('userType');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Mock data for development
const MOCK_USERS = [
  {
    id: '1',
    firstName: 'Admin',
    lastName: 'User',
    email: 'admin@example.com',
    role: 'admin',
    permissions: ['all'],
    userType: 'admin',
    accessLevel: 'super-admin',
    isSuperAdmin: true,
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2023-01-01T00:00:00Z'
  },
  {
    id: '2',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    role: 'manager',
    permissions: ['view', 'edit'],
    userType: 'admin',
    accessLevel: 'manager',
    isSuperAdmin: false,
    createdAt: '2023-01-02T00:00:00Z',
    updatedAt: '2023-01-02T00:00:00Z'
  },
  {
    id: '3',
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane@example.com',
    role: 'staff',
    permissions: ['view'],
    userType: 'admin',
    accessLevel: 'staff',
    isSuperAdmin: false,
    createdAt: '2023-01-03T00:00:00Z',
    updatedAt: '2023-01-03T00:00:00Z'
  }
];

const MOCK_ORDERS = [
  {
    id: '1',
    customer: 'John Smith',
    status: 'completed',
    total: 99.99,
    items: 3,
    date: '2023-04-15T10:30:00Z'
  },
  {
    id: '2',
    customer: 'Jane Doe',
    status: 'processing',
    total: 149.99,
    items: 2,
    date: '2023-04-16T14:45:00Z'
  },
  {
    id: '3',
    customer: 'Bob Johnson',
    status: 'pending',
    total: 79.99,
    items: 1,
    date: '2023-04-14T09:15:00Z'
  },
  {
    id: '4',
    customer: 'Alice Brown',
    status: 'completed',
    total: 199.99,
    items: 4,
    date: '2023-04-13T16:20:00Z'
  },
  {
    id: '5',
    customer: 'Charlie Davis',
    status: 'cancelled',
    total: 49.99,
    items: 1,
    date: '2023-04-12T11:10:00Z'
  }
];

const MOCK_PRODUCTS = [
  {
    id: '1',
    productId: 'IK-BS-001',
    name: 'Handloom Cotton Bedsheet',
    sku: 'HCBS-001',
    price: 1999.99,
    mrp: 2499.99,
    stockQuantity: 25,
    batchNo: 'B2023-01',
    productType: '1', // Handloom
    category: '1', // Bedsheet
    subcategory: '1', // Cotton
    brand: 'indikriti',
    status: 'active',
    image: '/assets/images/placeholder.jpg'
  },
  {
    id: '2',
    productId: 'IK-TR-001',
    name: 'Linen Table Runner',
    sku: 'LTR-001',
    price: 799.99,
    mrp: 999.99,
    stockQuantity: 15,
    batchNo: 'B2023-02',
    productType: '1', // Handloom
    category: '2', // Runner
    subcategory: '3', // Linen
    brand: 'indikriti',
    status: 'active',
    image: '/assets/images/placeholder.jpg'
  },
  {
    id: '3',
    productId: 'WL-ST-001',
    name: 'Traditional Silk Suit',
    sku: 'TSS-001',
    price: 3999.99,
    mrp: 4999.99,
    stockQuantity: 8,
    batchNo: 'B2023-03',
    productType: '1', // Handloom
    category: '3', // Suits
    subcategory: '4', // Traditional
    brand: 'winsomeLane',
    status: 'active',
    image: '/assets/images/placeholder.jpg'
  },
  {
    id: '4',
    productId: 'WL-SH-001',
    name: 'Formal Shirt',
    sku: 'FS-001',
    price: 1499.99,
    mrp: 1799.99,
    stockQuantity: 30,
    batchNo: 'B2023-04',
    productType: '2', // Readymade
    category: '4', // Shirts
    subcategory: '',
    brand: 'winsomeLane',
    status: 'active',
    image: '/assets/images/placeholder.jpg'
  }
];

// Mock data for product hierarchy
const MOCK_PRODUCT_TYPES = [
  { id: '1', name: 'Handloom', description: 'Traditional handloom products' },
  { id: '2', name: 'Readymade', description: 'Ready to wear garments' }
];

const MOCK_CATEGORIES = [
  { id: '1', name: 'Bedsheet', productTypeId: '1', description: 'Handloom bedsheets' },
  { id: '2', name: 'Runner', productTypeId: '1', description: 'Table runners' },
  { id: '3', name: 'Suits', productTypeId: '1', description: 'Traditional suits' },
  { id: '4', name: 'Shirts', productTypeId: '2', description: 'Ready to wear shirts' }
];

const MOCK_SUBCATEGORIES = [
  { id: '1', name: 'Cotton', categoryId: '1', description: 'Cotton bedsheets' },
  { id: '2', name: 'Silk', categoryId: '1', description: 'Silk bedsheets' },
  { id: '3', name: 'Linen', categoryId: '2', description: 'Linen table runners' },
  { id: '4', name: 'Traditional', categoryId: '3', description: 'Traditional suits' },
  { id: '5', name: 'Modern', categoryId: '3', description: 'Modern suits' }
];

// Authentication endpoints
const auth = {
  login: async (email?: string, password?: string, userType: 'admin' = 'admin') => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      // Store mock token
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', 'mock-jwt-token');
        localStorage.setItem('userType', 'admin');
      }
      return {
        success: true,
        token: 'mock-jwt-token',
        user: MOCK_USERS[0],
        userType: 'admin'
      };
    }

    try {
      const response = await instance.post('/auth/login', { email, password, userType });
      return response.data;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  logout: async () => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));
      // Clear mock token
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('userType');
      }
      return { success: true };
    }

    try {
      const response = await instance.post('/auth/logout');
      return response.data;
    } catch (error) {
      console.error('Logout error:', error);
      // Still clear local storage on error
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('userType');
      }
      throw error;
    }
  },

  getMe: async () => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));
      return { 
        success: true,
        data: {
          user: MOCK_USERS[0],
          userType: 'admin'
        }
      };
    }

    try {
      const response = await instance.get('/auth/me');
      return response.data;
    } catch (error) {
      console.error('Get user error:', error);
      throw error;
    }
  }
};

// User management endpoints
const users = {
  getAll: async (params: any = {}) => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      return { 
        success: true, 
        data: { 
          users: MOCK_USERS,
          total: MOCK_USERS.length,
          page: 1,
          limit: 10,
          totalPages: 1
        } 
      };
    }

    try {
      const response = await instance.get('/users', { params });
      return response.data;
    } catch (error) {
      console.error('Get users error:', error);
      throw error;
    }
  },

  getById: async (id: string | number) => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));
      const user = MOCK_USERS.find(user => user.id === id.toString());
      return { 
        success: !!user, 
        data: user || null
      };
    }

    try {
      const response = await instance.get(`/users/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Get user ${id} error:`, error);
      throw error;
    }
  },

  create: async (userData: any) => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      return { 
        success: true, 
        message: 'User created successfully',
        data: {
          ...userData,
          id: Math.random().toString(36).substring(2, 9)
        }
      };
    }

    try {
      const response = await instance.post('/users', userData);
      return response.data;
    } catch (error) {
      console.error('Create user error:', error);
      throw error;
    }
  },

  update: async (id: string | number, userData: any) => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      return { 
        success: true, 
        message: 'User updated successfully',
        data: {
          ...userData,
          id
        }
      };
    }

    try {
      const response = await instance.put(`/users/${id}`, userData);
      return response.data;
    } catch (error) {
      console.error(`Update user ${id} error:`, error);
      throw error;
    }
  },

  delete: async (id: string | number) => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      return { 
        success: true, 
        message: 'User deleted successfully'
      };
    }

    try {
      const response = await instance.delete(`/users/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Delete user ${id} error:`, error);
      throw error;
    }
  }
};

// Products endpoints
const products = {
  getAll: async (params: any = {}) => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      return { 
        success: true, 
        data: { 
          products: MOCK_PRODUCTS,
          total: MOCK_PRODUCTS.length,
          page: 1,
          limit: 10,
          totalPages: 1
        } 
      };
    }

    try {
      const response = await instance.get('/products', { params });
      return response.data;
    } catch (error) {
      console.error('Get products error:', error);
      throw error;
    }
  },

  getById: async (id: string | number) => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));
      const product = MOCK_PRODUCTS.find(product => product.id === id.toString());
      return { 
        success: !!product, 
        data: product || null
      };
    }

    try {
      const response = await instance.get(`/products/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Get product ${id} error:`, error);
      throw error;
    }
  },

  create: async (productData: any) => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      return { 
        success: true, 
        message: 'Product created successfully',
        data: {
          ...productData,
          id: Math.random().toString(36).substring(2, 9)
        }
      };
    }

    try {
      const response = await instance.post('/products', productData);
      return response.data;
    } catch (error) {
      console.error('Create product error:', error);
      throw error;
    }
  },

  update: async (id: string | number, productData: any) => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      return { 
        success: true, 
        message: 'Product updated successfully',
        data: {
          ...productData,
          id
        }
      };
    }

    try {
      const response = await instance.put(`/products/${id}`, productData);
      return response.data;
    } catch (error) {
      console.error(`Update product ${id} error:`, error);
      throw error;
    }
  },

  delete: async (id: string | number) => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      return { 
        success: true, 
        message: 'Product deleted successfully'
      };
    }

    try {
      const response = await instance.delete(`/products/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Delete product ${id} error:`, error);
      throw error;
    }
  }
};

// Product Types endpoints
const productTypes = {
  getAll: async () => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 400));
      return {
        success: true,
        data: MOCK_PRODUCT_TYPES
      };
    }

    try {
      const response = await instance.get('/product-types');
      return response.data;
    } catch (error) {
      console.error('Get product types error:', error);
      throw error;
    }
  },

  getById: async (id: string | number) => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));
      const productType = MOCK_PRODUCT_TYPES.find(type => type.id === id.toString());
      return {
        success: !!productType,
        data: productType || null
      };
    }

    try {
      const response = await instance.get(`/product-types/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Get product type ${id} error:`, error);
      throw error;
    }
  },

  create: async (data: any) => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      return {
        success: true,
        message: 'Product type created successfully',
        data: {
          ...data,
          id: Math.random().toString(36).substring(2, 9)
        }
      };
    }

    try {
      const response = await instance.post('/product-types', data);
      return response.data;
    } catch (error) {
      console.error('Create product type error:', error);
      throw error;
    }
  },

  update: async (id: string | number, data: any) => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      return {
        success: true,
        message: 'Product type updated successfully',
        data: {
          ...data,
          id
        }
      };
    }

    try {
      const response = await instance.put(`/product-types/${id}`, data);
      return response.data;
    } catch (error) {
      console.error(`Update product type ${id} error:`, error);
      throw error;
    }
  },

  delete: async (id: string | number) => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      return {
        success: true,
        message: 'Product type deleted successfully'
      };
    }

    try {
      const response = await instance.delete(`/product-types/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Delete product type ${id} error:`, error);
      throw error;
    }
  }
};

// Categories endpoints
const categories = {
  getAll: async () => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 400));
      return {
        success: true,
        data: MOCK_CATEGORIES
      };
    }

    try {
      const response = await instance.get('/categories');
      return response.data;
    } catch (error) {
      console.error('Get categories error:', error);
      throw error;
    }
  },

  getByProductType: async (productTypeId: string | number) => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 400));
      const filteredCategories = MOCK_CATEGORIES.filter(
        category => category.productTypeId === productTypeId.toString()
      );
      return {
        success: true,
        data: filteredCategories
      };
    }

    try {
      const response = await instance.get(`/categories/by-product-type/${productTypeId}`);
      return response.data;
    } catch (error) {
      console.error(`Get categories by product type ${productTypeId} error:`, error);
      throw error;
    }
  },

  create: async (data: any) => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      return {
        success: true,
        message: 'Category created successfully',
        data: {
          ...data,
          id: Math.random().toString(36).substring(2, 9)
        }
      };
    }

    try {
      const response = await instance.post('/categories', data);
      return response.data;
    } catch (error) {
      console.error('Create category error:', error);
      throw error;
    }
  },

  update: async (id: string | number, data: any) => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      return {
        success: true,
        message: 'Category updated successfully',
        data: {
          ...data,
          id
        }
      };
    }

    try {
      const response = await instance.put(`/categories/${id}`, data);
      return response.data;
    } catch (error) {
      console.error(`Update category ${id} error:`, error);
      throw error;
    }
  },

  delete: async (id: string | number) => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      return {
        success: true,
        message: 'Category deleted successfully'
      };
    }

    try {
      const response = await instance.delete(`/categories/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Delete category ${id} error:`, error);
      throw error;
    }
  }
};

// Subcategories endpoints
const subcategories = {
  getAll: async () => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 400));
      return {
        success: true,
        data: MOCK_SUBCATEGORIES
      };
    }

    try {
      const response = await instance.get('/subcategories');
      return response.data;
    } catch (error) {
      console.error('Get subcategories error:', error);
      throw error;
    }
  },

  getByCategory: async (categoryId: string | number) => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 400));
      const filteredSubcategories = MOCK_SUBCATEGORIES.filter(
        subcategory => subcategory.categoryId === categoryId.toString()
      );
      return {
        success: true,
        data: filteredSubcategories
      };
    }

    try {
      const response = await instance.get(`/subcategories/by-category/${categoryId}`);
      return response.data;
    } catch (error) {
      console.error(`Get subcategories by category ${categoryId} error:`, error);
      throw error;
    }
  },

  create: async (data: any) => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      return {
        success: true,
        message: 'Subcategory created successfully',
        data: {
          ...data,
          id: Math.random().toString(36).substring(2, 9)
        }
      };
    }

    try {
      const response = await instance.post('/subcategories', data);
      return response.data;
    } catch (error) {
      console.error('Create subcategory error:', error);
      throw error;
    }
  },

  update: async (id: string | number, data: any) => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      return {
        success: true,
        message: 'Subcategory updated successfully',
        data: {
          ...data,
          id
        }
      };
    }

    try {
      const response = await instance.put(`/subcategories/${id}`, data);
      return response.data;
    } catch (error) {
      console.error(`Update subcategory ${id} error:`, error);
      throw error;
    }
  },

  delete: async (id: string | number) => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      return {
        success: true,
        message: 'Subcategory deleted successfully'
      };
    }

    try {
      const response = await instance.delete(`/subcategories/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Delete subcategory ${id} error:`, error);
      throw error;
    }
  }
};

// Orders endpoints
const orders = {
  getAll: async (params: any = {}) => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      return { 
        success: true, 
        data: { 
          orders: MOCK_ORDERS,
          total: MOCK_ORDERS.length,
          page: 1,
          limit: 10,
          totalPages: 1
        } 
      };
    }

    try {
      const response = await instance.get('/orders', { params });
      return response.data;
    } catch (error) {
      console.error('Get orders error:', error);
      throw error;
    }
  },

  getById: async (id: string | number) => {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));
      const order = MOCK_ORDERS.find(order => order.id === id.toString());
      return { 
        success: !!order, 
        data: order || null
      };
    }

    try {
      const response = await instance.get(`/orders/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Get order ${id} error:`, error);
      throw error;
    }
  }
};

// Export API functions
const api = {
  auth,
  users,
  products,
  productTypes,
  categories,
  subcategories,
  orders
};

export default api;