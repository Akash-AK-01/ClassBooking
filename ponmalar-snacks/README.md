# PonmalarSnacks - E-Commerce Website

A beautiful and responsive e-commerce web application for a South Indian snacks shop built with React.js. This application features a modern UI, mobile responsiveness, shopping cart functionality, and a complete admin panel for product management.

## Features

### Customer Features
- **Home Page**: Eye-catching landing page with featured products and business information
- **Products Page**: Browse all products with category filtering
- **Shopping Cart**: Add products to cart, adjust quantities, and view order summary
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop devices
- **Interactive UI**: Smooth animations and user-friendly interface

### Admin Features
- **Product Management**: Add, edit, and delete products
- **Image Upload**: Upload product images or use image URLs
- **Category Management**: Organize products by category (Savory, Sweet, Spicy, Mixed)
- **Stock Status**: Mark products as in-stock or out-of-stock
- **Easy Access**: Simple admin mode toggle (demo authentication)

## Technology Stack

- **Frontend**: React.js 18
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Build Tool**: Vite
- **State Management**: React Context API
- **Storage**: Local Storage for persistence
- **Styling**: Pure CSS with responsive design

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd ponmalar-snacks
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

## Project Structure

```
ponmalar-snacks/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation header
│   │   └── Header.css
│   ├── pages/
│   │   ├── Home.jsx            # Landing page
│   │   ├── Home.css
│   │   ├── Products.jsx        # Products listing
│   │   ├── Products.css
│   │   ├── Cart.jsx            # Shopping cart
│   │   ├── Cart.css
│   │   ├── Admin.jsx           # Admin panel
│   │   └── Admin.css
│   ├── context/
│   │   └── AppContext.jsx      # Global state management
│   ├── App.jsx                 # Main app component
│   ├── App.css
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles
├── public/
├── package.json
└── README.md
```

## Usage Guide

### For Customers

1. **Browse Products**: Click on "Products" in the navigation to view all available snacks
2. **Filter by Category**: Use category buttons to filter products by type (All, Savory, Sweet, etc.)
3. **Add to Cart**: Click "Add to Cart" button on any product
4. **View Cart**: Click the cart icon to see your items
5. **Adjust Quantities**: Use +/- buttons to change quantities in the cart
6. **Remove Items**: Click the trash icon to remove items from cart

### For Admins

1. **Access Admin Panel**: Click "Admin" in the navigation (or access via URL `/admin`)
2. **Enable Admin Mode**: Click "Enter Admin Mode" button
3. **Add Product**:
   - Click "Add New Product" button
   - Fill in product details (name, price, category, description)
   - Upload an image or paste an image URL
   - Click "Add Product"
4. **Edit Product**: Click the edit icon on any product in the table
5. **Delete Product**: Click the delete icon (requires confirmation)
6. **Exit Admin Mode**: Click "Exit Admin" to return to customer view

## Features in Detail

### Responsive Design
- **Mobile First**: Optimized for smartphones with touch-friendly buttons
- **Tablet Support**: Adjusted layouts for medium-sized screens
- **Desktop**: Full-featured experience on large screens
- **Dynamic Navigation**: Navigation adapts to screen size

### Shopping Cart
- **Persistent Storage**: Cart data saved in browser local storage
- **Real-time Updates**: Cart badge shows item count
- **Quantity Management**: Easy +/- controls
- **Price Calculation**: Automatic total calculation
- **Empty State**: Friendly message when cart is empty

### Admin Panel
- **Image Upload**: Support for file upload and URL input
- **Form Validation**: Required fields enforced
- **Instant Updates**: Changes reflected immediately
- **Product Preview**: See image preview before saving
- **Confirmation Dialogs**: Prevent accidental deletions

### Data Persistence
All data is stored in browser's local storage:
- Products list
- Shopping cart
- Admin status

## Customization

### Adding New Categories
Edit the category options in `src/pages/Admin.jsx`:
```jsx
<select name="category" ...>
  <option value="Savory">Savory</option>
  <option value="Sweet">Sweet</option>
  <option value="YourNewCategory">Your New Category</option>
</select>
```

### Changing Colors
Main colors are defined in CSS files. Update the gradient colors:
```css
/* Orange gradient (primary) */
background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
```

### Modifying Default Products
Edit initial products in `src/context/AppContext.jsx`:
```jsx
const [products, setProducts] = useState(() => {
  // Your default products here
});
```

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## Preview Production Build

```bash
npm run preview
```

## Notes

- **Payment Integration**: This is a demo application. Payment functionality is not included.
- **Authentication**: Admin authentication is simplified for demo purposes. Implement proper authentication for production.
- **Image Storage**: Currently using external URLs and base64. Consider using a proper image hosting service for production.
- **Backend**: This is a frontend-only application. For production, integrate with a backend API.

## Future Enhancements

- User authentication and registration
- Order history and tracking
- Payment gateway integration
- Backend API integration
- Product reviews and ratings
- Search functionality
- Wishlist feature
- Email notifications
- Multiple image upload per product
- Product variants (size, flavor, etc.)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is open source and available for educational and commercial use.

## Support

For issues or questions, please open an issue in the repository.

---

Made with ❤️ for PonmalarSnacks
