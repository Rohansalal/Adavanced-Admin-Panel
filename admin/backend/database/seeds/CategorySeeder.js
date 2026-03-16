/**
 * Category Seeder
 * Creates default product categories
 */
'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const now = new Date();
    
    // Find default company ID
    const [companies] = await queryInterface.sequelize.query(
      `SELECT id FROM companies LIMIT 1`
    );

    if (companies.length === 0) {
      console.log('No companies found. Skipping category seeding.');
      return Promise.resolve();
    }

    const defaultCompanyId = companies[0].id;
    
    // Create parent categories first
    const parentCategories = [
      {
        name: 'Electronics',
        slug: 'electronics',
        description: 'Electronic devices and accessories',
        parent_id: null,
        status: 'active',
        sort_order: 1,
        company_id: defaultCompanyId,
        created_at: now,
        updated_at: now
      },
      {
        name: 'Clothing',
        slug: 'clothing',
        description: 'Apparel and fashion items',
        parent_id: null,
        status: 'active',
        sort_order: 2,
        company_id: defaultCompanyId,
        created_at: now,
        updated_at: now
      },
      {
        name: 'Home & Kitchen',
        slug: 'home-kitchen',
        description: 'Products for home and kitchen use',
        parent_id: null,
        status: 'active',
        sort_order: 3,
        company_id: defaultCompanyId,
        created_at: now,
        updated_at: now
      },
      {
        name: 'Books',
        slug: 'books',
        description: 'Books and publications',
        parent_id: null,
        status: 'active',
        sort_order: 4,
        company_id: defaultCompanyId,
        created_at: now,
        updated_at: now
      }
    ];
    
    await queryInterface.bulkInsert('categories', parentCategories);
    
    // Get inserted parent categories
    const [insertedCategories] = await queryInterface.sequelize.query(
      `SELECT id, name FROM categories WHERE parent_id IS NULL`
    );
    
    // Map to easily find IDs by category name
    const categoryMap = {};
    insertedCategories.forEach(category => {
      categoryMap[category.name] = category.id;
    });
    
    // Create subcategories
    const subCategories = [
      // Electronics subcategories
      {
        name: 'Smartphones',
        slug: 'smartphones',
        description: 'Mobile phones and accessories',
        parent_id: categoryMap['Electronics'],
        status: 'active',
        sort_order: 1,
        company_id: defaultCompanyId,
        created_at: now,
        updated_at: now
      },
      {
        name: 'Laptops',
        slug: 'laptops',
        description: 'Notebook computers',
        parent_id: categoryMap['Electronics'],
        status: 'active',
        sort_order: 2,
        company_id: defaultCompanyId,
        created_at: now,
        updated_at: now
      },
      {
        name: 'Audio',
        slug: 'audio',
        description: 'Headphones, speakers and audio equipment',
        parent_id: categoryMap['Electronics'],
        status: 'active',
        sort_order: 3,
        company_id: defaultCompanyId,
        created_at: now,
        updated_at: now
      },
      
      // Clothing subcategories
      {
        name: "Men's Clothing",
        slug: 'mens-clothing',
        description: 'Clothing for men',
        parent_id: categoryMap['Clothing'],
        status: 'active',
        sort_order: 1,
        company_id: defaultCompanyId,
        created_at: now,
        updated_at: now
      },
      {
        name: "Women's Clothing",
        slug: 'womens-clothing',
        description: 'Clothing for women',
        parent_id: categoryMap['Clothing'],
        status: 'active',
        sort_order: 2,
        company_id: defaultCompanyId,
        created_at: now,
        updated_at: now
      },
      {
        name: 'Shoes',
        slug: 'shoes',
        description: 'Footwear for all',
        parent_id: categoryMap['Clothing'],
        status: 'active',
        sort_order: 3,
        company_id: defaultCompanyId,
        created_at: now,
        updated_at: now
      },
      
      // Home & Kitchen subcategories
      {
        name: 'Cookware',
        slug: 'cookware',
        description: 'Pots, pans and cooking equipment',
        parent_id: categoryMap['Home & Kitchen'],
        status: 'active',
        sort_order: 1,
        company_id: defaultCompanyId,
        created_at: now,
        updated_at: now
      },
      {
        name: 'Furniture',
        slug: 'furniture',
        description: 'Home furniture items',
        parent_id: categoryMap['Home & Kitchen'],
        status: 'active',
        sort_order: 2,
        company_id: defaultCompanyId,
        created_at: now,
        updated_at: now
      },
      
      // Books subcategories
      {
        name: 'Fiction',
        slug: 'fiction',
        description: 'Fiction books',
        parent_id: categoryMap['Books'],
        status: 'active',
        sort_order: 1,
        company_id: defaultCompanyId,
        created_at: now,
        updated_at: now
      },
      {
        name: 'Non-Fiction',
        slug: 'non-fiction',
        description: 'Non-fiction books',
        parent_id: categoryMap['Books'],
        status: 'active',
        sort_order: 2,
        company_id: defaultCompanyId,
        created_at: now,
        updated_at: now
      }
    ];
    
    return queryInterface.bulkInsert('categories', subCategories);
  },

  down: async (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete('categories', null, {});
  }
}; 