# Node.js Express + PostgreSQL CRUD App

This is a RESTful API built with Node.js, Express, and PostgreSQL. It provides CRUD operations for Users and Posts, and includes Authentication using JWT.

## Features

- **Authentication**: User registration and login with JWT and bcrypt.
- **Users**: CRUD operations for managing users.
- **Posts**: CRUD operations for managing blog posts (linked to users).
- **Database**: PostgreSQL with automatic table creation.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **Driver**: pg (node-postgres)
- **Auth**: jsonwebtoken (JWT), bcrypt
- **Dev Tools**: nodemon

## Prerequisites

- Node.js (v14+ recommended)
- PostgreSQL installed and running

## Setup Instructions

1.  **Clone the repository** (if applicable) or download the source code.

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Database Configuration**:
    - Ensure PostgreSQL is running.
    - Create a database for the project (e.g., `nodejs_crud`).
    - Create a `.env` file in the root directory with your database credentials and JWT secret.

    **Example `.env` file:**
    ```env
    DB_USER=postgres
    DB_HOST=localhost
    DB_NAME=nodejs_crud
    DB_PASSWORD=your_password
    DB_PORT=5432
    PORT=3000
    JWT_SECRET=your_super_secret_key
    ```
    *(Note: The actual `.env` file is git-ignored for security)*

4.  **Run the Application**:
    - Development mode (with auto-reload):
      ```bash
      npm run dev
      ```
    - Production mode:
      ```bash
      npm start
      ```

5.  **Database Initialization**:
    - The application will automatically create the `users` and `posts` tables if they do not exist when the server starts.

## API Endpoints

### Authentication

-   `POST /api/auth/register` - Register a new user
    -   Body: `{ "name": "John Doe", "email": "john@example.com", "password": "secretpassword" }`
-   `POST /api/auth/login` - Login and receive a JWT token
    -   Body: `{ "email": "john@example.com", "password": "secretpassword" }`

### Users

-   `GET /api/users` - Get all users
-   `GET /api/users/:id` - Get a user by ID
-   `POST /api/users` - Create a user (Admin)
-   `PUT /api/users/:id` - Update a user
-   `DELETE /api/users/:id` - Delete a user

### Posts

-   `GET /api/posts` - Get all posts (includes user details)
-   `GET /api/posts/:id` - Get a post by ID
-   `POST /api/posts` - Create a new post
    -   Body: `{ "title": "My Post", "content": "Hello World", "userId": 1 }`
-   `PUT /api/posts/:id` - Update a post
-   `DELETE /api/posts/:id` - Delete a post

## Authentication Middleware

Routes can be protected by adding the `authMiddleware`. To access protected routes, include the token in the `Authorization` header:

```
Authorization: Bearer <your_token>
```

## Project Structure

```
├── src
│   ├── config          # Database configuration
│   ├── controllers     # Request handlers
│   ├── middlewares     # Express middlewares (Auth, Logger, ErrorHandler)
│   ├── models          # Database queries and schema definitions
│   ├── routes          # API route definitions
│   ├── services        # Business logic
│   └── app.js          # Express app setup
├── server.js           # Entry point
├── package.json        # Dependencies and scripts
├── .env                # Environment variables
└── README.md           # Project documentation
```
