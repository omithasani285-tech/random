import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Header from './components/Header';
import Footer from './components/Footer';
import { useAuthStore } from './context/store';
import { authAPI } from './api/api';

// Pages
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Orders from './pages/Orders';
import AdminDashboard from './pages/AdminDashboard';
import Wishlist from './pages/Wishlist';

// Styles
import './styles/global.css';
import './styles/header.css';
import './styles/footer.css';
import './styles/auth.css';
import './styles/home.css';
import './styles/products.css';
import './styles/productDetails.css';
import './styles/pages.css';
import './styles/admin.css';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const { token, setAuth } = useAuthStore();

  useEffect(() => {
    // Load user profile if token exists
    if (token && localStorage.getItem('token')) {
      const loadUserProfile = async () => {
        try {
          const response = await authAPI.getProfile();
          setAuth(response.data.user, token);
        } catch (error) {
          console.error('Failed to load profile');
          localStorage.removeItem('token');
        }
      };
      loadUserProfile();
    }
  }, [token, setAuth]);

  return (
    <Router>
      <div className="app">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="*" element={<div className="container" style={{ padding: '60px 0' }}><h2>Page Not Found</h2></div>} />
          </Routes>
        </main>
        <Footer />
        <ToastContainer
          position="bottom-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
      </div>
    </Router>
  );
}

export default App;
