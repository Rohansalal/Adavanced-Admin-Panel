/**
 * Admin Model
 * Stores admin-specific information separate from regular users
 */
const bcrypt = require('bcryptjs');

module.exports = (sequelize, DataTypes) => {
  const Admin = sequelize.define('Admin', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    first_name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    last_name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true
      }
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false
    },
    role_id: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    company_id: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    department: {
      type: DataTypes.STRING,
      allowNull: true
    },
    status: {
      type: DataTypes.ENUM('active', 'inactive', 'suspended'),
      defaultValue: 'active'
    },
    access_level: {
      type: DataTypes.ENUM('global', 'company', 'department', 'limited'),
      defaultValue: 'limited'
    },
    is_super_admin: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    last_login_at: {
      type: DataTypes.DATE,
      allowNull: true
    },
    phone: {
      type: DataTypes.STRING
    },
    avatar: {
      type: DataTypes.STRING
    }
  }, {
    tableName: 'admins',
    timestamps: true,
    underscored: true,
    hooks: {
      beforeCreate: async (admin) => {
        if (admin.password) {
          admin.password = await bcrypt.hash(admin.password, 10);
        }
      },
      beforeUpdate: async (admin) => {
        if (admin.changed('password')) {
          admin.password = await bcrypt.hash(admin.password, 10);
        }
      }
    },
    indexes: [
      { fields: ['email'] },
      { fields: ['role_id'] },
      { fields: ['company_id'] },
      { fields: ['department'] }
    ]
  });

  // Instance methods
  Admin.prototype.validatePassword = async function(password) {
    return await bcrypt.compare(password, this.password);
  };
  
  // Add comparePassword method for authentication
  Admin.prototype.comparePassword = async function(password) {
    return await bcrypt.compare(password, this.password);
  };

  // Associations
  Admin.associate = function(models) {
    Admin.belongsTo(models.Role, {
      foreignKey: 'role_id',
      as: 'role'
    });
    
    Admin.belongsTo(models.Company, {
      foreignKey: 'company_id',
      as: 'company'
    });
    
    // Add relationship with Employee - an admin can manage multiple employees
    Admin.hasMany(models.Employee, {
      foreignKey: 'created_by',
      as: 'managedEmployees'
    });
  };

  return Admin;
}; 