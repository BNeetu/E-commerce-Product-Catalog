# 🛍️ E-Commerce Product Catalog

A modern, responsive e-commerce product catalog application built with React and TypeScript, featuring advanced user experience enhancements, dark mode support, and comprehensive product management capabilities.

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0.0-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3.0-38B2AC?style=flat-square&logo=tailwind-css)
![Vite](https://img.shields.io/badge/Vite-4.4.0-646CFF?style=flat-square&logo=vite)

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Architecture Decisions](#architecture-decisions)
- [Setup Instructions](#setup-instructions)
- [Environment Variables](#environment-variables)
- [Live Demo](#live-demo)
- [Screenshots](#screenshots)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Project Overview

This e-commerce catalog application provides a comprehensive shopping experience with modern UI/UX features. It's designed to showcase products in an intuitive grid/list layout with advanced filtering, sorting, and user interaction capabilities. The application emphasizes performance, accessibility, and user experience through features like skeleton loading, smooth animations, and responsive design.

### Key Highlights
- **Modern UI/UX**: Clean, intuitive interface with smooth animations
- **Dark Mode Support**: Complete theme switching with persistent user preferences
- **Mobile-First Design**: Fully responsive across all device sizes
- **Performance Optimized**: Skeleton loaders and efficient state management
- **Accessibility**: WCAG compliant with keyboard navigation support

## ✨ Features

### 🛒 Core E-Commerce Features
- **Product Catalog**: Dynamic product listing with grid/list view toggle
- **Product Details**: Comprehensive product information pages
- **Shopping Cart**: Add, remove, and update quantities with persistent storage
- **Wishlist/Favorites**: Save products for later with heart icon toggle
- **Quick View Modal**: Preview products without leaving the catalog
- **Checkout Process**: Complete order summary and checkout flow

### 🎨 User Experience Enhancements
- **Dark/Light Mode**: Toggle between themes with localStorage persistence
- **Skeleton Loaders**: Smooth loading states for better perceived performance
- **Smart Notifications**: Custom "Add to Cart" popup with product details
- **Advanced Filtering**: Filter by category, price range, and ratings
- **Sorting Options**: Sort by price, rating, and popularity
- **Search Functionality**: Real-time product search with debouncing

### 📱 Responsive Design
- **Mobile-First**: Optimized for mobile devices
- **Tablet Support**: Perfect layout adaptation for tablets
- **Desktop Enhancement**: Rich desktop experience with hover effects
- **Touch-Friendly**: Optimized touch interactions for mobile

### 🚀 Performance Features
- **Lazy Loading**: Components load as needed
- **Optimized Images**: Efficient image handling and loading
- **State Management**: Efficient React Context with useReducer
- **Local Storage**: Persistent cart, wishlist, and theme preferences

## 🛠️ Technology Stack

### Frontend
- **React 18.2.0** - Modern React with hooks and concurrent features
- **TypeScript 5.0.0** - Type-safe development with enhanced IDE support
- **Vite 4.4.0** - Fast build tool and development server
- **Tailwind CSS 3.3.0** - Utility-first CSS framework for rapid UI development

### UI & Icons
- **Lucide React** - Beautiful, customizable icons
- **Custom CSS Animations** - Smooth transitions and micro-interactions

### Routing & Navigation
- **React Router DOM 6.8.0** - Client-side routing and navigation

### State Management
- **React Context API** - Global state management without external dependencies
- **useReducer Hook** - Complex state logic management
- **LocalStorage** - Client-side data persistence

### Development Tools
- **ESLint** - Code linting and quality assurance
- **TypeScript Compiler** - Type checking and compilation
- **Vite Dev Server** - Hot module replacement and fast refresh

## 🏗️ Architecture Decisions

### State Management Strategy
**Decision**: React Context API with useReducer over Redux
**Rationale**: 
- Simpler setup and maintenance for this project size
- No additional dependencies or boilerplate code
- Built-in React patterns that team members are familiar with
- Sufficient for the application's state complexity

### Styling Approach
**Decision**: Tailwind CSS utility-first approach
**Rationale**:
- Rapid UI development with consistent design system
- Responsive design built-in with utility classes
- Dark mode support through CSS class toggling
- Smaller bundle size compared to component libraries

### Component Architecture
**Decision**: Functional components with hooks over class components
**Rationale**:
- Modern React patterns and better performance
- Easier testing and debugging
- Better TypeScript integration
- Consistent with React 18+ best practices

### Theme Management
**Decision**: CSS class-based theme switching with localStorage persistence
**Rationale**:
- Simple implementation with immediate visual feedback
- Persistent user preferences across sessions
- Easy to extend with additional themes
- No complex state management for theme switching

### Data Persistence
**Decision**: LocalStorage for client-side data persistence
**Rationale**:
- No backend dependency for this demo application
- Fast data access and updates
- User data persists across browser sessions
- Simple implementation for cart, wishlist, and preferences

## 🚀 Setup Instructions

### Prerequisites
- **Node.js** (v16.0.0 or higher)
- **npm** (v8.0.0 or higher) or **yarn** (v1.22.0 or higher)
- **Git** for version control

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ecommerce-catalog.git
   cd ecommerce-catalog
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Access the application**
   - Open your browser and navigate to `http://localhost:3000`
   - The application will automatically reload when you make changes

### Build for Production

```bash
npm run build
# or
yarn build
```

This creates a `build` folder with optimized production files.

### Additional Scripts

```bash
# Run linting
npm run lint

# Fix linting issues automatically
npm run lint:fix

# Type checking
npm run type-check

# Preview production build
npm run preview
```

## 🔧 Environment Variables

This application doesn't require any environment variables for basic functionality. All configuration is handled through:

- **Component props** for customization
- **CSS custom properties** for theming
- **LocalStorage** for user preferences

### Optional Configuration

If you need to customize the application, you can modify:

```typescript
// src/context/AppContext.tsx
const initialState: AppState = {
  // Customize initial state
  products: [],
  cart: [],
  wishlist: [],
  theme: 'light', // Default theme
  // ... other properties
};
```

## 🌐 Live Demo

### Deployed Application
🚀 **Live URL**: [https://your-ecommerce-catalog.vercel.app](https://your-ecommerce-catalog.vercel.app)

### Deployment Platforms
- **Vercel** (Recommended) - Automatic deployments from GitHub
- **Netlify** - Easy deployment with drag-and-drop
- **GitHub Pages** - Free hosting for static sites

### Mobile Compatibility
✅ **Tested on**:
- iOS Safari (iPhone 12+)
- Android Chrome (Android 10+)
- iPad Safari
- Desktop Chrome, Firefox, Safari, Edge

## 📸 Screenshots

### Desktop View - Light Mode
![Desktop Light Mode](./docs/screenshots/desktop-light.png)
*Clean, modern interface with product grid layout*

### Desktop View - Dark Mode
![Desktop Dark Mode](./docs/screenshots/desktop-dark.png)
*Elegant dark theme with blue accent colors*

### Mobile View
![Mobile View](./docs/screenshots/mobile-view.png)
*Fully responsive mobile interface*

### Product Quick View Modal
![Quick View Modal](./docs/screenshots/quick-view.png)
*Smooth modal with product details and actions*

### Shopping Cart
![Shopping Cart](./docs/screenshots/shopping-cart.png)
*Comprehensive cart management interface*

### Wishlist Page
![Wishlist Page](./docs/screenshots/wishlist.png)
*Saved products with easy management*

### Checkout Process
![Checkout Process](./docs/screenshots/checkout.png)
*Complete checkout flow with order summary*

## 📁 Project Structure

```
ecommerce-catalog/
├── public/                 # Static assets
│   ├── index.html         # HTML template
│   └── favicon.ico        # Site icon
├── src/                   # Source code
│   ├── components/        # React components
│   │   ├── Cart.tsx      # Shopping cart component
│   │   ├── Checkout.tsx  # Checkout process
│   │   ├── FilterModal.tsx # Advanced filtering
│   │   ├── Header.tsx    # Navigation header
│   │   ├── Notification.tsx # Custom notifications
│   │   ├── ProductCard.tsx # Product display card
│   │   ├── ProductDetail.tsx # Product details page
│   │   ├── ProductList.tsx # Product listing
│   │   ├── QuickViewModal.tsx # Quick view modal
│   │   ├── SkeletonLoader.tsx # Loading states
│   │   └── Wishlist.tsx  # Wishlist management
│   ├── context/          # React Context
│   │   └── AppContext.tsx # Global state management
│   ├── types/            # TypeScript type definitions
│   │   └── index.ts      # Shared types
│   ├── App.tsx           # Main application component
│   ├── index.tsx         # Application entry point
│   └── styles.css        # Global styles and animations
├── docs/                 # Documentation
│   └── screenshots/      # Project screenshots
├── .gitignore           # Git ignore rules
├── package.json         # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
└── README.md           # Project documentation
```

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add some amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Development Guidelines
- Follow TypeScript best practices
- Use meaningful commit messages
- Add tests for new features
- Ensure mobile responsiveness
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Team** for the amazing framework
- **Tailwind CSS** for the utility-first CSS framework
- **Lucide** for the beautiful icon set
- **Vite** for the fast build tool

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**

*For questions or support, please open an issue on GitHub.*