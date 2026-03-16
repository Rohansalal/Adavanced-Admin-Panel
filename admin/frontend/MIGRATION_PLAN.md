# Frontend Migration Plan

This document outlines the detailed plan for migrating the current frontend structure to the comprehensive structure needed for the E-commerce Admin Panel.

## Current Structure Analysis

The current frontend implementation uses Next.js with App Router but has a limited structure:

```
frontend/
  ├── public/                # Static assets (only a few SVG files)
  ├── src/
  │   ├── app/               # Next.js 13+ App Router
  │   │   ├── (auth)/        # Basic auth routes (login, register)
  │   │   ├── (dashboard)/   # Basic dashboard routes (dashboard, users, products, orders, etc.)
  │   │   ├── globals.css    # Global styles
  │   │   ├── layout.tsx     # Root layout
  │   │   └── page.tsx       # Home page
  │   ├── components/        # Limited component structure
  │   │   ├── layout/        # Header, Sidebar
  │   │   └── ui/            # Basic UI components (Button, Input, Modal, etc.)
  │   ├── context/           # AuthContext
  │   ├── hooks/             # useAuth
  │   └── utils/             # api utilities
  ├── package.json           # Dependencies
  └── ...                    # Config files
```

## Target Structure 

The target is a comprehensive, feature-rich admin panel structure with:

```
frontend/
  ├── public/
  │   ├── assets/            # Organized static assets
  │   │   ├── images/        # Images including logo, icons
  │   │   └── fonts/         # Custom fonts
  │   ├── favicon.ico        # Favicon
  │   ├── manifest.json      # PWA manifest
  │   ├── robots.txt         # SEO robots file
  │   └── sitemap.xml        # SEO sitemap
  │   
  ├── src/
      ├── app/               # Complete Next.js App Router structure
      ├── components/        # Comprehensive component structure
      ├── hooks/             # Extended React hooks
      ├── lib/               # Utility libraries
      ├── services/          # API services
      ├── store/             # State management
      ├── styles/            # CSS files
      └── types/             # TypeScript definitions
```

## Migration Steps

### 1. Public Directory Restructuring

**Tasks:**
- Create assets directory with subdirectories
- Move existing SVGs to appropriate folders
- Add SEO-related files

```bash
# Create directories
mkdir -p public/assets/images/icons
mkdir -p public/assets/fonts

# Move existing SVGs
mv public/*.svg public/assets/images/

# Create new files
touch public/robots.txt
touch public/sitemap.xml
touch public/manifest.json
```

### 2. App Directory Expansion

**Tasks:**
- Preserve existing (auth) and (dashboard) groups
- Add all required dashboard subdirectories
- Create API routes structure
- Add global UI states (loading, error, not-found)

```bash
# Create dashboard feature directories
mkdir -p src/app/(dashboard)/users/{create,[id],customers}
mkdir -p src/app/(dashboard)/products/{create,[id],categories,inventory}
mkdir -p src/app/(dashboard)/orders/{create,[id],processing}
mkdir -p src/app/(dashboard)/financial/{reports,transactions,refunds,discounts}
mkdir -p src/app/(dashboard)/pos/{transactions,offline-sync}
mkdir -p src/app/(dashboard)/support/{tickets,contacts,faq}
mkdir -p src/app/(dashboard)/cms/{pages,content,media,seo}
mkdir -p src/app/(dashboard)/analytics/{sales,users,products,reports}
mkdir -p src/app/(dashboard)/settings/{audit-logs,backups,roles-permissions}

# Create API routes
mkdir -p src/app/api/auth/{login,logout,session}
mkdir -p src/app/api/upload
mkdir -p src/app/api/webhook/{payment,inventory}

# Create UI state pages
touch src/app/loading.jsx
touch src/app/error.jsx
touch src/app/not-found.jsx
```

### 3. Components Directory Restructuring

**Tasks:**
- Keep existing UI and layout components
- Add comprehensive component structure for each feature
- Create shared component categories

```bash
# Create feature-specific component directories
mkdir -p src/components/auth
mkdir -p src/components/dashboard
mkdir -p src/components/users
mkdir -p src/components/products
mkdir -p src/components/orders
mkdir -p src/components/financial
mkdir -p src/components/pos
mkdir -p src/components/support
mkdir -p src/components/cms
mkdir -p src/components/analytics
mkdir -p src/components/system

# Create UI component subdirectories
mkdir -p src/components/ui/Charts

# Create shared utilities
mkdir -p src/components/forms
mkdir -p src/components/shared
```

### 4. Add Missing Directory Structure

**Tasks:**
- Create lib directory for utilities
- Create services directory for API interactions
- Create store directory for state management
- Create styles directory for CSS
- Create types directory for TypeScript definitions

```bash
# Create directories
mkdir -p src/lib
mkdir -p src/services
mkdir -p src/store
mkdir -p src/styles/themes
mkdir -p src/types
```

### 5. Add Essential Files

**Tasks:**
- Create core utility files
- Create base service files
- Create store configuration

```bash
# Utility files
touch src/lib/api.js
touch src/lib/auth.js
touch src/lib/validation.js
touch src/lib/constants.js
touch src/lib/utils.js
touch src/lib/date.js
touch src/lib/currency.js

# Service files
touch src/services/api.js
touch src/services/authService.js
touch src/services/userService.js
touch src/services/productService.js
touch src/services/orderService.js

# Store files
touch src/store/index.js
touch src/store/authStore.js
touch src/store/uiStore.js

# Style files
touch src/styles/globals.css
touch src/styles/variables.css
touch src/styles/themes/light.css
touch src/styles/themes/dark.css

# Type definitions
touch src/types/auth.ts
touch src/types/user.ts
touch src/types/product.ts
touch src/types/order.ts
```

### 6. Implement Core Components

**Tasks:**
- Create essential components for each feature
- Implement base page structures
- Set up authentication flow

Create essential component files for core functionality:

```bash
# Auth components
touch src/components/auth/LoginForm.jsx
touch src/components/auth/RegisterForm.jsx
touch src/components/auth/ProtectedRoute.jsx

# Dashboard components
touch src/components/dashboard/StatsCards.jsx
touch src/components/dashboard/RecentActivity.jsx

# User components
touch src/components/users/UserList.jsx
touch src/components/users/UserForm.jsx

# Product components
touch src/components/products/ProductList.jsx
touch src/components/products/ProductForm.jsx

# Order components
touch src/components/orders/OrderList.jsx
touch src/components/orders/OrderDetails.jsx
```

### 7. Create Page Templates

**Tasks:**
- Create template pages for each section
- Implement layouts for each route group

```bash
# Create page templates
touch src/app/(dashboard)/dashboard/page.jsx
touch src/app/(dashboard)/users/page.jsx
touch src/app/(dashboard)/products/page.jsx
touch src/app/(dashboard)/orders/page.jsx
```

## Phased Implementation Plan

### Phase 1: Core Structure
- Set up the directory structure
- Implement essential navigation
- Create authentication flow

### Phase 2: Dashboard & User Management
- Implement dashboard analytics
- Create user management features
- Set up roles and permissions

### Phase 3: Product & Order Management
- Implement product management
- Create order processing
- Set up inventory management

### Phase 4: Advanced Features
- Implement financial features
- Create POS system
- Set up CMS capabilities

### Phase 5: Analytics & Settings
- Implement analytics dashboards
- Create report generation
- Set up system settings

## Migration Checklist

- [ ] Restructure public directory
- [ ] Expand app directory with all routes
- [ ] Enhance components directory structure
- [ ] Add missing directories (lib, services, store, etc.)
- [ ] Create essential utility files
- [ ] Implement core components
- [ ] Create page templates
- [ ] Set up authentication flow
- [ ] Implement dashboard features
- [ ] Create user management
- [ ] Build product & order management
- [ ] Add financial capabilities
- [ ] Set up analytics dashboards
- [ ] Implement system settings 