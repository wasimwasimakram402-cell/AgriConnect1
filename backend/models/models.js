import mongoose from "./mongodb.connection.js";

// Enums
export const productState = {
  IN_SHOP: "in_shop",
  IN_CART: "in_cart",
  IN_ORDER: "in_order",
};

export const typeOfUser = {
  USER: "user",
  ADMIN: "admin",
};

// User model
const User = mongoose.model("User", {
  first_name: { type: String, required: true },
  middle_name: String,
  last_name: { type: String, required: true },
  user_type: {
    type: String,
    enum: [typeOfUser.USER, typeOfUser.ADMIN],
    default: typeOfUser.USER,
  },
  email: { type: String, unique: true },
  password: String,
});

// Product model
const Product = mongoose.model("Product", {
  product_id: String,
  name: { type: String, required: true },
  description: String,
  type: { type: Number, required: true },
  price: { type: Number, required: true },
  qty: Number,
  productState: {
    type: String,
    enum: [productState.IN_SHOP, productState.IN_CART],
    default: productState.IN_SHOP,
  },
  image: String,
});

// Transaction model
const Transaction = mongoose.model("Transaction", {
  transaction_id: { type: String, unique: true },
  ordered_products: {
    product_id: String,
    order_qty: { type: Number, default: 0 },
    order_status: { type: Number, default: 0 },
    sum_total: { type: Number, default: 0 },
    product_name: String,
    image: String,
    price: Number,
  },
  email: { type: String, required: true },
  order_date: Date,
  time: String,
});

// Cart model
const cartItemSchema = new mongoose.Schema({
  product_id: String,
  product_info: {
    name: { type: String, required: true },
    description: String,
    type: { type: Number, required: true },
    price: { type: Number, required: true },
    cart_qty: Number,
    productState: {
      type: String,
      enum: [productState.IN_SHOP, productState.IN_CART],
      default: productState.IN_SHOP,
    },
    image: String,
  },
});

const Cart = mongoose.model("Cart", {
  email: { type: String, required: true },
  shopping_cart: [cartItemSchema],
});

export { User, Product, Transaction, Cart };
