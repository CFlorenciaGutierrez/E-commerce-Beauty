# Beauty E-commerce

Beauty E-commerce is a fullstack web application built for a cosmetics marketplace. The project is organized as a monorepo with separate frontend and backend applications, enabling a clean separation between the user interface and API logic.

## Technologies

- Frontend: Next.js, React, Tailwind CSS, React Toastify
- Backend: Node.js, Express
- Database: PostgreSQL

## Features

- User registration and login with session handling
- Product listing with detail views
- Add products to cart and complete purchase flow
- Protected dashboard and user routes
- API integration between frontend and backend

## Project Structure

- `/front` - frontend application built with Next.js, includes UI components, pages, authentication context, and product services.
- `/back` - backend API using Node.js and Express, includes controllers, services, repositories, middleware, and PostgreSQL data source configuration.
- `/back/src` - backend source code organized by domain: controllers, dtos, entities, middlewares, repositories, routes, services, and utilities.
- `/front/src` - frontend source code with app routes, components, context, services, schemas, types, and UI views.

## Installation

### Backend

1. Open a terminal and navigate to the backend folder:

```bash
cd back
```

2. Install dependencies:

```bash
npm install
```

### Frontend

1. Open a terminal and navigate to the frontend folder:

```bash
cd front
```

2. Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env` file in the `/back` folder with values appropriate for your PostgreSQL setup.

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=beauty_ecommerce
PORT=3001
JWT_SECRET=your_jwt_secret
```

## Running the Project

### Start Backend

From `/back`:

```bash
npm run dev
```

### Start Frontend

From `/front`:

```bash
npm run dev
```

Open the frontend application in your browser at the address provided by Next.js. The frontend communicates with the backend API to manage authentication, product data, and orders.

## My Contribution

I developed the frontend experience for Beauty E-commerce, implementing the Next.js application and reusable UI components. I also handled API integration for user authentication, product listing, cart interaction, and the purchase workflow.

## Future Improvements

- Add payment gateway integration for real checkout processing
- Implement product search and filter capabilities
- Add order history and account profile management
- Improve form validation and error handling on both client and server
- Add automated tests for backend APIs and frontend components
