# NoSQL E-commerce Database Design: Scalability & Analytics Refactor

## 1. Initial Design (Part 1)
The initial design focuses on **Transaction Integrity** and **Search Performance**.
- **Model:** Document Store (MongoDB).
- **Strategy:** We embedded 'Order Items' within the 'Order' document. In a system handling thousands of transactions per second, this eliminates the need for expensive `$lookup` (JOIN) operations, allowing for single-document atomic writes.
- **Indexing:** A compound text index was applied to products to facilitate "Browse and Search" requirements.

## 2. Refactored Design (Part 2)
To meet the new **Analytics** and **High Availability** requirements, the following strategies were implemented:

### Sharding & Replication
- **Shard Key:** We introduced `category` as a shard key to distribute product data across nodes.
- **Replication:** Configured a 3-node Replica Set (Primary-Secondary-Secondary) to ensure **High Availability (99.99%)**. If a primary node fails, an election occurs automatically, maintaining partition tolerance.

### Denormalization for Analytics
- **Pre-Aggregation:** We introduced a `salesAnalytics` collection. Instead of calculating trends by scanning millions of raw orders, we use a "Write-Through" cache approach where each order update increments the pre-aggregated values in the analytics collection.

---

## 3. Reflection Report

### Challenges Faced
The primary challenge was balancing **Data Freshness** with **Query Speed**. In Part 1, the schema was optimized for the user experience (buying products). In Part 2, the challenge shifted to background data processing. Implementing sharding required a careful selection of a shard key; choosing a key with low cardinality (like 'Status') would have created "Hot Shards," negating the benefits of horizontal scaling.

### Design Decisions
The new requirement for large-scale analytics forced a move toward **Denormalization**. While this introduces data redundancy, it is a necessary trade-off in NoSQL to avoid the high latency of aggregate functions on massive datasets. High availability requirements led to an **AP-focused design**, ensuring the storefront remains online even during network partitions between data centers.

### System Improvements
- **Scalability:** Sharding allows the database to grow horizontally by adding hardware rather than upgrading a single server.
- **Availability:** Replication ensures zero data loss and minimal downtime during hardware failure.
- **Performance:** Analytics queries that previously took minutes now resolve in milliseconds thanks to the pre-aggregated `salesAnalytics` collection.