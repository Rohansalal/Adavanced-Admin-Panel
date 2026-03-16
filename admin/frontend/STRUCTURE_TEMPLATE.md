# Target Directory Structure Template

This file contains the target directory structure for the E-commerce Admin Panel frontend application.

```
frontend/                             # Next.js Frontend Application
├── public/
│   ├── favicon.ico                   # Favicon
│   ├── manifest.json                 # PWA manifest
│   ├── robots.txt                    # SEO robots file
│   ├── sitemap.xml                   # SEO sitemap
│   └── assets/                       # Static assets
│       ├── images/
│       │   ├── logo.png
│       │   ├── placeholder.jpg
│       │   └── icons/
│       └── fonts/
│
├── src/
│   ├── app/                          # Next.js 13+ App Router
│   │   ├── (auth)/                   # Route group for auth pages
│   │   │   ├── login/
│   │   │   │   └── page.jsx          # Login page
│   │   │   ├── register/
│   │   │   │   └── page.jsx          # Registration page
│   │   │   ├── reset-password/
│   │   │   │   └── page.jsx          # Password reset page
│   │   │   └── layout.jsx            # Auth layout
│   │   │
│   │   ├── (dashboard)/              # Protected dashboard routes
│   │   │   ├── dashboard/
│   │   │   │   └── page.jsx          # Main dashboard
│   │   │   │
│   │   │   ├── users/
│   │   │   │   ├── page.jsx          # Users listing
│   │   │   │   ├── create/
│   │   │   │   │   └── page.jsx      # Create user
│   │   │   │   ├── [id]/
│   │   │   │   │   ├── page.jsx      # User details
│   │   │   │   │   └── edit/
│   │   │   │   │       └── page.jsx  # Edit user
│   │   │   │   └── customers/
│   │   │   │       ├── page.jsx      # Customer listing
│   │   │   │       └── [id]/
│   │   │   │           └── page.jsx  # Customer details
│   │   │   │
│   │   │   ├── products/
│   │   │   │   ├── page.jsx          # Products listing
│   │   │   │   ├── create/
│   │   │   │   │   └── page.jsx      # Create product
│   │   │   │   ├── [id]/
│   │   │   │   │   ├── page.jsx      # Product details
│   │   │   │   │   └── edit/
│   │   │   │   │       └── page.jsx  # Edit product
│   │   │   │   ├── categories/
│   │   │   │   │   ├── page.jsx      # Categories
│   │   │   │   │   └── [id]/
│   │   │   │   │       └── page.jsx  # Category details
│   │   │   │   └── inventory/
│   │   │   │       └── page.jsx      # Inventory management
│   │   │   │
│   │   │   ├── orders/
│   │   │   │   ├── page.jsx          # Orders listing
│   │   │   │   └── [id]/
│   │   │   │       └── page.jsx      # Order details
│   │   │   │
│   │   │   ├── settings/
│   │   │   │   └── page.jsx          # System settings
│   │   │   │
│   │   │   └── layout.jsx            # Dashboard layout
│   │   │
│   │   ├── api/                      # Next.js API Routes
│   │   │   ├── auth/
│   │   │   │   └── login/
│   │   │   │       └── route.js      # Login API endpoint
│   │   │   └── upload/
│   │   │       └── route.js          # File upload endpoint
│   │   │
│   │   ├── globals.css               # Global styles
│   │   ├── layout.jsx                # Root layout
│   │   ├── page.jsx                  # Home page (redirects to dashboard)
│   │   ├── loading.jsx               # Global loading UI
│   │   ├── error.jsx                 # Global error UI
│   │   └── not-found.jsx             # 404 page
│   │
│   ├── components/                   # Reusable components
│   │   ├── ui/                       # Base UI components
│   │   │   ├── Button.jsx            # Button component
│   │   │   ├── Input.jsx             # Input component
│   │   │   ├── Modal.jsx             # Modal component
│   │   │   ├── Table.jsx             # Data table component
│   │   │   ├── Card.jsx              # Card component
│   │   │   ├── Alert.jsx             # Alert component
│   │   │   └── Loader.jsx            # Loading component
│   │   │
│   │   ├── layout/
│   │   │   ├── Header.jsx            # Main header
│   │   │   ├── Sidebar.jsx           # Navigation sidebar
│   │   │   └── Footer.jsx            # Footer component
│   │   │
│   │   ├── auth/
│   │   │   ├── LoginForm.jsx         # Login form
│   │   │   └── RegisterForm.jsx      # Registration form
│   │   │
│   │   ├── dashboard/
│   │   │   ├── StatsCards.jsx        # Dashboard statistics cards
│   │   │   └── RecentActivity.jsx    # Recent activities widget
│   │   │
│   │   ├── users/
│   │   │   ├── UserList.jsx          # User listing table
│   │   │   └── UserForm.jsx          # User create/edit form
│   │   │
│   │   ├── products/
│   │   │   ├── ProductList.jsx       # Product listing table
│   │   │   └── ProductForm.jsx       # Product create/edit form
│   │   │
│   │   ├── orders/
│   │   │   ├── OrderList.jsx         # Order listing table
│   │   │   └── OrderDetails.jsx      # Order details view
│   │   │
│   │   ├── forms/                    # Form-specific components
│   │   │   ├── FormField.jsx         # Generic form field
│   │   │   └── FormActions.jsx       # Form action buttons
│   │   │
│   │   └── shared/                   # Shared utility components
│   │       ├── DataTable.jsx         # Advanced data table
│   │       ├── SearchBar.jsx         # Search bar component
│   │       └── FilterPanel.jsx       # Filter panel component
│   │
│   ├── hooks/                        # Custom React hooks
│   │   ├── useAuth.js                # Authentication hook
│   │   ├── useApi.js                 # API hook
│   │   └── useForm.js                # Form handling hook
│   │
│   ├── lib/                          # Library utilities and configurations
│   │   ├── api.js                    # API client configuration
│   │   ├── auth.js                   # Authentication utilities
│   │   ├── validation.js             # Validation schemas
│   │   └── constants.js              # Application constants
│   │
│   ├── services/                     # API services
│   │   ├── api.js                    # Base API service
│   │   ├── authService.js            # Authentication API
│   │   ├── userService.js            # User management API
│   │   ├── productService.js         # Product management API
│   │   └── orderService.js           # Order management API
│   │
│   ├── store/                        # State management
│   │   ├── index.js                  # Store configuration
│   │   ├── authStore.js              # Authentication state
│   │   └── uiStore.js                # UI state (modals, notifications)
│   │
│   ├── styles/                       # Styling files
│   │   ├── globals.css               # Global styles
│   │   ├── variables.css             # CSS variables
│   │   └── themes/                   # Theme files
│   │       ├── light.css             # Light theme
│   │       └── dark.css              # Dark theme
│   │
│   └── types/                        # TypeScript type definitions
│       ├── auth.ts                   # Authentication types
│       ├── user.ts                   # User types
│       ├── product.ts                # Product types
│       └── order.ts                  # Order types
│
├── .env.local                        # Local environment variables
├── .env.example                      # Environment variables template
├── next.config.js                    # Next.js configuration
├── tailwind.config.js                # Tailwind CSS configuration
├── tsconfig.json                     # TypeScript configuration
├── package.json                      # Dependencies
└── README.md                         # Frontend documentation
```

This structure is a simplified version of the requested comprehensive structure. For the complete expanded version with all features, please refer to the detailed structure in the original request. 