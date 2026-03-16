/**
 * Inventory Service
 * Handles inventory management and stock operations
 */
const { Sequelize, Op } = require('sequelize');
const { Inventory, Product, Order, OrderItem } = require('../models');
const logger = require('../utils/logger');

class InventoryService {
  /**
   * Check if a product has enough inventory
   * @param {number} productId - Product ID
   * @param {number} quantity - Requested quantity
   * @param {number} companyId - Company ID
   * @returns {Promise<object>} - Availability info
   */
  async checkAvailability(productId, quantity, companyId) {
    try {
      const inventory = await Inventory.findOne({
        where: { 
          product_id: productId,
          company_id: companyId
        }
      });
      
      if (!inventory) {
        return { 
          available: false, 
          message: 'Product not found in inventory',
          requested: quantity,
          current: 0
        };
      }
      
      const isAvailable = inventory.quantity >= quantity;
      
      return {
        available: isAvailable,
        message: isAvailable ? 'Product available' : 'Insufficient inventory',
        requested: quantity,
        current: inventory.quantity,
        location: inventory.location
      };
    } catch (error) {
      logger.error(`Error checking inventory for product ${productId}:`, error);
      throw new Error(`Failed to check inventory: ${error.message}`);
    }
  }

  /**
   * Update inventory quantity
   * @param {number} productId - Product ID
   * @param {number} quantity - Quantity change (positive or negative)
   * @param {string} reason - Reason for update
   * @param {number} companyId - Company ID
   * @param {string} reference - Reference ID (e.g., order ID)
   * @returns {Promise<object>} - Updated inventory
   */
  async updateQuantity(productId, quantity, reason, companyId, reference = null) {
    try {
      // Find inventory record
      let inventory = await Inventory.findOne({
        where: { 
          product_id: productId,
          company_id: companyId
        }
      });
      
      // If inventory record doesn't exist, create it
      if (!inventory) {
        const product = await Product.findByPk(productId);
        
        if (!product) {
          throw new Error('Product not found');
        }
        
        inventory = await Inventory.create({
          product_id: productId,
          quantity: 0,
          reorder_threshold: 10,
          reorder_amount: 20,
          location: 'Default',
          company_id: companyId
        });
      }
      
      // Calculate new quantity
      const newQuantity = inventory.quantity + quantity;
      
      if (newQuantity < 0) {
        throw new Error('Insufficient inventory');
      }
      
      // Update inventory
      await inventory.update({
        quantity: newQuantity,
        last_updated_at: new Date()
      });
      
      // If this is a restock, update last_restock_date
      if (quantity > 0) {
        await inventory.update({
          last_restock_date: new Date()
        });
      }
      
      // Create inventory log entry
      await this._createInventoryLog(productId, quantity, inventory.quantity, newQuantity, reason, reference, companyId);
      
      // Check if we need to send low stock alert
      if (newQuantity <= inventory.reorder_threshold) {
        await this._handleLowStockAlert(inventory);
      }
      
      return {
        product_id: productId,
        previous_quantity: inventory.quantity,
        change: quantity,
        new_quantity: newQuantity,
        reason,
        reference,
        timestamp: new Date()
      };
    } catch (error) {
      logger.error(`Error updating inventory for product ${productId}:`, error);
      throw new Error(`Failed to update inventory: ${error.message}`);
    }
  }

  /**
   * Process inventory changes for an order
   * @param {object} order - Order object
   * @param {string} action - Action type (reserve, release, fulfill)
   * @returns {Promise<boolean>} - Success status
   */
  async processOrderInventory(order, action) {
    try {
      const items = await OrderItem.findAll({
        where: { order_id: order.id },
        include: [{ model: Product, as: 'product' }]
      });
      
      // Process each item in the order
      for (const item of items) {
        const productId = item.product_id;
        const quantity = item.quantity;
        let reason;
        let quantityChange;
        
        switch (action) {
          case 'reserve':
            reason = `Reserved for order #${order.order_number}`;
            quantityChange = -quantity;
            break;
            
          case 'release':
            reason = `Released from order #${order.order_number}`;
            quantityChange = quantity;
            break;
            
          case 'fulfill':
            reason = `Fulfilled for order #${order.order_number}`;
            quantityChange = 0; // No change if already reserved
            break;
            
          default:
            throw new Error(`Invalid inventory action: ${action}`);
        }
        
        if (quantityChange !== 0) {
          await this.updateQuantity(
            productId,
            quantityChange,
            reason,
            order.company_id,
            `order_${order.id}`
          );
        }
      }
      
      return true;
    } catch (error) {
      logger.error(`Error processing order inventory for order ${order.id}:`, error);
      throw new Error(`Failed to process order inventory: ${error.message}`);
    }
  }

  /**
   * Create an inventory log entry
   * @param {number} productId - Product ID
   * @param {number} change - Quantity change
   * @param {number} previousQuantity - Previous quantity
   * @param {number} newQuantity - New quantity
   * @param {string} reason - Reason for change
   * @param {string} reference - Reference ID
   * @param {number} companyId - Company ID
   * @returns {Promise<object>} - Created log
   * @private
   */
  async _createInventoryLog(productId, change, previousQuantity, newQuantity, reason, reference, companyId) {
    try {
      // In a real implementation, this would create an entry in an inventory_logs table
      // For now, we'll just log the change
      logger.info('Inventory changed:', {
        product_id: productId,
        change,
        previous_quantity: previousQuantity,
        new_quantity: newQuantity,
        reason,
        reference,
        company_id: companyId,
        timestamp: new Date()
      });
      
      return true;
    } catch (error) {
      logger.error('Error creating inventory log:', error);
      return false;
    }
  }

  /**
   * Handle low stock alert
   * @param {object} inventory - Inventory object
   * @returns {Promise<boolean>} - Success status
   * @private
   */
  async _handleLowStockAlert(inventory) {
    try {
      // Get product details
      const product = await Product.findByPk(inventory.product_id);
      
      if (!product) {
        return false;
      }
      
      // Log the alert
      logger.warn('Low stock alert:', {
        product_id: product.id,
        product_name: product.name,
        product_sku: product.sku,
        current_quantity: inventory.quantity,
        reorder_threshold: inventory.reorder_threshold,
        reorder_amount: inventory.reorder_amount,
        timestamp: new Date()
      });
      
      // In a real implementation, this would:
      // 1. Create a notification in the system
      // 2. Send an email alert to inventory managers
      // 3. Potentially create a purchase order automatically
      
      return true;
    } catch (error) {
      logger.error('Error handling low stock alert:', error);
      return false;
    }
  }

  /**
   * Get low stock products
   * @param {number} companyId - Company ID
   * @returns {Promise<Array>} - Low stock products
   */
  async getLowStockProducts(companyId) {
    try {
      const lowStockItems = await Inventory.findAll({
        where: {
          company_id: companyId,
          quantity: {
            [Op.lt]: Sequelize.col('reorder_threshold')
          }
        },
        include: [{
          model: Product,
          as: 'product'
        }]
      });
      
      return lowStockItems.map(item => ({
        id: item.id,
        product_id: item.product_id,
        product_name: item.product ? item.product.name : 'Unknown',
        product_sku: item.product ? item.product.sku : '',
        current_quantity: item.quantity,
        reorder_threshold: item.reorder_threshold,
        reorder_amount: item.reorder_amount,
        last_restock_date: item.last_restock_date,
        location: item.location
      }));
    } catch (error) {
      logger.error('Error getting low stock products:', error);
      throw new Error(`Failed to get low stock products: ${error.message}`);
    }
  }

  /**
   * Process inventory restock
   * @param {number} productId - Product ID
   * @param {number} quantity - Quantity to add
   * @param {string} source - Source of restock
   * @param {string} reference - Reference ID 
   * @param {number} companyId - Company ID
   * @returns {Promise<object>} - Restock result
   */
  async processRestock(productId, quantity, source, reference, companyId) {
    try {
      if (quantity <= 0) {
        throw new Error('Restock quantity must be greater than zero');
      }
      
      const reason = `Restock from ${source} (${reference})`;
      
      // Update inventory
      const result = await this.updateQuantity(productId, quantity, reason, companyId, reference);
      
      return {
        success: true,
        product_id: productId,
        quantity_added: quantity,
        new_quantity: result.new_quantity,
        source,
        reference,
        timestamp: new Date()
      };
    } catch (error) {
      logger.error(`Error processing restock for product ${productId}:`, error);
      throw new Error(`Failed to process restock: ${error.message}`);
    }
  }

  /**
   * Process stock adjustment (e.g., for inventory count)
   * @param {number} productId - Product ID
   * @param {number} newQuantity - New absolute quantity
   * @param {string} reason - Reason for adjustment
   * @param {string} note - Additional notes
   * @param {number} companyId - Company ID
   * @returns {Promise<object>} - Adjustment result
   */
  async processStockAdjustment(productId, newQuantity, reason, note, companyId) {
    try {
      // Get current inventory
      const inventory = await Inventory.findOne({
        where: { 
          product_id: productId,
          company_id: companyId
        }
      });
      
      if (!inventory) {
        throw new Error('Inventory record not found');
      }
      
      // Calculate the change
      const quantityChange = newQuantity - inventory.quantity;
      
      // Update inventory with adjustment reason
      const adjustmentReason = `Adjustment: ${reason} (${note})`;
      const result = await this.updateQuantity(productId, quantityChange, adjustmentReason, companyId, `adjustment_${Date.now()}`);
      
      return {
        success: true,
        product_id: productId,
        previous_quantity: result.previous_quantity,
        new_quantity: result.new_quantity,
        change: quantityChange,
        reason,
        note,
        timestamp: new Date()
      };
    } catch (error) {
      logger.error(`Error adjusting stock for product ${productId}:`, error);
      throw new Error(`Failed to adjust stock: ${error.message}`);
    }
  }

  /**
   * Get inventory details for a product
   * @param {number} productId - Product ID 
   * @param {number} companyId - Company ID
   * @returns {Promise<object>} - Inventory details
   */
  async getProductInventory(productId, companyId) {
    try {
      // Get inventory record
      const inventory = await Inventory.findOne({
        where: { 
          product_id: productId,
          company_id: companyId
        },
        include: [{
          model: Product,
          as: 'product'
        }]
      });
      
      if (!inventory) {
        return null;
      }
      
      // Format response
      return {
        id: inventory.id,
        product_id: inventory.product_id,
        product: inventory.product ? {
          id: inventory.product.id,
          name: inventory.product.name,
          sku: inventory.product.sku,
          price: inventory.product.price
        } : null,
        quantity: inventory.quantity,
        reorder_threshold: inventory.reorder_threshold,
        reorder_amount: inventory.reorder_amount,
        location: inventory.location,
        last_restock_date: inventory.last_restock_date,
        last_updated_at: inventory.last_updated_at
      };
    } catch (error) {
      logger.error(`Error getting inventory for product ${productId}:`, error);
      throw new Error(`Failed to get product inventory: ${error.message}`);
    }
  }

  /**
   * Update inventory settings
   * @param {number} inventoryId - Inventory ID
   * @param {object} settings - Settings to update
   * @returns {Promise<object>} - Updated inventory
   */
  async updateInventorySettings(inventoryId, settings) {
    try {
      const inventory = await Inventory.findByPk(inventoryId);
      
      if (!inventory) {
        throw new Error('Inventory record not found');
      }
      
      // Update allowed settings
      const allowedFields = ['reorder_threshold', 'reorder_amount', 'location'];
      const updates = {};
      
      Object.keys(settings).forEach(key => {
        if (allowedFields.includes(key)) {
          updates[key] = settings[key];
        }
      });
      
      // Update record
      await inventory.update(updates);
      
      // Get updated record
      const updated = await Inventory.findByPk(inventoryId, {
        include: [{
          model: Product,
          as: 'product'
        }]
      });
      
      return {
        id: updated.id,
        product_id: updated.product_id,
        product: updated.product ? {
          id: updated.product.id,
          name: updated.product.name,
          sku: updated.product.sku
        } : null,
        quantity: updated.quantity,
        reorder_threshold: updated.reorder_threshold,
        reorder_amount: updated.reorder_amount,
        location: updated.location,
        last_updated_at: updated.last_updated_at
      };
    } catch (error) {
      logger.error(`Error updating inventory settings for inventory ${inventoryId}:`, error);
      throw new Error(`Failed to update inventory settings: ${error.message}`);
    }
  }
}

module.exports = new InventoryService(); 