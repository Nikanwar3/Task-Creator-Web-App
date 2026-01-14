# API Documentation

Base URL: `http://localhost:5000/api`

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Authentication Endpoints

### Register User
- **POST** `/auth/register`
- **Access**: Public
- **Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response** (201):
  ```json
  {
    "success": true,
    "token": "jwt_token_here",
    "user": {
      "id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "profile": {
        "bio": "",
        "avatar": ""
      }
    }
  }
  ```

### Login
- **POST** `/auth/login`
- **Access**: Public
- **Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response** (200):
  ```json
  {
    "success": true,
    "token": "jwt_token_here",
    "user": {
      "id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "profile": {
        "bio": "",
        "avatar": ""
      }
    }
  }
  ```

### Get Current User
- **GET** `/auth/me`
- **Access**: Private
- **Response** (200):
  ```json
  {
    "success": true,
    "user": {
      "id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "profile": {
        "bio": "",
        "avatar": ""
      }
    }
  }
  ```

### Logout
- **POST** `/auth/logout`
- **Access**: Private
- **Response** (200):
  ```json
  {
    "success": true,
    "message": "Logged out successfully"
  }
  ```

## Profile Endpoints

### Get Profile
- **GET** `/profile`
- **Access**: Private
- **Response** (200):
  ```json
  {
    "success": true,
    "profile": {
      "id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "profile": {
        "bio": "My bio",
        "avatar": "https://example.com/avatar.jpg"
      },
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  }
  ```

### Update Profile
- **PUT** `/profile`
- **Access**: Private
- **Body** (all fields optional):
  ```json
  {
    "name": "John Updated",
    "bio": "Updated bio",
    "avatar": "https://example.com/new-avatar.jpg"
  }
  ```
- **Response** (200):
  ```json
  {
    "success": true,
    "profile": {
      "id": "user_id",
      "name": "John Updated",
      "email": "john@example.com",
      "profile": {
        "bio": "Updated bio",
        "avatar": "https://example.com/new-avatar.jpg"
      },
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  }
  ```

## Tasks Endpoints

### Get All Tasks
- **GET** `/tasks`
- **Access**: Private
- **Query Parameters**:
  - `status` (optional): `pending`, `in-progress`, `completed`
  - `priority` (optional): `low`, `medium`, `high`
  - `search` (optional): Search in title and description
  - `sortBy` (optional): Field to sort by (default: `createdAt`)
  - `order` (optional): `asc` or `desc` (default: `desc`)
- **Response** (200):
  ```json
  {
    "success": true,
    "count": 2,
    "tasks": [
      {
        "_id": "task_id",
        "title": "Task Title",
        "description": "Task description",
        "status": "pending",
        "priority": "medium",
        "dueDate": "2024-12-31T00:00:00.000Z",
        "user": "user_id",
        "createdAt": "2024-01-01T00:00:00.000Z",
        "updatedAt": "2024-01-01T00:00:00.000Z"
      }
    ]
  }
  ```

### Get Single Task
- **GET** `/tasks/:id`
- **Access**: Private
- **Response** (200):
  ```json
  {
    "success": true,
    "task": {
      "_id": "task_id",
      "title": "Task Title",
      "description": "Task description",
      "status": "pending",
      "priority": "medium",
      "dueDate": "2024-12-31T00:00:00.000Z",
      "user": "user_id",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  }
  ```

### Create Task
- **POST** `/tasks`
- **Access**: Private
- **Body**:
  ```json
  {
    "title": "New Task",
    "description": "Task description (optional)",
    "status": "pending",
    "priority": "medium",
    "dueDate": "2024-12-31"
  }
  ```
- **Response** (201):
  ```json
  {
    "success": true,
    "task": {
      "_id": "task_id",
      "title": "New Task",
      "description": "Task description",
      "status": "pending",
      "priority": "medium",
      "dueDate": "2024-12-31T00:00:00.000Z",
      "user": "user_id",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  }
  ```

### Update Task
- **PUT** `/tasks/:id`
- **Access**: Private
- **Body** (all fields optional):
  ```json
  {
    "title": "Updated Task",
    "description": "Updated description",
    "status": "in-progress",
    "priority": "high",
    "dueDate": "2024-12-31"
  }
  ```
- **Response** (200):
  ```json
  {
    "success": true,
    "task": {
      "_id": "task_id",
      "title": "Updated Task",
      "description": "Updated description",
      "status": "in-progress",
      "priority": "high",
      "dueDate": "2024-12-31T00:00:00.000Z",
      "user": "user_id",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-02T00:00:00.000Z"
    }
  }
  ```

### Delete Task
- **DELETE** `/tasks/:id`
- **Access**: Private
- **Response** (200):
  ```json
  {
    "success": true,
    "message": "Task deleted successfully"
  }
  ```

## Error Responses

All endpoints may return error responses in the following format:

```json
{
  "success": false,
  "message": "Error message",
  "errors": [
    {
      "msg": "Validation error message",
      "param": "field_name",
      "location": "body"
    }
  ]
}
```

### Status Codes
- `200`: Success
- `201`: Created
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (missing or invalid token)
- `404`: Not Found
- `500`: Internal Server Error

