# ShopHub - Professional E-Commerce Platform

A complete, production-ready e-commerce platform built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Features

### 🛍️ Shopping Features
- **Product Catalog**: Browse thousands of products with advanced filtering and search
- **Product Details**: Detailed product pages with images, reviews, and specifications
- **Shopping Cart**: Add/remove items, update quantities, persistent cart storage
- **Wishlist**: Save favorite items for later
- **Product Reviews**: Leave and read customer reviews with ratings

### 👤 User Features
- **User Authentication**: Secure login and registration
- **User Profiles**: Manage personal information and addresses
- **Order History**: Track all past orders and status
- **Email Notifications**: Order confirmations and status updates

### 💳 Payment & Checkout
- **Secure Checkout**: Multi-step checkout process
- **Multiple Payment Methods**: Card, Bank Transfer, PayPal support
- **Order Management**: View order details and track shipments

### 🏢 Admin Features
- **Admin Dashboard**: Overview of sales, orders, and users
- **Product Management**: Add, edit, delete products
- **Order Management**: Update order status and manage shipments
- **User Management**: View and manage customer accounts
- **Analytics**: Sales reports and performance metrics

### 📱 Responsive Design
- Mobile-friendly layout
- Tablet optimization
- Desktop experience

## Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Payment**: Stripe API
- **Security**: Helmet, CORS, bcryptjs

### Frontend
- **Library**: React 18
- **Routing**: React Router v6
- **State Management**: Zustand
- **API Client**: Axios
- **Styling**: CSS3 & Tailwind CSS
- **UI Icons**: Lucide React
- **Notifications**: React Toastify

## Project Structure

```
ecommerce-platform/
├── backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── controllers/     # Business logic
│   │   ├── middleware/      # Auth, error handling
│   │   ├── models/          # MongoDB schemas
│   │   ├── routes/          # API endpoints
│   │   ├── utils/           # Helper functions
│   │   └── server.js        # Entry point
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── api/             # API endpoints
    │   ├── components/      # Reusable components
    │   ├── context/         # State management
    │   ├── hooks/           # Custom hooks
    │   ├── pages/           # Page components
    │   ├── styles/          # CSS files
    │   ├── App.js           # Main component
    │   └── index.js         # Entry point
    ├── package.json
    └── public/
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or Atlas)
- Git

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd ecommerce-platform/backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables**
   Edit `.env` and add:
   ```env
   MONGODB_ATLAS_URI=your_mongodb_connection_string
   PORT=5000
   JWT_SECRET=your_secret_key
   JWT_EXPIRE=7d
   STRIPE_SECRET_KEY=your_stripe_key
   FRONTEND_URL=http://localhost:3000
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd ecommerce-platform/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env.local` file**
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   REACT_APP_STRIPE_PUBLIC_KEY=your_stripe_public_key
   ```

4. **Start development server**
   ```bash
   npm start
   ```
   App runs on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get product details
- `GET /api/products/featured` - Get featured products
- `GET /api/products/search` - Search products
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add to cart
- `PUT /api/cart/:productId` - Update cart item
- `DELETE /api/cart/:productId` - Remove from cart

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order details
- `PUT /api/orders/:id/cancel` - Cancel order

### Reviews
- `POST /api/reviews` - Create review
- `GET /api/reviews/product/:productId` - Get product reviews
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review

### Admin
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/orders/recent` - Recent orders

## Authentication

The platform uses JWT for authentication. Tokens are stored in localStorage and included in request headers:

```
Authorization: Bearer <token>
```

## Database Models

### User
- Name, Email, Phone
- Password (hashed)
- Address
- Role (user/admin/seller)
- Wishlist
- Order history

### Product
- Name, Description
- Price, Discount price
- Category
- Stock
- Images
- Rating & Reviews
- Featured flag

### Order
- Order items (product, quantity, price)
- Shipping info
- Payment info
- Order status
- Total (items, tax, shipping)
- Dates

### Review
- Product ID
- User ID
- Rating (1-5)
- Title & Comment
- Helpful count
- Verified purchase

### Cart
- User ID
- Items (product, quantity)
- Total items & price

## Deployment

### Backend Deployment (Heroku)

1. **Install Heroku CLI**

2. **Create Procfile**
   ```
   web: node src/server.js
   ```

3. **Deploy**
   ```bash
   heroku login
   heroku create your-app-name
   heroku config:set MONGODB_ATLAS_URI=your_connection_string
   git push heroku main
   ```

### Frontend Deployment (Vercel)

1. **Build the app**
   ```bash
   npm run build
   ```

2. **Deploy to Vercel**
   ```bash
   npm install -g vercel
   vercel
   ```

### Using Docker

1. **Build images**
   ```bash
   docker-compose build
   ```

2. **Run containers**
   ```bash
   docker-compose up
   ```

## Configuration

### MongoDB
- Local: `mongodb://localhost:27017/ecommerce`
- Atlas: Sign up at mongodb.com/cloud/atlas

### Stripe
- Get keys: https://dashboard.stripe.com/apikeys
- Test cards: https://stripe.com/docs/testing

### JWT
- Generate secret: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

## Security Features

- ✅ Password hashing with bcryptjs
- ✅ JWT token authentication
- ✅ Role-based access control
- ✅ Input validation & sanitization
- ✅ CORS enabled
- ✅ Helmet for HTTP headers
- ✅ Rate limiting available
- ✅ Secure payment processing

## Performance Optimizations

- Database indexing for fast queries
- Caching strategies
- Lazy loading of images
- Code splitting
- Production builds optimized
- API response pagination

## Testing

### Backend
```bash
npm test
```

### Frontend
```bash
npm test
```

## Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Submit pull request

## Troubleshooting

### MongoDB Connection Issues
- Check connection string in .env
- Ensure MongoDB is running
- Verify network access in Atlas

### CORS Errors
- Check FRONTEND_URL in backend .env
- Verify API proxy in frontend package.json

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

## License

MIT License - feel free to use for commercial projects

## Support

For issues and questions, please create an issue on GitHub.

## Roadmap

- [ ] Mobile app (React Native)
- [ ] Seller dashboard
- [ ] Inventory management
- [ ] Product recommendation engine
- [ ] Live chat support
- [ ] Subscription boxes
- [ ] Loyalty rewards program

## Changelog

### v1.0.0 (Initial Release)
- Complete e-commerce platform
- User authentication & profiles
- Product catalog with reviews
- Shopping cart & checkout
- Order management
- Admin dashboard
