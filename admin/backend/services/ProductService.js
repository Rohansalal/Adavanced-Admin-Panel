const { query } = require('../database/db-connection');
const path = require('path');
const fs = require('fs').promises;

class ProductService {
  // ========== PRODUCT TYPE METHODS ==========
  
  // Get all product types
  async getAllProductTypes() {
    try {
      return await query('SELECT * FROM product_types ORDER BY name');
    } catch (error) {
      console.error('Error fetching product types:', error);
      throw error;
    }
  }

  // Get product type by ID
  async getProductTypeById(id) {
    try {
      const results = await query('SELECT * FROM product_types WHERE id = ?', [id]);
      return results[0] || null;
    } catch (error) {
      console.error(`Error fetching product type ${id}:`, error);
      throw error;
    }
  }

  // Create product type
  async createProductType(data) {
    try {
      const { name, description } = data;
      const result = await query(
        'INSERT INTO product_types (name, description) VALUES (?, ?)',
        [name, description]
      );
      return {
        id: result.insertId,
        name,
        description
      };
    } catch (error) {
      console.error('Error creating product type:', error);
      throw error;
    }
  }

  // Update product type
  async updateProductType(id, data) {
    try {
      const { name, description } = data;
      await query(
        'UPDATE product_types SET name = ?, description = ? WHERE id = ?',
        [name, description, id]
      );
      return { id, ...data };
    } catch (error) {
      console.error(`Error updating product type ${id}:`, error);
      throw error;
    }
  }

  // Delete product type
  async deleteProductType(id) {
    try {
      // Check if there are any categories using this product type
      const categories = await query('SELECT id FROM categories WHERE product_type_id = ?', [id]);
      if (categories.length > 0) {
        throw new Error('Cannot delete product type because it has associated categories');
      }
      
      await query('DELETE FROM product_types WHERE id = ?', [id]);
      return true;
    } catch (error) {
      console.error(`Error deleting product type ${id}:`, error);
      throw error;
    }
  }

  // ========== CATEGORY METHODS ==========
  
  // Get all categories
  async getAllCategories() {
    try {
      return await query(`
        SELECT c.*, pt.name as product_type_name 
        FROM categories c
        JOIN product_types pt ON c.product_type_id = pt.id
        ORDER BY c.name
      `);
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  }

  // Get categories by product type
  async getCategoriesByProductType(productTypeId) {
    try {
      return await query(
        'SELECT * FROM categories WHERE product_type_id = ? ORDER BY name',
        [productTypeId]
      );
    } catch (error) {
      console.error(`Error fetching categories for product type ${productTypeId}:`, error);
      throw error;
    }
  }

  // Get category by ID
  async getCategoryById(id) {
    try {
      const results = await query(`
        SELECT c.*, pt.name as product_type_name 
        FROM categories c
        JOIN product_types pt ON c.product_type_id = pt.id
        WHERE c.id = ?
      `, [id]);
      return results[0] || null;
    } catch (error) {
      console.error(`Error fetching category ${id}:`, error);
      throw error;
    }
  }

  // Create category
  async createCategory(data) {
    try {
      const { name, product_type_id, description } = data;
      const result = await query(
        'INSERT INTO categories (name, product_type_id, description) VALUES (?, ?, ?)',
        [name, product_type_id, description]
      );
      return {
        id: result.insertId,
        ...data
      };
    } catch (error) {
      console.error('Error creating category:', error);
      throw error;
    }
  }

  // Update category
  async updateCategory(id, data) {
    try {
      const { name, product_type_id, description } = data;
      await query(
        'UPDATE categories SET name = ?, product_type_id = ?, description = ? WHERE id = ?',
        [name, product_type_id, description, id]
      );
      return { id, ...data };
    } catch (error) {
      console.error(`Error updating category ${id}:`, error);
      throw error;
    }
  }

  // Delete category
  async deleteCategory(id) {
    try {
      // Check if there are any subcategories using this category
      const subcategories = await query('SELECT id FROM subcategories WHERE category_id = ?', [id]);
      if (subcategories.length > 0) {
        throw new Error('Cannot delete category because it has associated subcategories');
      }
      
      await query('DELETE FROM categories WHERE id = ?', [id]);
      return true;
    } catch (error) {
      console.error(`Error deleting category ${id}:`, error);
      throw error;
    }
  }

  // ========== SUBCATEGORY METHODS ==========
  
  // Get all subcategories
  async getAllSubcategories() {
    try {
      return await query(`
        SELECT s.*, c.name as category_name 
        FROM subcategories s
        JOIN categories c ON s.category_id = c.id
        ORDER BY s.name
      `);
    } catch (error) {
      console.error('Error fetching subcategories:', error);
      throw error;
    }
  }

  // Get subcategories by category
  async getSubcategoriesByCategory(categoryId) {
    try {
      return await query(
        'SELECT * FROM subcategories WHERE category_id = ? ORDER BY name',
        [categoryId]
      );
    } catch (error) {
      console.error(`Error fetching subcategories for category ${categoryId}:`, error);
      throw error;
    }
  }

  // Get subcategory by ID
  async getSubcategoryById(id) {
    try {
      const results = await query(`
        SELECT s.*, c.name as category_name 
        FROM subcategories s
        JOIN categories c ON s.category_id = c.id
        WHERE s.id = ?
      `, [id]);
      return results[0] || null;
    } catch (error) {
      console.error(`Error fetching subcategory ${id}:`, error);
      throw error;
    }
  }

  // Create subcategory
  async createSubcategory(data) {
    try {
      const { name, category_id, description } = data;
      const result = await query(
        'INSERT INTO subcategories (name, category_id, description) VALUES (?, ?, ?)',
        [name, category_id, description]
      );
      return {
        id: result.insertId,
        ...data
      };
    } catch (error) {
      console.error('Error creating subcategory:', error);
      throw error;
    }
  }

  // Update subcategory
  async updateSubcategory(id, data) {
    try {
      const { name, category_id, description } = data;
      await query(
        'UPDATE subcategories SET name = ?, category_id = ?, description = ? WHERE id = ?',
        [name, category_id, description, id]
      );
      return { id, ...data };
    } catch (error) {
      console.error(`Error updating subcategory ${id}:`, error);
      throw error;
    }
  }

  // Delete subcategory
  async deleteSubcategory(id) {
    try {
      // Check if there are any products using this subcategory
      const products = await query('SELECT id FROM products WHERE subcategory_id = ?', [id]);
      if (products.length > 0) {
        throw new Error('Cannot delete subcategory because it has associated products');
      }
      
      await query('DELETE FROM subcategories WHERE id = ?', [id]);
      return true;
    } catch (error) {
      console.error(`Error deleting subcategory ${id}:`, error);
      throw error;
    }
  }

  // ========== PRODUCT METHODS ==========
  
  // Get all products with pagination and filters
  async getAllProducts(options = {}) {
    try {
      const {
        page = 1,
        limit = 10,
        brand,
        product_type_id,
        category_id,
        subcategory_id,
        status,
        search
      } = options;
      
      const offset = (page - 1) * limit;
      
      let whereConditions = [];
      let params = [];
      
      if (brand) {
        whereConditions.push('p.brand = ?');
        params.push(brand);
      }
      
      if (product_type_id) {
        whereConditions.push('p.product_type_id = ?');
        params.push(product_type_id);
      }
      
      if (category_id) {
        whereConditions.push('p.category_id = ?');
        params.push(category_id);
      }
      
      if (subcategory_id) {
        whereConditions.push('p.subcategory_id = ?');
        params.push(subcategory_id);
      }
      
      if (status) {
        whereConditions.push('p.status = ?');
        params.push(status);
      }
      
      if (search) {
        whereConditions.push('(p.name LIKE ? OR p.product_id LIKE ? OR p.sku LIKE ?)');
        params.push(`%${search}%`, `%${search}%`, `%${search}%`);
      }
      
      const whereClause = whereConditions.length > 0 ? `WHERE ${whereConditions.join(' AND ')}` : '';
      
      // Get total count for pagination
      const countQuery = `
        SELECT COUNT(*) as total
        FROM products p
        ${whereClause}
      `;
      
      const countResult = await query(countQuery, params);
      const total = countResult[0].total;
      
      // Get products
      const productsQuery = `
        SELECT 
          p.*,
          pt.name as product_type_name,
          c.name as category_name,
          sc.name as subcategory_name,
          (SELECT image_path FROM product_images pi WHERE pi.product_id = p.id AND pi.is_primary = 1 LIMIT 1) as main_image
        FROM 
          products p
          LEFT JOIN product_types pt ON p.product_type_id = pt.id
          LEFT JOIN categories c ON p.category_id = c.id
          LEFT JOIN subcategories sc ON p.subcategory_id = sc.id
        ${whereClause}
        ORDER BY p.created_at DESC
        LIMIT ? OFFSET ?
      `;
      
      params.push(parseInt(limit), offset);
      
      const products = await query(productsQuery, params);
      
      return {
        products,
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / limit)
      };
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  }

  // Get product by ID
  async getProductById(id) {
    try {
      // Get product details
      const productResults = await query(`
        SELECT 
          p.*,
          pt.name as product_type_name,
          c.name as category_name,
          sc.name as subcategory_name
        FROM 
          products p
          LEFT JOIN product_types pt ON p.product_type_id = pt.id
          LEFT JOIN categories c ON p.category_id = c.id
          LEFT JOIN subcategories sc ON p.subcategory_id = sc.id
        WHERE p.id = ?
      `, [id]);
      
      if (productResults.length === 0) {
        return null;
      }
      
      const product = productResults[0];
      
      // Get product images
      const imageResults = await query(
        'SELECT * FROM product_images WHERE product_id = ? ORDER BY is_primary DESC',
        [id]
      );
      
      product.images = imageResults;
      
      return product;
    } catch (error) {
      console.error(`Error fetching product ${id}:`, error);
      throw error;
    }
  }

  // Create product
  async createProduct(data, images) {
    try {
      const { 
        product_id,
        sku,
        name,
        description,
        mrp,
        selling_price,
        stock_quantity,
        batch_no,
        product_type_id,
        category_id,
        subcategory_id,
        brand,
        status
      } = data;
      
      // Start a transaction
      await query('START TRANSACTION');
      
      // Insert product
      const result = await query(
        `INSERT INTO products (
          product_id, sku, name, description, mrp, selling_price, stock_quantity, 
          batch_no, product_type_id, category_id, subcategory_id, brand, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          product_id, sku, name, description, mrp, selling_price, stock_quantity,
          batch_no, product_type_id, category_id, subcategory_id || null, brand, status || 'draft'
        ]
      );
      
      const productId = result.insertId;
      
      // Process and save images
      if (images && images.length > 0) {
        // Ensure the upload directory exists
        const uploadDir = path.join(__dirname, '../storage/uploads/products', productId.toString());
        await fs.mkdir(uploadDir, { recursive: true });
        
        // Save each image and create database entries
        for (let i = 0; i < images.length; i++) {
          const image = images[i];
          const imageName = `${Date.now()}-${i}-${image.name}`;
          const imagePath = path.join(uploadDir, imageName);
          
          // Move the file from temporary location to permanent storage
          await fs.writeFile(imagePath, await fs.readFile(image.path));
          
          // Create database entry
          await query(
            'INSERT INTO product_images (product_id, image_path, is_primary) VALUES (?, ?, ?)',
            [productId, `/uploads/products/${productId}/${imageName}`, i === 0] // First image is primary
          );
        }
      }
      
      // Commit the transaction
      await query('COMMIT');
      
      return {
        id: productId,
        ...data
      };
    } catch (error) {
      // Rollback the transaction in case of error
      await query('ROLLBACK');
      console.error('Error creating product:', error);
      throw error;
    }
  }

  // Update product
  async updateProduct(id, data, images) {
    try {
      const { 
        product_id,
        sku,
        name,
        description,
        mrp,
        selling_price,
        stock_quantity,
        batch_no,
        product_type_id,
        category_id,
        subcategory_id,
        brand,
        status,
        existing_images
      } = data;
      
      // Start a transaction
      await query('START TRANSACTION');
      
      // Update product
      await query(
        `UPDATE products SET
          product_id = ?, sku = ?, name = ?, description = ?, mrp = ?,
          selling_price = ?, stock_quantity = ?, batch_no = ?,
          product_type_id = ?, category_id = ?, subcategory_id = ?,
          brand = ?, status = ?
        WHERE id = ?`,
        [
          product_id, sku, name, description, mrp,
          selling_price, stock_quantity, batch_no,
          product_type_id, category_id, subcategory_id || null,
          brand, status, id
        ]
      );
      
      // Handle existing images to keep
      if (existing_images && existing_images.length > 0) {
        // Delete images that are not in the existing_images array
        await query(
          'DELETE FROM product_images WHERE product_id = ? AND id NOT IN (?)',
          [id, existing_images]
        );
        
        // Update the primary image (first in the array)
        if (existing_images.length > 0) {
          // Reset all to non-primary
          await query(
            'UPDATE product_images SET is_primary = 0 WHERE product_id = ?',
            [id]
          );
          
          // Set the first one as primary
          await query(
            'UPDATE product_images SET is_primary = 1 WHERE id = ?',
            [existing_images[0]]
          );
        }
      } else {
        // If no existing images are specified, remove all existing images
        await query('DELETE FROM product_images WHERE product_id = ?', [id]);
      }
      
      // Process and save new images
      if (images && images.length > 0) {
        // Ensure the upload directory exists
        const uploadDir = path.join(__dirname, '../storage/uploads/products', id.toString());
        await fs.mkdir(uploadDir, { recursive: true });
        
        // Get count of existing images (for determining primary status)
        const existingImagesCount = existing_images ? existing_images.length : 0;
        
        // Save each image and create database entries
        for (let i = 0; i < images.length; i++) {
          const image = images[i];
          const imageName = `${Date.now()}-${i}-${image.name}`;
          const imagePath = path.join(uploadDir, imageName);
          
          // Move the file from temporary location to permanent storage
          await fs.writeFile(imagePath, await fs.readFile(image.path));
          
          // Create database entry
          await query(
            'INSERT INTO product_images (product_id, image_path, is_primary) VALUES (?, ?, ?)',
            [
              id, 
              `/uploads/products/${id}/${imageName}`, 
              existingImagesCount === 0 && i === 0 // First new image is primary only if no existing images
            ]
          );
        }
      }
      
      // Commit the transaction
      await query('COMMIT');
      
      return await this.getProductById(id);
    } catch (error) {
      // Rollback the transaction in case of error
      await query('ROLLBACK');
      console.error(`Error updating product ${id}:`, error);
      throw error;
    }
  }

  // Delete product
  async deleteProduct(id) {
    try {
      // Start a transaction
      await query('START TRANSACTION');
      
      // Delete product images from database (file system cleanup could be done via a separate process)
      await query('DELETE FROM product_images WHERE product_id = ?', [id]);
      
      // Delete product
      await query('DELETE FROM products WHERE id = ?', [id]);
      
      // Commit the transaction
      await query('COMMIT');
      
      return true;
    } catch (error) {
      // Rollback the transaction in case of error
      await query('ROLLBACK');
      console.error(`Error deleting product ${id}:`, error);
      throw error;
    }
  }
}

module.exports = new ProductService(); 