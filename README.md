# CodeVector Take Home Task

## Features

- 200,000 Product Dataset
- Category Filtering
- Cursor Pagination
- MongoDB Indexing
- Stats API
- Health Check API

## Why Cursor Pagination?

Offset pagination can produce duplicates or missing records when new products are inserted.

To avoid this, cursor pagination uses:

- createdAt
- _id

This guarantees stable pagination.

## Database Indexes

createdAt + _id

category + createdAt + _id

## APIs

GET /api/products

GET /api/products/stats

GET /health

POST /api/products

PUT /api/products/:id

## Performance

Tested with 200,000 records.