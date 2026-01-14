# Rearview Pottery - Handcrafted Ceramic Art

A modern, sleek e-commerce website for Rearview Pottery, showcasing handcrafted ceramic pieces that blend rustic charm with contemporary artistry.

## Features

### E-Commerce
- **Product Catalog** - Beautiful grid layout showcasing pottery pieces
- **Shopping Cart** - Fully functional cart with add/remove/update quantity
- **Product Filtering** - Filter by category (Mugs, Bowls, Vases, Plates, Decorative)
- **Search** - Real-time search across products
- **Sorting** - Sort by price, newest, or featured items
- **Stripe Integration** - Ready for payment processing (placeholder implemented)

### Design
- **Modern & Sleek** - Clean, minimalist design inspired by top pottery shops
- **Custom Logo** - Unique "Rearview" logo with mirrored "rear" text
- **Brand Colors** - Royal blue, silver, and white accent palette
- **Responsive** - Fully mobile-friendly design
- **Smooth Animations** - Fade-ins, hover effects, and transitions

### Pages & Sections
- **Hero Section** - Eye-catching landing with call-to-action buttons
- **Shop Collection** - Main product grid with filtering and search
- **Instagram Feed** - Showcase your pottery process and work
- **About Section** - Tell your story and craft
- **Custom Orders** - Form for customers to request custom pieces
- **Footer** - Contact info, links, and social media

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables** (optional)
   ```bash
   cp .env.example .env
   ```

   Add to `.env`:
   ```
   PORT=3000
   STRIPE_SECRET_KEY=your_stripe_key_here
   ```

3. **Start the server**
   ```bash
   npm start
   ```

   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## Project Structure

```
Status/
├── public/
│   ├── index.html          # Main HTML file
│   ├── style.css           # Complete design system
│   ├── app.js              # Frontend JavaScript (cart, filters, etc.)
│   └── logo.svg            # Rearview logo with mirrored text
├── server.js               # Express backend
├── package.json            # Dependencies
├── .env.example            # Environment variables template
└── README.md               # This file
```

## Customization Guide

### Adding Your Products

Edit the `products` array in `public/app.js`:

```javascript
const products = [
    {
        id: 1,
        name: "Your Product Name",
        category: "mugs|bowls|vases|plates|decorative",
        price: 32,
        image: "https://your-image-url.com/image.jpg",
        description: "Product description",
        badge: "new", // optional: "new" or "sold-out"
        featured: true // optional: show in featured section
    },
    // ... more products
];
```

### Updating Brand Colors

Edit CSS variables in `public/style.css`:

```css
:root {
  --royal-blue: #1e3a8a;
  --silver: #94a3b8;
  /* ... customize more colors */
}
```

### Adding Instagram Feed

Replace placeholder images in `public/app.js`:

```javascript
const instagramPosts = [
    { id: 1, image: "https://your-instagram-image.jpg" },
    // ... more posts
];
```

### Setting Up Stripe

1. Get your Stripe API keys from [stripe.com](https://stripe.com)
2. Add to `.env`:
   ```
   STRIPE_SECRET_KEY=sk_test_...
   ```
3. Uncomment Stripe code in `server.js` (line 88)
4. Update frontend checkout handling in `public/app.js`

## Features Roadmap

### Current (v1.0)
- ✅ Product catalog with filtering and search
- ✅ Shopping cart functionality
- ✅ Custom order inquiry form
- ✅ Responsive design
- ✅ Instagram feed placeholder
- ✅ Stripe integration structure

### Coming Soon
- 🔄 Full Stripe payment integration
- 🔄 Product detail pages with image galleries
- 🔄 Email notifications for orders
- 🔄 Admin panel for product management
- 🔄 Customer accounts and order history
- 🔄 Real Instagram API integration
- 🔄 Product inventory management
- 🔄 Shipping calculator

## API Endpoints

### POST `/api/custom-order`
Submit a custom order inquiry

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "555-1234",
  "type": "mug",
  "details": "Description of custom piece",
  "timeline": "2 weeks"
}
```

### POST `/api/create-checkout-session`
Create Stripe checkout session (placeholder)

**Request:**
```json
{
  "cartItems": [
    { "id": 1, "name": "Mug", "price": 32, "quantity": 2 }
  ]
}
```

### GET `/api/health`
Health check endpoint

## Design System

### Typography
- **Headings:** Jost (modern, clean)
- **Body:** Inter (highly readable)

### Color Palette
- **Royal Blue:** `#1e3a8a` - Primary brand color
- **Silver:** `#94a3b8` - Secondary accents
- **White:** `#ffffff` - Clean backgrounds
- **Clay Accents:** `#c08552` - Warm pottery tones

### Spacing System
- xs: 0.5rem
- sm: 1rem
- md: 1.5rem
- lg: 2.5rem
- xl: 4rem
- 2xl: 6rem

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

This is a custom pottery shop website. For improvements or bug fixes, please contact the development team.

## License

MIT License - See LICENSE file for details

## Contact

- **Email:** hello@rearviewpottery.com
- **Phone:** (555) 123-4567
- **Hours:** Mon-Fri 9am-6pm

---

**Built with ❤️ for Rearview Pottery**

Handcrafted ceramic art for everyday beauty.
