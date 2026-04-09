const Cart = require('../models/Cart');
const Product = require('../models/Product');
const ErrorHandler = require('../utils/errorHandler');

// Get Cart
exports.getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id }).populate('items.product');

    if (!cart) {
      return res.status(200).json({
        success: true,
        cart: { items: [], totalItems: 0, totalPrice: 0 }
      });
    }

    res.status(200).json({
      success: true,
      cart
    });
  } catch (error) {
    next(error);
  }
};

// Add to Cart
exports.addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return next(new ErrorHandler('Product not found', 404));
    }

    if (product.stock < quantity) {
      return next(new ErrorHandler('Insufficient stock', 400));
    }

    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = await Cart.create({
        user: req.user.id,
        items: [{ product: productId, quantity }]
      });
    } else {
      const itemIndex = cart.items.findIndex(
        item => item.product.toString() === productId
      );

      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += quantity;
      } else {
        cart.items.push({ product: productId, quantity });
      }
    }

    // Calculate totals
    await cart.populate('items.product');
    cart.totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    cart.totalPrice = cart.items.reduce(
      (sum, item) => sum + (item.product.discountPrice || item.product.price) * item.quantity,
      0
    );

    await cart.save();

    res.status(200).json({
      success: true,
      message: 'Added to cart',
      cart
    });
  } catch (error) {
    next(error);
  }
};

// Update Cart Item Quantity
exports.updateCartItem = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;

    if (quantity < 1) {
      return next(new ErrorHandler('Quantity must be at least 1', 400));
    }

    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return next(new ErrorHandler('Cart not found', 404));
    }

    const itemIndex = cart.items.findIndex(
      item => item.product.toString() === productId
    );

    if (itemIndex === -1) {
      return next(new ErrorHandler('Item not in cart', 404));
    }

    const product = await Product.findById(productId);
    if (product.stock < quantity) {
      return next(new ErrorHandler('Insufficient stock', 400));
    }

    cart.items[itemIndex].quantity = quantity;

    // Recalculate totals
    await cart.populate('items.product');
    cart.totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    cart.totalPrice = cart.items.reduce(
      (sum, item) => sum + (item.product.discountPrice || item.product.price) * item.quantity,
      0
    );

    await cart.save();

    res.status(200).json({
      success: true,
      message: 'Cart updated',
      cart
    });
  } catch (error) {
    next(error);
  }
};

// Remove from Cart
exports.removeFromCart = async (req, res, next) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return next(new ErrorHandler('Cart not found', 404));
    }

    cart.items = cart.items.filter(
      item => item.product.toString() !== productId
    );

    // Recalculate totals
    await cart.populate('items.product');
    cart.totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    cart.totalPrice = cart.items.reduce(
      (sum, item) => sum + (item.product.discountPrice || item.product.price) * item.quantity,
      0
    );

    if (cart.items.length === 0) {
      await Cart.deleteOne({ _id: cart._id });
    } else {
      await cart.save();
    }

    res.status(200).json({
      success: true,
      message: 'Removed from cart',
      cart
    });
  } catch (error) {
    next(error);
  }
};

// Clear Cart
exports.clearCart = async (req, res, next) => {
  try {
    await Cart.findOneAndDelete({ user: req.user.id });

    res.status(200).json({
      success: true,
      message: 'Cart cleared'
    });
  } catch (error) {
    next(error);
  }
};
