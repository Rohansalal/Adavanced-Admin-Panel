/**
 * Products API Routes
 */
const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const { validateRequest } = require('../../../middleware/validation');
const permissionCheck = require('../../../middleware/permissionCheck');
const ProductController = require('../../../controllers/product/ProductController');
const CategoryController = require('../../../controllers/product/CategoryController');
const AttributeController = require('../../../controllers/product/AttributeController');
const InventoryController = require('../../../controllers/product/InventoryController');
const authMiddleware = require('../../../middleware/auth');

// Apply authentication middleware to all routes
router.use(authMiddleware);

// =============== PRODUCT TYPE ROUTES ===============
/**
 * @route GET /api/v1/products/types
 * @desc Get all product types
 * @access Private
 */
router.get('/types', ProductController.getAllProductTypes);

/**
 * @route GET /api/v1/products/types/:id
 * @desc Get product type by ID
 * @access Private
 */
router.get('/types/:id', ProductController.getProductTypeById);

/**
 * @route POST /api/v1/products/types
 * @desc Create a new product type
 * @access Private
 */
router.post('/types', ProductController.createProductType);

/**
 * @route PUT /api/v1/products/types/:id
 * @desc Update a product type
 * @access Private
 */
router.put('/types/:id', ProductController.updateProductType);

/**
 * @route DELETE /api/v1/products/types/:id
 * @desc Delete a product type
 * @access Private
 */
router.delete('/types/:id', ProductController.deleteProductType);

// =============== CATEGORY ROUTES ===============
/**
 * @route GET /api/v1/products/categories
 * @desc Get all categories
 * @access Private
 */
router.get('/categories', ProductController.getAllCategories);

/**
 * @route GET /api/v1/products/categories/by-product-type/:productTypeId
 * @desc Get categories by product type
 * @access Private
 */
router.get('/categories/by-product-type/:productTypeId', ProductController.getCategoriesByProductType);

/**
 * @route GET /api/v1/products/categories/:id
 * @desc Get category by ID
 * @access Private
 */
router.get('/categories/:id', ProductController.getCategoryById);

/**
 * @route POST /api/v1/products/categories
 * @desc Create a new category
 * @access Private
 */
router.post('/categories', ProductController.createCategory);

/**
 * @route PUT /api/v1/products/categories/:id
 * @desc Update a category
 * @access Private
 */
router.put('/categories/:id', ProductController.updateCategory);

/**
 * @route DELETE /api/v1/products/categories/:id
 * @desc Delete a category
 * @access Private
 */
router.delete('/categories/:id', ProductController.deleteCategory);

// =============== SUBCATEGORY ROUTES ===============
/**
 * @route GET /api/v1/products/subcategories
 * @desc Get all subcategories
 * @access Private
 */
router.get('/subcategories', ProductController.getAllSubcategories);

/**
 * @route GET /api/v1/products/subcategories/by-category/:categoryId
 * @desc Get subcategories by category
 * @access Private
 */
router.get('/subcategories/by-category/:categoryId', ProductController.getSubcategoriesByCategory);

/**
 * @route GET /api/v1/products/subcategories/:id
 * @desc Get subcategory by ID
 * @access Private
 */
router.get('/subcategories/:id', ProductController.getSubcategoryById);

/**
 * @route POST /api/v1/products/subcategories
 * @desc Create a new subcategory
 * @access Private
 */
router.post('/subcategories', ProductController.createSubcategory);

/**
 * @route PUT /api/v1/products/subcategories/:id
 * @desc Update a subcategory
 * @access Private
 */
router.put('/subcategories/:id', ProductController.updateSubcategory);

/**
 * @route DELETE /api/v1/products/subcategories/:id
 * @desc Delete a subcategory
 * @access Private
 */
router.delete('/subcategories/:id', ProductController.deleteSubcategory);

// =============== PRODUCT ROUTES ===============
/**
 * @route GET /api/v1/products
 * @desc Get all products with filters and pagination
 * @access Private
 */
router.get('/', ProductController.getAllProducts);

/**
 * @route GET /api/v1/products/:id
 * @desc Get product by ID
 * @access Private
 */
router.get('/:id', ProductController.getProductById);

/**
 * @route POST /api/v1/products
 * @desc Create a new product
 * @access Private
 */
router.post('/', 
  ProductController.uploadProductImages,
  ProductController.createProduct
);

/**
 * @route PUT /api/v1/products/:id
 * @desc Update a product
 * @access Private
 */
router.put('/:id', 
  ProductController.uploadProductImages,
  ProductController.updateProduct
);

/**
 * @route DELETE /api/v1/products/:id
 * @desc Delete a product
 * @access Private
 */
router.delete('/:id', ProductController.deleteProduct);

router.get('/search/:term', permissionCheck('View Products'), ProductController.searchProducts);
router.post('/bulk/import', permissionCheck('Create Products'), ProductController.bulkImport);
router.get('/bulk/export', permissionCheck('View Products'), ProductController.bulkExport);

// Category routes
router.get('/categories', permissionCheck('View Categories'), CategoryController.getAllCategories);
router.post('/categories', permissionCheck('Create Categories'), validateRequest(), CategoryController.createCategory);
router.get('/categories/:id', permissionCheck('View Categories'), CategoryController.getCategoryById);
router.put('/categories/:id', permissionCheck('Update Categories'), validateRequest(), CategoryController.updateCategory);
router.delete('/categories/:id', permissionCheck('Delete Categories'), CategoryController.deleteCategory);
router.get('/categories/:id/products', permissionCheck('View Products'), CategoryController.getCategoryProducts);
router.get('/categories/tree', permissionCheck('View Categories'), CategoryController.getCategoryTree);

// Attribute routes
router.get('/attributes', permissionCheck('View Products'), AttributeController.getAllAttributes);
router.post('/attributes', permissionCheck('Create Products'), validateRequest(), AttributeController.createAttribute);
router.get('/attributes/:id', permissionCheck('View Products'), AttributeController.getAttributeById);
router.put('/attributes/:id', permissionCheck('Update Products'), validateRequest(), AttributeController.updateAttribute);
router.delete('/attributes/:id', permissionCheck('Delete Products'), AttributeController.deleteAttribute);

// Inventory routes
router.get('/inventory', permissionCheck('View Inventory'), InventoryController.getAllInventory);
router.put('/inventory/:productId', permissionCheck('Update Inventory'), validateRequest(), InventoryController.updateInventory);
router.get('/inventory/low-stock', permissionCheck('View Inventory'), InventoryController.getLowStockProducts);
router.post('/inventory/adjustment', permissionCheck('Update Inventory'), validateRequest(), InventoryController.createInventoryAdjustment);
router.get('/inventory/history/:productId', permissionCheck('View Inventory'), InventoryController.getInventoryHistory);

module.exports = router; 