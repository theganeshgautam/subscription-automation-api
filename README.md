# Subscription Automation API

A production-ready Subscription Management API built with Node.js, Express, MongoDB, and JWT. This backend service allows users to manage recurring subscriptions, handle authentication & authorization, send automated email reminders, and enforce security best practices such as rate limiting.

---

## Features

- User authentication & authorization (JWT-based)
- Role-based user management (admin & users)
- Subscription CRUD operations
- Automated email reminders for upcoming renewals
- Secure password hashing with bcrypt
- Rate limiting & request protection
- RESTful API design
- Modular & scalable architecture

---

## Tech Stack

- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- Authentication: JSON Web Tokens (JWT)
- Email Service: Nodemailer
- Security: bcrypt, rate limiting
- Utilities: Day.js, dotenv
- Dev Tools: Nodemon

---

## Project Structure

subscription-automation-api/
├── app.js
├── config/
├── controllers/
├── database/
├── middlewares/
├── models/
├── routes/
├── utils/
├── eslint.config.js
├── package.json
└── README.md

---

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB (local or cloud)
- npm or yarn

### Installation

git clone https://github.com/theganeshgautam/subscription-automation-api.git  
cd subscription-automation-api  
npm install  

### Environment Variables

Create a .env file in the root directory:

PORT=3000  
MONGO_URI=your_mongodb_connection_string  
JWT_SECRET=your_jwt_secret  
EMAIL_USER=your_email@example.com  
EMAIL_PASS=your_email_password  

### Run the Server

npm run dev  

Server will start on:

http://localhost:3000

---

## API Documentation (Postman)

All endpoints are documented and tested using Postman.

### Base URL

http://localhost:3000/api/v1

### Auth Endpoints

| Method | Endpoint      | Description         |
|--------|--------------|---------------------|
| POST   | /auth/sign-up | Register a new user |
| POST   | /auth/sign-in | Login user          |

### User Endpoints

| Method | Endpoint   | Description           |
|--------|------------|-----------------------|
| GET    | /users     | Get all users (admin) |
| GET    | /users/:id | Get user by ID        |
| PUT    | /users/:id | Update user           |
| DELETE | /users/:id | Delete user           |

### Subscription Endpoints

| Method | Endpoint                         | Description               |
|--------|----------------------------------|---------------------------|
| POST   | /subscriptions                   | Create subscription       |
| GET    | /subscriptions                   | Get all subscriptions     |
| GET    | /subscriptions/:id               | Get subscription by ID    |
| GET    | /subscriptions/user/:userId      | Get subscriptions by user |
| PUT    | /subscriptions/:id               | Update subscription       |
| DELETE | /subscriptions                   | Delete subscription       |
| PUT    | /subscriptions/:id/cancel        | Cancel subscription       |
| GET    | /subscriptions/upcoming-renewals | Upcoming renewals         |

---

## Testing the API

You can test the API using:

- Postman (recommended)

Steps:

1. Register or login a user
2. Copy the JWT token
3. Add it to Postman Authorization tab (Bearer Token)
4. Test protected routes

---

## Automated Email Reminders

The system automatically sends email reminders for upcoming subscription renewals using Nodemailer.

Email notifications are triggered based on subscription renewal dates.

---

## Screenshots

You can find API test screenshots and email reminder previews in the /screenshots directory.

screenshots/
├── postman-auth.png
├── postman-rate-limiting.png
├── postman-subscriptions.png
├── email-reminder.png

---

## Security Considerations

- Passwords are hashed using bcrypt
- JWT-based stateless authentication
- Rate limiting to prevent abuse
- Environment variables for secrets

---

## Future Improvements

- Refresh tokens
- Subscription analytics
- Webhook support
- Dockerization
- Swagger / OpenAPI documentation

---

## Author

GitHub: https://github.com/theganeshgautam 

