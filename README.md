# Finance Dashboard Backend

## Overview

This project is a backend system for a finance dashboard application.
It supports user authentication, role-based access control, financial record management, and summary-level analytics.

The system is designed to serve clean and structured data to a frontend dashboard.

---

## Features

* User authentication using JWT
* Role-based access control (Admin, Accountant, User)
* CRUD operations for financial entries
* Summary analytics (income, expenses, balance)
* Clean modular architecture (MVC pattern)

---

## Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT (Authentication)
* bcrypt (Password hashing)

---

## Project Structure

```
src/
  models/        -> Database schemas
  controllers/   -> Request handling logic
  routes/        -> API endpoints
  middleware/    -> Auth 
  config/        -> database
  app.js         -> Entry point

---

##API ENDPOINTS 

### Auth

* POST `/api/auth/register` → Register new user
* POST `/api/auth/login` → Login and get JWT token

---

### Financial Entries

* POST `/api/entries` → Create entry
* GET `/api/entries` → Get entries
* DELETE `/api/entries/:id` → Delete entry (Admin only)

---

### Analytics

* GET `/api/analytics/summary` → Get total income, expenses, balance

---

## Role-Based Access

| Role       | Permissions                               |
| ---------- | ----------------------------------------- |
| Admin      | Full access (all entries, delete allowed) |
| Accountant | Create & view entries                     |
| User       | View own entries only                     |

---

## Key Design Decisions

### 1. JWT Authentication

Chosen for stateless authentication and scalability.

### 2. Role-Based Access Control

Implemented using middleware to keep authorization logic reusable and clean.

### 3. Data Ownership

Non-admin users can only access their own financial data to ensure data isolation.

---

## Limitations

* No pagination or filtering
* No advanced reporting (monthly trends, charts)
* No refresh tokens (JWT only)
* Basic error handling

---

## Future Improvements

* Add pagination and filtering
* Use MongoDB aggregation for analytics
* Implement refresh tokens for better auth security
* Add input validation layer
* Add logging and monitoring

---

## Conclusion

This backend demonstrates a structured approach to building a role-based financial system with clean APIs and modular architecture. It is designed for clarity and maintainability while leaving room for scalability improvements.
