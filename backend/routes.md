# Backend API Routes

Base URL: `/` (Deployed on Vercel)

## 1. Get Available Meals
- **Endpoint:** `GET /meals`
- **Description:** Retrieves all available food items from Upstash Redis (seeded automatically from `available-meals.json`).
- **Response:** `200 OK` with JSON array of meal objects.
- **Error Response:** `500 Internal Server Error` if Redis query fails.

---

## 2. Create Order
- **Endpoint:** `POST /orders`
- **Description:** Validates order items and customer information, assigns a unique ID, and stores the order in Upstash Redis.
- **Request Body JSON:**
  ```json
  {
    "order": {
      "items": [
        {
          "id": "m1",
          "name": "Mac & Cheese",
          "price": "8.99",
          "quantity": 1
        }
      ],
      "customer": {
        "email": "test@example.com",
        "name": "John Doe",
        "street": "123 Main St",
        "postal-code": "12345",
        "city": "New York"
      }
    }
  }
  ```
- **Validation Rules:**
  - `order`, `order.items` must not be null/empty.
  - Customer email must contain `@`.
  - Customer name, street, postal code, and city must be non-empty strings.
- **Response:** `201 Created` with `{ "message": "Order created!" }`.
- **Error Response:** 
  - `400 Bad Request` if validation fails (`{ "message": "Missing data..." }`).
  - `500 Internal Server Error` if Redis persistence fails.

---

## 3. Get Orders
- **Endpoint:** `GET /orders`
- **Description:** Retrieves all submitted orders stored in Upstash Redis.
- **Response:** `200 OK` with JSON array of order objects.
- **Error Response:** `500 Internal Server Error` if Redis query fails.

---

## 4. CORS & Fallback
- **CORS:** Enabled for all origins (`*`) with methods `GET, POST, OPTIONS`.
- **404 Not Found:** Returns `404 Not Found` JSON response for any undefined route.
