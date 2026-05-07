# HealthTech Prescription Management System

A secure backend-driven HealthTech Prescription Management System built with Node.js, Express.js, and SQLite3 following MVC architecture with authentication and role-based authorization.

## Features

### Authentication
- User registration (Doctor and Patient roles)
- Secure login with JWT tokens
- Profile management
- Password hashing with bcryptjs

### Authorization
- **Doctor Role**: 
  - Create prescriptions for patients
  - Update existing prescriptions
  - View all prescriptions created by them
  - Delete prescriptions
  
- **Patient/User Role**:
  - Register and login
  - View only their assigned prescriptions
  - Access prescription details securely
  - Read-only access to prescription data

### Database
- SQLite3 database with relational tables
- Foreign key constraints
- Proper schema design

### API Security
- JWT token-based authentication
- Role-based middleware
- Input validation with express-validator
- Error handling and response formatting

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: SQLite3
- **Authentication**: JWT (jsonwebtoken), bcryptjs
- **Validation**: express-validator
- **Others**: CORS, dotenv

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory (already provided):
```
PORT=5000
NODE_ENV=development
JWT_SECRET=your-secret-key-change-in-production
DATABASE_PATH=./database/healthtech.db
```

3. Start the server:
```bash
# Development with nodemon
npm run dev

# Production
npm start
```

The server will start on `http://localhost:5000`

## Project Structure

```
project/
├── config/
│   └── db.js                    # Database initialization and configuration
├── controllers/
│   ├── authController.js        # Authentication logic
│   └── prescriptionController.js # Prescription management logic
├── middleware/
│   ├── authMiddleware.js        # JWT authentication middleware
│   └── roleMiddleware.js        # Role-based authorization middleware
├── models/
│   ├── userModel.js             # User database operations
│   └── prescriptionModel.js     # Prescription database operations
├── routes/
│   ├── authRoutes.js            # Authentication endpoints
│   └── prescriptionRoutes.js    # Prescription endpoints
├── database/
│   └── healthtech.db            # SQLite database file
├── app.js                       # Express app setup
├── server.js                    # Server entry point
├── package.json                 # Dependencies
└── README.md                    # This file
```

## API Endpoints

### Authentication

#### Register User
- **POST** `/api/auth/register`
- **Body**:
```json
{
  "email": "doctor@example.com",
  "password": "password123",
  "full_name": "Dr. John Doe",
  "role": "doctor",
  "specialization": "Cardiology"
}
```
- **Response**: User created with ID

#### Login
- **POST** `/api/auth/login`
- **Body**:
```json
{
  "email": "doctor@example.com",
  "password": "password123"
}
```
- **Response**: JWT token and user details

#### Get Profile
- **GET** `/api/auth/profile`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: Current user profile

#### Update Profile
- **PUT** `/api/auth/profile`
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
```json
{
  "full_name": "Updated Name",
  "specialization": "Neurology"
}
```

### Prescriptions

#### Create Prescription (Doctor Only)
- **POST** `/api/prescriptions`
- **Headers**: `Authorization: Bearer <doctor_token>`
- **Body**:
```json
{
  "patient_id": 2,
  "medication_name": "Aspirin",
  "dosage": "500mg",
  "frequency": "Twice daily",
  "duration": "7 days",
  "description": "For headache",
  "issue_date": "2024-05-07",
  "expiry_date": "2024-06-07"
}
```

#### Get Prescription by ID
- **GET** `/api/prescriptions/:id`
- **Headers**: `Authorization: Bearer <token>`
- **Access**: Doctor can view their prescriptions, Patient can view assigned prescriptions

#### Get Doctor's Prescriptions
- **GET** `/api/prescriptions/doctor/list`
- **Headers**: `Authorization: Bearer <doctor_token>`
- **Access**: Doctor only

#### Get Patient's Prescriptions
- **GET** `/api/prescriptions/patient/list`
- **Headers**: `Authorization: Bearer <patient_token>`
- **Access**: Patient only

#### Get All Doctors
- **GET** `/api/prescriptions/doctors`
- **Headers**: `Authorization: Bearer <token>`

#### Update Prescription (Doctor Only)
- **PUT** `/api/prescriptions/:id`
- **Headers**: `Authorization: Bearer <doctor_token>`
- **Body**: (All fields optional)
```json
{
  "medication_name": "Updated Medication",
  "dosage": "600mg",
  "frequency": "Three times daily",
  "duration": "10 days",
  "description": "Updated description",
  "expiry_date": "2024-06-20",
  "status": "active"
}
```

#### Delete Prescription (Doctor Only)
- **DELETE** `/api/prescriptions/:id`
- **Headers**: `Authorization: Bearer <doctor_token>`

#### Get All Prescriptions (Admin/Demo)
- **GET** `/api/prescriptions/all`
- **Headers**: `Authorization: Bearer <token>`

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT CHECK(role IN ('doctor', 'patient')) NOT NULL,
  specialization TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

### Prescriptions Table
```sql
CREATE TABLE prescriptions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  doctor_id INTEGER NOT NULL,
  patient_id INTEGER NOT NULL,
  medication_name TEXT NOT NULL,
  dosage TEXT NOT NULL,
  frequency TEXT NOT NULL,
  duration TEXT NOT NULL,
  description TEXT,
  issue_date DATE NOT NULL,
  expiry_date DATE NOT NULL,
  status TEXT CHECK(status IN ('active', 'inactive', 'expired')) DEFAULT 'active',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (doctor_id) REFERENCES users(id),
  FOREIGN KEY (patient_id) REFERENCES users(id)
)
```

## Security Features

1. **Password Hashing**: Passwords are hashed using bcryptjs with 10 salt rounds
2. **JWT Authentication**: Tokens expire after 7 days
3. **Role-Based Access Control**: Middleware enforces doctor/patient restrictions
4. **Input Validation**: All inputs are validated before processing
5. **Foreign Keys**: Database enforces referential integrity
6. **Error Handling**: Comprehensive error responses without exposing sensitive data

## Testing the API

### Using cURL

#### Register a Doctor
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "doctor@example.com",
    "password": "password123",
    "full_name": "Dr. John Doe",
    "role": "doctor",
    "specialization": "Cardiology"
  }'
```

#### Register a Patient
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "patient@example.com",
    "password": "password123",
    "full_name": "Jane Smith",
    "role": "patient"
  }'
```

#### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "doctor@example.com",
    "password": "password123"
  }'
```

#### Create Prescription (use the token from login)
```bash
curl -X POST http://localhost:5000/api/prescriptions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "patient_id": 2,
    "medication_name": "Aspirin",
    "dosage": "500mg",
    "frequency": "Twice daily",
    "duration": "7 days",
    "description": "For pain relief",
    "issue_date": "2024-05-07",
    "expiry_date": "2024-06-07"
  }'
```

### Using Postman

1. Import the API collection
2. Set the `Authorization` header with the token from login response
3. Use the token in the format: `Bearer <token>`

## Error Handling

The API returns standardized error responses:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message",
  "errors": []
}
```

Common error codes:
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (missing or invalid token)
- `403`: Forbidden (insufficient permissions)
- `404`: Not Found (resource not found)
- `409`: Conflict (duplicate email)
- `500`: Internal Server Error

## Future Enhancements

1. Add email notifications for prescription creation
2. Implement prescription search and filtering
3. Add prescription history and audit logs
4. Implement refresh tokens
5. Add admin panel for user management
6. Add prescription renewal functionality
7. Implement pagination for list endpoints
8. Add rate limiting and security headers
9. Implement two-factor authentication
10. Add prescription expiry notifications

## License

ISC

## Support

For issues and questions, please contact the development team.
