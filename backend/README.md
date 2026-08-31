# Food Order App - Backend

A RESTful API backend for a food ordering application built with Express.js. This backend serves meal data and handles order submissions for a React frontend application.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [API Endpoints](#api-endpoints)
- [Data Format](#data-format)
- [Error Handling](#error-handling)

## Features

- Serve available meals data via REST API
- Process order submissions with validation
- CORS enabled for cross-origin requests
- Static file serving for meal images
- JSON-based data storage

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js v5.2.1
- **Module System:** ES Modules
- **Body Parser:** body-parser v2.3.0
- **Data Storage:** JSON files

## Project Structure

```
backend/
├── app.js                    # Main application entry point
├── package.json              # Project configuration
├── data/
│   ├── available-meals.json  # Menu items database
│   └── orders.json           # Orders storage
└── public/
    └── images/               # Meal images directory
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or bun package manager

### Installation

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# or with bun
bun install
```

### Running the Server

```bash
# Start development server
npm run dev
```

The server will start on port `3000`.

## API Endpoints

**Base URL:** `http://localhost:3000`

| Method | Endpoint    | Description                    |
|--------|-------------|--------------------------------|
| GET    | `/meals`    | Fetch all available meals      |
| POST   | `/orders`   | Submit a new order             |

---

### GET /meals

Returns all available meals from the menu.

**Request:**
```http
GET http://localhost:3000/meals
Content-Type: application/json
```

**Response (200 OK):**
```json
[
  {
    "id": "m1",
    "name": "Mac & Cheese",
    "price": "8.99",
    "description": "Creamy cheddar cheese mixed with perfectly cooked macaroni...",
    "image": "images/mac-and-cheese.jpg"
  },
  {
    "id": "m2",
    "name": "Margherita Pizza",
    "price": "12.99",
    "description": "A classic pizza with fresh mozzarella, tomatoes, and basil...",
    "image": "images/margherita-pizza.jpg"
  }
]
```

---

### POST /orders

Creates a new order. Requires customer information and at least one item.

**Request:**
```http
POST http://localhost:3000/orders
Content-Type: application/json
```

**Request Body:**
```json
{
  "order": {
    "items": [
      { "id": "m1", "name": "Mac & Cheese", "price": "8.99", "quantity": 2 }
    ],
    "customer": {
      "email": "user@example.com",
      "name": "John Doe",
      "street": "123 Main St",
      "postal-code": "12345",
      "city": "New York"
    }
  }
}
```

**Success Response (201 Created):**
```json
{
  "message": "Order created!"
}
```

**Error Response (400 Bad Request):**

Missing order data:
```json
{
  "message": "Missing data."
}
```

Missing customer fields:
```json
{
  "message": "Missing data: Email, name, street, postal code or city is missing."
}
```

**Validation Rules:**
- `order` object is required
- `order.items` must be a non-empty array
- `customer.email` is required and must contain `@`
- `customer.name` is required and cannot be empty
- `customer.street` is required and cannot be empty
- `customer.postal-code` is required and cannot be empty
- `customer.city` is required and cannot be empty

## Data Format

### Meal Object
| Field       | Type   | Description              |
|-------------|--------|--------------------------|
| id          | string | Unique identifier        |
| name        | string | Meal name                |
| price       | string | Price in USD             |
| description | string | Meal description         |
| image       | string | Path to meal image       |

### Order Object
| Field    | Type   | Description              |
|----------|--------|--------------------------|
| id       | string | Auto-generated ID        |
| items    | array  | Ordered items            |
| customer | object | Customer information     |

### Customer Object
| Field        | Type   | Description              |
|--------------|--------|--------------------------|
| email        | string | Customer email           |
| name         | string | Customer name            |
| street       | string | Street address           |
| postal-code  | string | Postal code              |
| city         | string | City name                |

## Error Handling

- **400 Bad Request:** Missing or invalid order/customer data
- **404 Not Found:** Endpoint does not exist
- **200 OK:** OPTIONS preflight requests

## CORS Configuration

The API allows cross-origin requests from any origin with the following methods:
- GET
- POST

## License

ISC
