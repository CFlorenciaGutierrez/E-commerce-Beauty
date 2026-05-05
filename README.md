# Beauty E-commerce

Fullstack web application for a cosmetics marketplace, structured as a monorepo with separate frontend and backend applications. The project focuses on building a functional user experience and integrating it with a backend API.

## Technologies

- **Frontend:** Next.js, React, Tailwind CSS, React Toastify  
- **Backend:** Node.js, Express  
- **Database:** PostgreSQL  

## Features

- User registration and authentication  
- Session handling  
- Product listing and detail views  
- Cart interaction and purchase flow  
- Protected routes  
- Frontend-backend API integration  

## Project Structure

- `/front` → Frontend built with Next.js (UI, pages, services, state management)  
- `/back` → Backend API with Express (controllers, services, repositories, database config)  

## Installation

### Backend
```bash
cd back
npm install

### Frontend
cd front
npm install

Environment Variables
Create a .env file in /back
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=beauty_ecommerce
PORT=3001
JWT_SECRET=your_jwt_secret

Running the Project
Backend
cd back
npm run dev

Frontend
cd front
npm run dev

My Contribution

I developed the frontend from scratch, focusing on building reusable components and implementing the user interface with Tailwind CSS.
I also integrated the frontend with the backend API, handling authentication, product rendering, cart interaction, and the purchase flow.


