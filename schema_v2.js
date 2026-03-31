// NEW: Analytics-Optimized Collection (Pre-aggregated)
const salesAnalyticsSchema = new mongoose.Schema({
  product_id: { type: mongoose.Schema.Types.ObjectId, index: true },
  period: { type: String, index: true }, // e.g., "2026-03"
  total_units_sold: Number,
  total_revenue: Number,
  last_updated: Date
});

// Refactored Product Schema for High Availability (Sharding)
const productSchemaV2 = new mongoose.Schema({
  // Shard Key: Category (to group related products on the same shard)
  category: { type: String, required: true },
  region_id: { type: String, required: true }, // Geo-distribution
  name: String,
  // ... rest of fields
});

// Indexing for Shard Key
productSchemaV2.index({ category: 1, region_id: 1 });