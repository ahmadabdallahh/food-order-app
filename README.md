> 🔗 **Portfolio:** [ahmad-abdallah.vercel.app](https://ahmad-abdallah.vercel.app)

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0d1117,50:00d4ff,100:7c3aed&height=220&section=header&text=Food%20Order%20App&fontSize=80&fontColor=ffffff&fontAlignY=35&desc=Full-Stack%20Meal%20Ordering%20System%20%7C%20React%20%2B%20Express&descSize=18&descAlignY=55&animation=fadeIn" width="100%"/>

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62B)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)

</div>

<br/>

## About

A full-stack food ordering application built with React 19, TypeScript, and Tailwind CSS on the frontend, powered by an Express.js backend. Users can browse a menu of 20 meals, manage a shopping cart with quantity controls, and submit orders through a checkout form.

<br/>

## Architecture

### Component Hierarchy

```mermaid
graph TD
    App["App.tsx"]
    Provider["MealsProvider<br/>(Context + State)"]
    Cards["Cards.tsx<br/>Main Page"]
    Cart["Cart.tsx<br/>Cart Modal"]
    Checkout["CheckOut.tsx<br/>Checkout Modal"]
    UI_Button["Button.tsx"]
    UI_Modal["Modal.tsx"]
    UI_ModalHeader["ModalHeader.tsx"]
    UI_Input["Input.tsx"]
    UI_FormField["FormField.tsx"]

    App --> Provider
    Provider --> Cards
    Cards -->|isShowCart| Cart
    Cards -->|isShowCheckout| Checkout
    Cart --> UI_Button
    Cart --> UI_Modal
    Cart --> UI_ModalHeader
    Checkout --> UI_Button
    Checkout --> UI_Modal
    Checkout --> UI_ModalHeader
    Checkout --> UI_Input
    Checkout --> UI_FormField
    Checkout --> Hook["useSubmitOrder()"]

    style App fill:#1c1917,stroke:#eab308,color:#fafaf9
    style Provider fill:#1c1917,stroke:#00d4ff,color:#fafaf9
    style Cards fill:#1c1917,stroke:#eab308,color:#fafaf9
    style Cart fill:#1c1917,stroke:#eab308,color:#fafaf9
    style Checkout fill:#1c1917,stroke:#eab308,color:#fafaf9
    style Hook fill:#1c1917,stroke:#7c3aed,color:#fafaf9
```

### State Management Architecture

```mermaid
graph LR
    subgraph "MealsContext"
        S1["data: MealTypes[]"]
        S2["isLoading: boolean"]
        S3["cart: CartItemType[]"]
        M1["addToCart(meal)"]
        M2["handleIncreaseQuantity(id)"]
        M3["handleDecreaseQuantity(id)"]
    end

    subgraph "Local State (Cards.tsx)"
        L1["isShowCart: boolean"]
        L2["isShowCheckout: boolean"]
    end

    subgraph "Custom Hook"
        H1["useSubmitOrder()"]
        H2["sendOrder(items, customer)"]
        H3["isLoading, error, isSuccess"]
    end

    S1 -.->|consumed by| Cards
    S2 -.->|consumed by| Cards
    S3 -.->|consumed by| Cart, Checkout
    M1 -.->|called by| Cards
    M2 -.->|called by| Cart
    M3 -.->|called by| Cart

    style S1 fill:#1c1917,stroke:#00d4ff,color:#fafaf9
    style S2 fill:#1c1917,stroke:#00d4ff,color:#fafaf9
    style S3 fill:#1c1917,stroke:#00d4ff,color:#fafaf9
    style M1 fill:#1c1917,stroke:#7c3aed,color:#fafaf9
    style M2 fill:#1c1917,stroke:#7c3aed,color:#fafaf9
    style M3 fill:#1c1917,stroke:#7c3aed,color:#fafaf9
    style L1 fill:#1c1917,stroke:#eab308,color:#fafaf9
    style L2 fill:#1c1917,stroke:#eab308,color:#fafaf9
    style H1 fill:#1c1917,stroke:#7c3aed,color:#fafaf9
    style H2 fill:#1c1917,stroke:#7c3aed,color:#fafaf9
    style H3 fill:#1c1917,stroke:#7c3aed,color:#fafaf9
```

### Backend API

```mermaid
graph TD
    subgraph "Express.js Server (Port 3000)"
        CORS["CORS Middleware"]
        BP["body-parser"]
        Static["Static Files (images)"]
    end

    subgraph "API Routes"
        GET_MEALS["GET /meals"]
        POST_ORDERS["POST /orders"]
        GET_ORDERS["GET /orders"]
    end

    subgraph "Data Layer"
        MEALS["available-meals.json<br/>20 meals"]
        ORDERS["orders.json<br/>Persisted orders"]
    end

    CORS --> GET_MEALS
    CORS --> POST_ORDERS
    CORS --> GET_ORDERS
    BP --> POST_ORDERS
    Static -->|images/| Frontend

    GET_MEALS -->|read| MEALS
    POST_ORDERS -->|validate + append| ORDERS
    GET_ORDERS -->|read| ORDERS

    style GET_MEALS fill:#1c1917,stroke:#00d4ff,color:#fafaf9
    style POST_ORDERS fill:#1c1917,stroke:#eab308,color:#fafaf9
    style GET_ORDERS fill:#1c1917,stroke:#00d4ff,color:#fafaf9
    style MEALS fill:#1c1917,stroke:#7c3aed,color:#fafaf9
    style ORDERS fill:#1c1917,stroke:#7c3aed,color:#fafaf9
```

<br/>

## Features

| Feature           | Description                                                              |
| ----------------- | ------------------------------------------------------------------------ |
| Meal Browsing     | Responsive grid of 20 meals with images, names, prices, and descriptions |
| Loading State     | Animated loading indicator while fetching meals from the API             |
| Add to Cart       | One-click add with automatic quantity increment for duplicates           |
| Live Cart Badge   | Real-time item count displayed on the shopping cart icon                 |
| Cart Management   | Modal with quantity steppers (+/-), unit prices, and calculated total    |
| Auto-Remove       | Items automatically removed from cart when quantity reaches zero         |
| Checkout Form     | Customer info form: Name, Email, Street, Postal Code, City               |
| Order Submission  | POST request to backend with full validation and error handling          |
| Status Feedback   | Loading spinner, error messages, and success confirmation                |
| Responsive Design | 1-column mobile, 2-column tablet, 3-column desktop grid                  |
| Dark Theme        | Warm dark palette with amber accents and smooth transitions              |

<br/>

## Project Structure

```
.
├── src/
│   ├── main.tsx                     # Entry point
│   ├── App.tsx                      # Root component, wraps MealsProvider
│   ├── index.css                    # Tailwind CSS import
│   ├── context/
│   │   └── MealsConext.tsx          # Global state (Context + useState)
│   ├── hooks/
│   │   └── useSubmitOrder.tsx       # Custom hook for order submission
│   ├── utils/
│   │   └── types.ts                 # TypeScript type definitions
│   ├── components/
│   │   ├── Cards.tsx                # Main page: meal grid + cart/checkout
│   │   ├── Cart.tsx                 # Cart modal
│   │   ├── CheckOut.tsx             # Checkout form modal
│   │   └── ui/
│   │       ├── Button.tsx           # Reusable button (4 variants)
│   │       ├── Modal.tsx            # Generic modal overlay
│   │       ├── ModalHeader.tsx      # Modal title + close button
│   │       ├── Input.tsx            # Styled text input
│   │       └── FormField.tsx        # Label + input combo
│   └── assets/
│       └── logo.jpg
├── backend/
│   ├── app.js                       # Express.js server
│   ├── data/
│   │   ├── available-meals.json     # Menu (20 meals)
│   │   └── orders.json              # Persisted orders
│   └── public/
│       └── images/                  # Meal images (20 JPGs)
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── package.json
├── vite.config.ts
└── tsconfig.json
```

<br/>

## Tech Stack

### Frontend

| Tool                | Purpose                                |
| ------------------- | -------------------------------------- |
| **React 19**        | UI library with hooks and context      |
| **TypeScript**      | Type safety across all components      |
| **Tailwind CSS v4** | Utility-first styling with Vite plugin |
| **Vite 8**          | Dev server and production bundler      |
| **lucide-react**    | ShoppingCart icon component            |

### Backend

| Tool            | Purpose                     |
| --------------- | --------------------------- |
| **Express 5**   | HTTP server and routing     |
| **body-parser** | JSON request body parsing   |
| **JSON files**  | File-based data persistence |

<br/>

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Bun](https://bun.sh/) (optional, recommended)

### Installation

```bash
# Clone the repository
git clone https://github.com/ahmadabdallahh/food-order-app.git
cd food-order-app

# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### Running the App

```bash
# Terminal 1 - Start the backend server
cd backend
node app.js
# Server runs at http://localhost:3000

# Terminal 2 - Start the frontend dev server
npm run dev
# App runs at http://localhost:5173
```

### Available Scripts

| Script            | Description                                           |
| ----------------- | ----------------------------------------------------- |
| `npm run dev`     | Start Vite dev server with hot reload                 |
| `npm run build`   | Type-check with TypeScript, then build for production |
| `npm run preview` | Preview the production build locally                  |
| `npm run lint`    | Run ESLint on the codebase                            |

<br/>

## API Endpoints

| Method | Route     | Description                                     |
| ------ | --------- | ----------------------------------------------- |
| `GET`  | `/meals`  | Returns all available meals                     |
| `POST` | `/orders` | Submit a new order (validates customer + items) |
| `GET`  | `/orders` | Returns all stored orders                       |

### POST /orders — Request Body

```json
{
  "items": [
    { "id": "m1", "name": "Caesar Salad", "price": 8.99, "quantity": 2 }
  ],
  "customer": {
    "email": "user@example.com",
    "name": "John Doe",
    "street": "123 Main St",
    "postal-code": "12345",
    "city": "New York"
  }
}
```

<br/>

## Design Patterns

- **React Context + Custom Hook** — Global state via `MealsProvider` with a safe `useMeals()` hook that throws if used outside the provider
- **Custom Hook for Async Ops** — `useSubmitOrder()` encapsulates fetch lifecycle (loading/error/success) away from UI logic
- **Lifting State Up** — Modal visibility managed in `Cards.tsx` with callback props for navigation between Cart and Checkout
- **Uncontrolled Forms** — Checkout uses the native `FormData` API instead of controlled inputs, reducing boilerplate
- **Component Variant System** — `Button` component uses a `Record<ButtonVariant, string>` map for composable variant classes
- **Backdrop Dismiss** — Modal overlay closes on backdrop click via `stopPropagation` on the content card

<br/>

## Author

**Ahmad Abdalalh** — [GitHub](https://github.com/ahmadabdallahh) · [LinkedIn](https://linkedin.com/in/ahmadabdallahh) · [Portfolio](https://ahmadabdallahh.vercel.app)
