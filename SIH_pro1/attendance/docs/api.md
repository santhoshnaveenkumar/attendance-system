# API Documentation

## Authentication

### Register User
**POST** `/api/auth/register`

Register a new user (student, faculty, or admin).

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student",
  "studentId": "S12345",
  "department": "Computer Science"
}