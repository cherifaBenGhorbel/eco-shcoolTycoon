# API Testing Guide

## Base URL
```
http://localhost:3000/api
```

## 📋 Endpoints Testables

### 1. Health Check
```bash
curl http://localhost:3000/api
```

**Response:**
```json
{
  "message": "Eco School Tycoon API",
  "version": "0.0.0",
  "status": "online",
  "timestamp": "2025-12-05T10:00:00.000Z"
}
```

---

### 2. Register (POST /auth/register)

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "newuser@example.com",
    "firstname": "Jean",
    "lastname": "Dupont",
    "password": "password123"
  }'
```

**Response (201):**
```json
{
  "message": "User registered successfully",
  "user": {
    "id": "clq1a2b3c4d5e6f7g8h9i0j1k",
    "email": "newuser@example.com",
    "firstname": "Jean",
    "lastname": "Dupont"
  }
}
```

---

### 3. Login (POST /auth/login)

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "teacher@example.com",
    "password": "password123"
  }'
```

**Response (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "clq1a2b3c4d5e6f7g8h9i0j1k",
    "email": "teacher@example.com",
    "firstname": "Marie",
    "lastname": "Dupont",
    "role": "TEACHER",
    "isProprietary": true
  }
}
```

**Save the token for authenticated requests!**

---

### 4. Get Current User (GET /user/current)

```bash
curl http://localhost:3000/api/user/current \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response (200):**
```json
{
  "id": "clq1a2b3c4d5e6f7g8h9i0j1k",
  "email": "teacher@example.com",
  "firstname": "Marie",
  "lastname": "Dupont",
  "role": "TEACHER",
  "isProprietary": true,
  "createdAt": "2025-12-05T10:00:00.000Z"
}
```

---

### 5. Get Current User Role (GET /user/current/getrole)

```bash
curl http://localhost:3000/api/user/current/getrole \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response (200):**
```json
{
  "role": "TEACHER",
  "isProprietary": true
}
```

---

### 6. Set User Role (PATCH /user/current/setrole)

```bash
curl -X PATCH http://localhost:3000/api/user/current/setrole \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "role": "STUDENT",
    "isProprietary": false
  }'
```

**Valid Roles:** `INITIAL`, `TEACHER`, `STUDENT`, `ADMIN`

**Response (200):**
```json
{
  "message": "Role updated successfully",
  "user": {
    "id": "clq1a2b3c4d5e6f7g8h9i0j1k",
    "email": "teacher@example.com",
    "role": "STUDENT",
    "isProprietary": false
  }
}
```

---

## 🧪 Full Workflow Example

```bash
# 1. Login
TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "teacher@example.com",
    "password": "password123"
  }' | jq -r '.token')

echo "Token: $TOKEN"

# 2. Get current user
curl http://localhost:3000/api/user/current \
  -H "Authorization: Bearer $TOKEN"

# 3. Get role
curl http://localhost:3000/api/user/current/getrole \
  -H "Authorization: Bearer $TOKEN"

# 4. Update role
curl -X PATCH http://localhost:3000/api/user/current/setrole \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "role": "ADMIN",
    "isProprietary": true
  }'
```

---

## 📮 Postman Collection

Import this into Postman as a collection:

```json
{
  "info": {
    "name": "Eco School Tycoon API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Health Check",
      "request": {
        "method": "GET",
        "url": "{{baseUrl}}/api"
      }
    },
    {
      "name": "Register",
      "request": {
        "method": "POST",
        "url": "{{baseUrl}}/api/auth/register",
        "body": {
          "mode": "raw",
          "raw": "{\"email\": \"test@example.com\", \"firstname\": \"Test\", \"lastname\": \"User\", \"password\": \"password123\"}"
        }
      }
    },
    {
      "name": "Login",
      "request": {
        "method": "POST",
        "url": "{{baseUrl}}/api/auth/login",
        "body": {
          "mode": "raw",
          "raw": "{\"email\": \"teacher@example.com\", \"password\": \"password123\"}"
        }
      }
    },
    {
      "name": "Get Current User",
      "request": {
        "method": "GET",
        "url": "{{baseUrl}}/api/user/current",
        "header": [{"key": "Authorization", "value": "Bearer {{token}}"}]
      }
    }
  ],
  "variable": [
    {"key": "baseUrl", "value": "http://localhost:3000"},
    {"key": "token", "value": ""}
  ]
}
```

---

## 🔐 Authentication

All protected endpoints require a JWT token in the `Authorization` header:

```bash
Authorization: Bearer <your_jwt_token_here>
```

Tokens expire after **7 days**.

---

## ❌ Error Responses

### 400 Bad Request
```json
{
  "error": "Missing required fields"
}
```

### 401 Unauthorized
```json
{
  "error": "Unauthorized"
}
```

### 409 Conflict (User exists)
```json
{
  "error": "User already exists"
}
```

### 500 Server Error
```json
{
  "error": "Registration failed"
}
```

---

## 💡 Tips

- Use `jq` to parse JSON in scripts: `| jq '.token'`
- Save tokens in environment variables for easier testing
- Always include `Content-Type: application/json` header
- Check frontend's `src/api/client.js` for baseURL configuration
