const { DataTypes } = require('sequelize');
const { sequelize } = require('../database/connection');

const Category = sequelize.define('Category', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  product_type_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'product_types',
      key: 'id'
    }
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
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
  tableName: 'categories',
  timestamps: false // Using created_at and updated_at instead
});

// Define associations after all models are loaded
Category.associate = function(models) {
  Category.belongsTo(models.ProductType, { 
    foreignKey: 'product_type_id', 
    as: 'productType' 
  });
  
  Category.hasMany(models.Subcategory, {
    foreignKey: 'category_id',
    as: 'subcategories'
  });
  
  Category.hasMany(models.Product, {
    foreignKey: 'category_id',
    as: 'products'
  });
};

module.exports = Category;
