const { DataTypes } = require('sequelize');
const { sequelize } = require('../database/connection');
const ProductType = require('./ProductType');
const Category = require('./Category');
const Subcategory = require('./Subcategory');

const Product = sequelize.define('Product', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  product_id: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true
  },
  sku: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  mrp: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  selling_price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true
  },
  stock_quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  batch_no: {
    type: DataTypes.STRING(50),
    allowNull: true
  },
  product_type_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'product_types',
      key: 'id'
    }
  },
  category_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'categories',
      key: 'id'
    }
  },
  subcategory_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'subcategories',
      key: 'id'
    }
  },
  brand: {
    type: DataTypes.ENUM('indikriti', 'winsomeLane'),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('active', 'inactive', 'draft'),
    defaultValue: 'draft'
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  updated_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'products',
  timestamps: false // Using created_at and updated_at instead
});

// Define associations
Product.belongsTo(ProductType, {
  foreignKey: 'product_type_id',
  as: 'productType'
});

Product.belongsTo(Category, {
  foreignKey: 'category_id',
  as: 'category'
});

Product.belongsTo(Subcategory, {
  foreignKey: 'subcategory_id',
  as: 'subcategory'
});

ProductType.hasMany(Product, {
  foreignKey: 'product_type_id',
  as: 'products'
});

Category.hasMany(Product, {
  foreignKey: 'category_id',
  as: 'products'
});

Subcategory.hasMany(Product, {
  foreignKey: 'subcategory_id',
  as: 'products'
});

module.exports = Product;
