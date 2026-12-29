# ART-Scratch — JWT Authentication with PostgreSQL

A Node.js & Express backend implementing user registration, login, and JWT (Access & Refresh Token) authentication backed by PostgreSQL (`pg`).

## Tech Stack
- **Runtime:** Node.js (ES Modules)
- **Framework:** Express 5
- **Database:** PostgreSQL (`pg` connection pool)
- **Authentication:** JSON Web Tokens (`jsonwebtoken`) with HTTP-only cookies (`cookie-parser`)
- **Password Hashing:** `bcrypt`

## Project Structure
```text
src/
├── app.js                      # Express app setup & middleware
├── config/
│   └── database.js             # PostgreSQL Pool configuration & connection check
├── controller/
│   └── auth.controller.js      # Request/response handlers for auth routes
├── middleware/
│   └── auth.moddleware.js      # JWT access token verification middleware
├── model/
│   └── user.model.js           # PostgreSQL queries for users table
├── route/
│   ├── home.route.js           # Protected home routes
│   └── route.js                # Auth routes
├── service/
│   └── auth.service.js         # Business logic for register, login & refresh token
└── utils/
    └── token.js                # Access & Refresh JWT generators
```

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the root directory:
```env
PORT=4000
JWT_SECRET_ACCESS=your_access_secret
JWT_SECRET_REFRESH=your_refresh_secret

DB_HOST=localhost
DB_PORT=5432
DB_NAME=ART-Scratch
DB_USER=postgres
DB_PASSWORD=your_postgres_password
```

### 3. Create PostgreSQL Table
Run the following SQL in your `ART-Scratch` database (via pgAdmin or `psql`):
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    mobile VARCHAR(20),
    refresh_token TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4. Start the Server
```bash
npm start
```

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user and issue JWT tokens |
| `POST` | `/api/auth/login` | Authenticate user and issue JWT tokens |

## Screenshots

### 1. User Registration (`POST /api/auth/register`)
![Register User](screenshots/register.jpg)

### 2. User Login (`POST /api/auth/login`)
![Login User](screenshots/login.jpg)

### 3. PostgreSQL Database (`pgAdmin 4`)
![PostgreSQL Users Table](screenshots/pgadmin.png)
