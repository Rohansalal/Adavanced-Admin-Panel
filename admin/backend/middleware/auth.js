const jwt = require('jsonwebtoken');
const { User, Admin, Employee } = require('../models');

/**
 * Authentication middleware to verify JWT token
 */
const auth = async (req, res, next) => {
  try {
    // Get token from header
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No token provided'
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret_key');
    
    // Find user by id based on user type
    const { id, userType } = decoded;
    let user = null;
    
    switch (userType) {
      case 'admin':
        user = await Admin.findByPk(id, {
          attributes: { exclude: ['password'] },
          include: ['role']
        });
        break;
      
      case 'employee':
        user = await Employee.findByPk(id, {
          attributes: { exclude: ['password'] },
          include: ['role']
        });
        break;
      
      case 'user':
      default:
        user = await User.findByPk(id, {
          attributes: { exclude: ['password'] },
          include: ['role']
        });
        break;
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User not found or invalid token'
      });
    }

    // Attach user and decoded info to request
    req.user = {
      ...decoded,
      id: user.id,
      email: user.email,
      role: user.role ? user.role.name : null,
      userType
    };
    
    next();
  } catch (err) {
    console.error('Auth middleware error:', err);
    return res.status(401).json({
      success: false,
      message: 'Invalid token'
    });
  }
};

module.exports = auth; 