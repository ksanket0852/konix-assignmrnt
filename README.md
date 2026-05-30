# ECommerce Frontend

Next.js based frontend application for the ecommerce platform.

## Project Structure

```
frontend/
├── app/                    # Next.js app directory
│   ├── (auth)/            # Authentication pages (login, register)
│   ├── (dashboard)/       # User dashboard pages
│   ├── (product)/         # Product catalog pages
│   ├── (cart)/            # Shopping cart pages
│   ├── (checkout)/        # Checkout flow pages
│   ├── (order)/           # Order pages
│   └── api/               # API routes
├── components/            # Reusable React components
│   ├── common/            # Common components (Header, Footer, Navigation)
│   ├── product/           # Product-related components
│   ├── cart/              # Cart-related components
│   ├── auth/              # Authentication components
│   └── checkout/          # Checkout components
├── lib/                   # Utility functions and helpers
│   ├── api/               # GraphQL/API client functions
│   ├── hooks/             # Custom React hooks
│   └── utils/             # Helper utilities
├── store/                 # State management (Redux/Zustand)
│   ├── slices/            # Redux slices or store modules
│   └── hooks/             # Custom store hooks
├── types/                 # TypeScript type definitions
├── styles/                # Global styles and CSS
└── public/                # Static assets (images, fonts, etc.)
```

## Features

- Product catalog browsing
- Shopping cart management
- User authentication
- Checkout process
- Order management
- User dashboard

## Getting Started

1. Install dependencies: `npm install`
2. Start development server: `npm run dev`
3. Build for production: `npm run build`

# knox_assignment
