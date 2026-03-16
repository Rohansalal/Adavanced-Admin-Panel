/**
 * POS (Point of Sale) Routes
 */
const express = require('express');
const router = express.Router();
const POSController = require('../../../controllers/pos/POSController');
const ReceiptController = require('../../../controllers/pos/ReceiptController');
const OfflineController = require('../../../controllers/pos/OfflineController');
const permissionMiddleware = require('../../../middleware/permissionCheck');
const { validateRequest } = require('../../../middleware/validation');

// Main POS routes
router.get('/products', permissionMiddleware('pos:view'), POSController.getProductsForPOS);
router.get('/products/search', permissionMiddleware('pos:view'), POSController.searchProductsForPOS);
router.get('/customers', permissionMiddleware('pos:view'), POSController.getCustomersForPOS);
router.get('/customers/search', permissionMiddleware('pos:view'), POSController.searchCustomersForPOS);
router.post('/quick-customer', permissionMiddleware('pos:create'), validateRequest(), POSController.createQuickCustomer);

// POS transactions
router.post('/transactions', permissionMiddleware('pos:create'), validateRequest(), POSController.createTransaction);
router.get('/transactions/:id', permissionMiddleware('pos:view'), POSController.getTransactionById);
router.get('/transactions', permissionMiddleware('pos:view'), POSController.getDailyTransactions);
router.post('/transactions/:id/void', permissionMiddleware('pos:delete'), POSController.voidTransaction);
router.put('/transactions/:id/note', permissionMiddleware('pos:update'), POSController.addTransactionNote);

// Receipt management
router.get('/receipts/:transactionId', permissionMiddleware('pos:view'), ReceiptController.generateReceipt);
router.post('/receipts/:transactionId/email', permissionMiddleware('pos:view'), validateRequest(), ReceiptController.emailReceipt);
router.post('/receipts/:transactionId/sms', permissionMiddleware('pos:view'), validateRequest(), ReceiptController.smsReceipt);
router.get('/receipts/:transactionId/print', permissionMiddleware('pos:view'), ReceiptController.getPrintableReceipt);

// Returns and exchanges
router.post('/returns', permissionMiddleware('pos:return'), validateRequest(), POSController.processReturn);
router.post('/exchanges', permissionMiddleware('pos:return'), validateRequest(), POSController.processExchange);
router.get('/returns/:id', permissionMiddleware('pos:view'), POSController.getReturnById);

// Cash management
router.post('/register/open', permissionMiddleware('pos:admin'), validateRequest(), POSController.openRegister);
router.post('/register/close', permissionMiddleware('pos:admin'), validateRequest(), POSController.closeRegister);
router.post('/register/count', permissionMiddleware('pos:admin'), validateRequest(), POSController.cashCount);
router.post('/register/payout', permissionMiddleware('pos:admin'), validateRequest(), POSController.recordPayout);
router.post('/register/deposit', permissionMiddleware('pos:admin'), validateRequest(), POSController.recordDeposit);

// Offline mode
router.get('/offline/sync', permissionMiddleware('pos:view'), OfflineController.getOfflineSyncData);
router.post('/offline/upload', permissionMiddleware('pos:create'), OfflineController.uploadOfflineTransactions);
router.post('/offline/config', permissionMiddleware('pos:admin'), OfflineController.updateOfflineConfig);

// Discounts and promotions
router.get('/discounts', permissionMiddleware('pos:view'), POSController.getActiveDiscounts);
router.post('/discounts/apply', permissionMiddleware('pos:create'), validateRequest(), POSController.validateDiscount);
router.post('/discounts/manual', permissionMiddleware('pos:admin'), validateRequest(), POSController.applyManualDiscount);

// Reports
router.get('/reports/daily', permissionMiddleware('pos:reports'), POSController.getDailyReport);
router.get('/reports/sales', permissionMiddleware('pos:reports'), POSController.getSalesReport);
router.get('/reports/products', permissionMiddleware('pos:reports'), POSController.getProductSalesReport);
router.get('/reports/staff', permissionMiddleware('pos:reports'), POSController.getStaffSalesReport);
router.get('/reports/export/:reportType', permissionMiddleware('pos:reports'), POSController.exportReport);

module.exports = router;