# Quick Start Guide for ShopHub E-Commerce Platform

## Prerequisites
- Node.js v14+ and npm
- MongoDB (Atlas or local)
- Git

## Installation Steps

### 1. Clone and Navigate
```bash
cd ecommerce-platform
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run dev
```

Server will run on: `http://localhost:5000`

### 3. Frontend Setup (in new terminal)
```bash
cd frontend
npm install
npm start
```

App will run on: `http://localhost:3000`

## Configuration

### Required Environment Variables (.env)

**Backend:**
- `MONGODB_ATLAS_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `STRIPE_SECRET_KEY` - Stripe API key
- `FRONTEND_URL` - Frontend URL (http://localhost:3000)

**Frontend:**
- `REACT_APP_API_URL` - Backend API URL (http://localhost:5000/api)

## Default Admin Credentials
- Email: admin@ecommerce.com
- Password: ChangeMe@123 (Set in .env)

## Available Commands

### Backend
```bash
npm run dev      # Start development server
npm start        # Start production server
npm test         # Run tests
```

### Frontend
```bash
npm start        # Start development server
npm run build    # Build for production
npm test         # Run tests
```

## Troubleshooting

**Port 5000 in use:**
```bash
lsof -ti:5000 | xargs kill -9
```

**Port 3000 in use:**
```bash
lsof -ti:3000 | xargs kill -9
```

**MongoDB connection error:**
- Verify connection string in .env
- Check MongoDB is running
- Verify network access in MongoDB Atlas

## Docker Deployment

```bash
docker-compose up -d
```

## API Testing

Use Postman or similar tool with these endpoints:
- Register: `POST /api/auth/register`
- Login: `POST /api/auth/login`
- Get Products: `GET /api/products`

## Support

Refer to main README.md for detailed documentation.
