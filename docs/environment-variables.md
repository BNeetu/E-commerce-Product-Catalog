# Environment Variables Documentation

## Overview

This document outlines all environment variables used in the E-Commerce Catalog application. Currently, the application doesn't require any environment variables for basic functionality, but this documentation provides guidance for future enhancements and customization.

## Current Configuration

The application uses the following default configurations:

### Application Settings
- **Default Theme**: `light` (configurable in `src/context/AppContext.tsx`)
- **Default View Mode**: `grid` (configurable in `src/context/AppContext.tsx`)
- **Cart Persistence**: Enabled via localStorage
- **Wishlist Persistence**: Enabled via localStorage
- **Theme Persistence**: Enabled via localStorage

### API Configuration
- **Mock Data**: Currently using mock product data from `src/services/api.ts`
- **API Timeout**: Not applicable (mock data)
- **Base URL**: Not applicable (mock data)

## Future Environment Variables

When integrating with a real backend API, you may need these environment variables:

### Example .env.local file:
```bash
# Application Configuration
REACT_APP_NAME=E-Commerce Catalog
REACT_APP_VERSION=1.0.0

# API Configuration
REACT_APP_API_URL=https://api.yourapp.com
REACT_APP_API_TIMEOUT=10000

# Analytics (optional)
REACT_APP_GOOGLE_ANALYTICS_ID=your-ga-id
REACT_APP_SENTRY_DSN=your-sentry-dsn

# Feature Flags
REACT_APP_ENABLE_ANALYTICS=false
REACT_APP_ENABLE_ERROR_REPORTING=false

# Theme Configuration
REACT_APP_DEFAULT_THEME=light
REACT_APP_ENABLE_THEME_PERSISTENCE=true
```

## Configuration Files

### AppContext Configuration
The main configuration is handled in `src/context/AppContext.tsx`:

```typescript
const initialState: AppState = {
  products: [],
  cart: [],
  wishlist: [],
  filters: {
    category: '',
    priceRange: [0, 1000],
    rating: 0,
    searchQuery: '',
  },
  loading: false,
  error: null,
  viewMode: 'grid',
  theme: 'light', // Default theme
};
```

### Service Configuration
API configuration is in `src/services/api.ts`:

```typescript
// Mock data configuration
const PRODUCTS_PER_PAGE = 12;
const API_DELAY = 500; // Simulate network delay
```

## Local Storage Keys

The application uses the following localStorage keys:

- `ecommerce-cart`: Shopping cart items
- `ecommerce-wishlist`: Wishlist items
- `ecommerce-theme`: Theme preference (light/dark)

## Customization

### Changing Default Theme
To change the default theme from light to dark:

1. Open `src/context/AppContext.tsx`
2. Change `theme: 'light'` to `theme: 'dark'` in the `initialState`

### Adding New Configuration
To add new configuration options:

1. Update the `AppState` interface in `src/types/index.ts`
2. Add the new property to `initialState` in `src/context/AppContext.tsx`
3. Add persistence logic if needed

## Security Considerations

- Never commit `.env.local` files to version control
- Use `REACT_APP_` prefix for client-side environment variables
- Sensitive data should be handled server-side
- Validate all environment variables before use

## Deployment

### Vercel
- Set environment variables in the Vercel dashboard
- Use the same `REACT_APP_` prefix

### Netlify
- Set environment variables in the Netlify dashboard
- Use the same `REACT_APP_` prefix

### GitHub Pages
- GitHub Pages doesn't support server-side environment variables
- Use build-time environment variables only


