# Grocify - E-Commerce Grocery Platform

A modern, full-featured grocery e-commerce platform built with Next.js, featuring product browsing, shopping cart, checkout, and admin dashboard.

## Features

### Customer Features
- **Product Catalog**: Browse fresh groceries with search and category filtering
- **Shopping Cart**: Add/remove items, adjust quantities, view totals
- **Checkout**: Multi-step checkout with shipping and payment information
- **User Authentication**: Sign up and login functionality
- **Order Management**: Track orders and order history

### Admin Features
- **Dashboard**: View key metrics (revenue, orders, products, customers)
- **Product Management**: Add, edit, and delete products
- **Order Management**: View and manage customer orders
- **Inventory Tracking**: Monitor product stock levels

## Tech Stack

- **Frontend**: Next.js 15, React, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **API**: Next.js Route Handlers
- **State Management**: React hooks, localStorage
- **Icons**: Lucide React

## Project Structure

\`\`\`
app/
├── page.tsx                 # Home page
├── products/               # Product catalog
├── cart/                   # Shopping cart
├── checkout/               # Checkout flow
├── login/                  # User login
├── signup/                 # User registration
├── admin/                  # Admin dashboard
└── api/                    # API routes
    ├── products/
    ├── auth/
    ├── cart/
    ├── orders/
    └── payment/

components/
├── header.tsx              # Navigation header
├── hero.tsx                # Hero section
├── product-grid.tsx        # Product grid display
├── product-card.tsx        # Individual product card
├── footer.tsx              # Footer
└── payment-form.tsx        # Payment form component

lib/
├── auth.ts                 # Authentication utilities
└── payment-utils.ts        # Payment validation utilities

hooks/
└── use-auth.ts             # Authentication hook
\`\`\`

## Getting Started

### Installation

1. Clone the repository
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## API Endpoints

### Products
- `GET /api/products` - Get all products (supports filtering by category and search)
- `POST /api/products` - Create new product (admin only)

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `POST /api/cart/remove` - Remove item from cart

### Orders
- `GET /api/orders` - Get all orders
- `POST /api/orders` - Create new order

### Payment
- `POST /api/payment` - Process payment

## Features in Detail

### Product Catalog
- Browse all products with category filtering
- Search products by name or description
- View product details including price and stock
- Add products to cart with quantity selection

### Shopping Cart
- View all items in cart
- Adjust item quantities
- Remove items
- View order summary with tax and delivery costs
- Proceed to checkout

### Checkout
- Multi-step checkout process
- Shipping information form
- Payment information form
- Order confirmation with order ID

### Admin Dashboard
- View key business metrics
- Manage product inventory
- View and manage customer orders
- Add new products

## Authentication

The app uses localStorage for storing authentication tokens. In production, implement proper JWT-based authentication with secure token storage.

## Payment Processing

Currently uses mock payment processing. To integrate real payments:
1. Set up Stripe account
2. Add Stripe API keys to environment variables
3. Replace mock payment handler with Stripe integration

## Customization

### Colors
Edit `app/globals.css` to customize the color scheme. The app uses CSS custom properties for theming.

### Products
Update the `PRODUCTS` array in API routes to add more products or connect to a real database.

### Branding
- Update logo in `components/header.tsx`
- Modify company name in `components/footer.tsx`
- Update metadata in `app/layout.tsx`

## Future Enhancements

- Real database integration (MongoDB, PostgreSQL)
- Stripe payment integration
- Email notifications
- User profiles and order history
- Product reviews and ratings
- Wishlist functionality
- Promotional codes and discounts
- Real-time inventory updates
- Order tracking with delivery status

## License

MIT

## Support

For issues or questions, please open an issue in the repository.
