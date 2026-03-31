const mongoose = require('mongoose');

// Product Schema: Optimized for Search
const productSchema = new mongoose.Schema({
  name: { type: String, required: true, index: 'text' }, // Full-text search index
  description: String,
  price: Number,
  category: { type: String, index: true }, // Secondary index for filtering
  stock_quantity: Number,
  attributes: Map // Flexible KV for varying product types
});

// Order Schema: Optimized for Transactional Writes
const orderSchema = new mongoose.Schema({
  customer_id: { type: mongoose.Schema.Types.ObjectId, index: true },
  order_date: { type: Date, default: Date.now },
  items: [{
    product_id: mongoose.Schema.Types.ObjectId,
    name: String,
    price: Number,
    quantity: Number
  }], // Embedded items to avoid multi-collection joins
  total_amount: Number,
  delivery_status: { 
    type: String, 
    enum: ['Pending', 'Shipped', 'Delivered'], 
    default: 'Pending',
    index: true 
  }
});

// Implementation of indexes for performance
// productSchema.index({ name: 'text', description: 'text' });