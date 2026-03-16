/**
 * User Management Routes
 */
const express = require('express');
const router = express.Router();
const UserController = require('../../../controllers/user/UserController');
const CustomerController = require('../../../controllers/user/CustomerController');
const StaffController = require('../../../controllers/user/StaffController');
const ReferralController = require('../../../controllers/user/ReferralController');
const auth = require('../../../middleware/auth');
const roleCheck = require('../../../middleware/roleCheck');
const permissionCheck = require('../../../middleware/permissionCheck');
const validate = require('../../../middleware/validation');

// Middleware for checking permissions
const checkPermission = (permission) => permissionCheck(permission);

// User routes
router.get('/', auth, checkPermission('users:view'), UserController.getAllUsers);
router.get('/search', auth, checkPermission('users:view'), UserController.searchUsers);
router.get('/:id', auth, checkPermission('users:view'), UserController.getUserById);
router.post('/', auth, checkPermission('users:create'), UserController.createUser);
router.put('/:id', auth, checkPermission('users:update'), UserController.updateUser);
router.delete('/:id', auth, checkPermission('users:delete'), UserController.deleteUser);
router.put('/:id/status', auth, checkPermission('users:update'), UserController.updateUserStatus);
router.get('/:id/activity', auth, checkPermission('users:view'), UserController.getUserActivity);

// Staff management routes
router.get('/staff/all', auth, checkPermission('staff:view'), StaffController.getAllStaff);
router.get('/staff/:id', auth, checkPermission('staff:view'), StaffController.getStaffById);
router.post('/staff', auth, checkPermission('staff:create'), StaffController.createStaff);
router.put('/staff/:id', auth, checkPermission('staff:update'), StaffController.updateStaff);
router.delete('/staff/:id', auth, checkPermission('staff:delete'), StaffController.deleteStaff);
router.put('/staff/:id/role', auth, checkPermission('staff:update'), StaffController.updateStaffRole);

// Customer management routes
router.get('/customers/all', auth, checkPermission('customers:view'), CustomerController.getAllCustomers);
router.get('/customers/search', auth, checkPermission('customers:view'), CustomerController.searchCustomers);
router.get('/customers/:id', auth, checkPermission('customers:view'), CustomerController.getCustomerById);
router.post('/customers', auth, checkPermission('customers:create'), CustomerController.createCustomer);
router.put('/customers/:id', auth, checkPermission('customers:update'), CustomerController.updateCustomer);
router.delete('/customers/:id', auth, checkPermission('customers:delete'), CustomerController.deleteCustomer);
router.get('/customers/:id/orders', auth, checkPermission('customers:view'), CustomerController.getCustomerOrders);
router.get('/customers/:id/activity', auth, checkPermission('customers:view'), CustomerController.getCustomerActivity);

// Referral routes
router.get('/referrals/all', auth, checkPermission('referrals:view'), ReferralController.getAllReferrals);
router.get('/referrals/:id', auth, checkPermission('referrals:view'), ReferralController.getReferralById);
router.post('/referrals', auth, checkPermission('referrals:create'), ReferralController.createReferral);
router.put('/referrals/:id', auth, checkPermission('referrals:update'), ReferralController.updateReferral);
router.delete('/referrals/:id', auth, checkPermission('referrals:delete'), ReferralController.deleteReferral);
router.get('/customers/:id/referrals', auth, checkPermission('referrals:view'), ReferralController.getCustomerReferrals);

// User profile (self-management)
router.get('/profile/me', auth, UserController.getProfile);
router.put('/profile/me', auth, UserController.updateProfile);
router.put('/profile/me/avatar', auth, UserController.updateAvatar);
router.put('/profile/me/preferences', auth, UserController.updatePreferences);

module.exports = router; 