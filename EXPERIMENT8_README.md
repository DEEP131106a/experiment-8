# FSD Experiment 8 (3.1) - Secure Authentication & RBAC System

## 🎯 Learning Objectives Completed

### 3.1.1: Secure Login Form with Client-Side Validation ✅
- **Client-side validation** for email format and password strength
- **Real-time error feedback** with visual indicators
- **Authentication state management** using React hooks
- **Secure token handling** with localStorage

**Features:**
- Email format validation (regex pattern)
- Password minimum length check (6 characters)
- Loading states and success feedback
- Error messages displayed to user
- Demo credentials visible for testing

### 3.1.2: JWT Authentication with Protected Routes ✅
- **JWT token generation** on backend with 4-hour expiration
- **Protected routes** using ProtectedRoute component
- **Automatic redirect** unauthenticated users to login
- **Token validation middleware** on all protected endpoints

**Features:**
- Token stored securely in localStorage
- Automatic token refresh headers
- Session management with logout
- User role and name stored with token
- CORS configured for frontend origin

### 3.1.3: Role-Based Access Control (RBAC) ✅
- **Two-tier role system**: Admin & User
- **API-level restrictions** enforced by middleware
- **Route-level restrictions** in React components
- **Admin-only dashboard** with user management
- **Role-specific data visibility**

**Features:**
- Admin console displays all users
- User registry shows only cleansed data
- Forbidden responses for unauthorized access
- Role badges displayed in UI
- RBAC middleware on backend

---

## 🏗️ Technical Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     FRONTEND (React + Vite)                 │
│  - Login Page with Validation                               │
│  - Protected Routes (ProtectedRoute.jsx)                   │
│  - RBAC Dashboard (Exp3 - RBAC Console)                    │
└──────────────────┬──────────────────────────────────────────┘
                   │ HTTPS / JWT Token
                   │
┌──────────────────▼──────────────────────────────────────────┐
│              BACKEND (Express.js + Node.js)                 │
│  ✓ POST /api/auth/login          - JWT token generation    │
│  ✓ GET /api/exp2/protected       - Token verification      │
│  ✓ GET /api/exp3/user-data       - User + Admin access     │
│  ✓ GET /api/exp3/admin-data      - Admin only access       │
└──────────────────┬──────────────────────────────────────────┘
                   │ MongoDB Connection
                   │
┌──────────────────▼──────────────────────────────────────────┐
│           DATABASE (MongoDB Atlas + Local)                  │
│  - User Collection (name, email, password hash, role)       │
│  - Auto-fallback to in-memory mock if local DB unavailable │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
FSD-1-Experiment-8-main/
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx              ← 3.1.1: Secure login form
│   │   │   ├── Exp3.jsx               ← 3.1.3: RBAC console
│   │   │   └── ...
│   │   ├── components/
│   │   │   └── ProtectedRoute.jsx     ← 3.1.2: Protected routes
│   │   ├── api.js                     ← Dynamic API configuration
│   │   └── App.jsx                    ← Route setup with protection
│   ├── .env.local                     ← Frontend env (development)
│   ├── .env.example                   ← Environment template
│   ├── vercel.json                    ← Vercel deployment config
│   └── vite.config.js                 ← Vite dev server (with proxy)
│
├── backend/
│   ├── server.js                      ← Express app, auth routes, RBAC
│   ├── .env                           ← Backend secrets (local)
│   ├── .env.example                   ← Environment template
│   ├── render.yaml                    ← Render deployment config
│   └── package.json                   ← Dependencies
│
├── DEPLOYMENT.md                      ← Step-by-step deployment guide
├── README.md                          ← This file
└── start.sh                           ← Script to start both servers
```

---

## 🔐 Security Implementation

### Frontend Security (3.1.1)
```
User Input → Client Validation → Form Submission
              ↓ (if invalid)
         Error Message Display
```

| Validation | Rule | Error Message |
|-----------|------|---------------|
| Email | Must match email regex | "Invalid email format" |
| Password | Min 6 characters | "Password must be at least 6 characters" |
| Required | Both fields required | "Field is required" |

### Token Management (3.1.2)
```
Login → Validate → Generate JWT → Store in localStorage
                   (HS256)        (token, role, user)
                   |
                   └─> Exp: 4 hours
                   └─> Contains: id, email, role, name
```

### RBAC System (3.1.3)
```
Request → Token Verify → Role Check → API Response
              ↓              ↓
         Valid?      Authorized?
            ✓             ✓
          Continue    Access Granted
            ✗             ✗
          401         403 Forbidden
```

---

## 🔑 Key Features

### 1. Login Component (Login.jsx)
```javascript
// 3.1.1 Features
✓ Email validation (regex pattern)
✓ Password strength check (min 6 chars)
✓ Real-time error clearing
✓ Loading state during auth
✓ Success feedback message
✓ Demo credentials display
```

### 2. Protected Routes (ProtectedRoute.jsx)
```javascript
// 3.1.2 Features
✓ Check token existence
✓ Redirect to login if missing
✓ Optional role-based access
✓ Custom access denied message
```

### 3. RBAC Console (Exp3.jsx)
```javascript
// 3.1.3 Features
✓ Role badge display (Admin/User)
✓ Two endpoints with different restrictions
✓ Public Registry (User + Admin)
✓ Admin Oversight (Admin Only)
✓ Proper error handling (403 Forbidden)
```

### 4. Backend Authentication (server.js)
```javascript
// Auth Endpoint
POST /api/auth/login
  ✓ Email validation
  ✓ Password verification with bcrypt
  ✓ JWT token generation
  ✓ Role inclusion in token
  ✓ 4-hour expiration

// Middleware
✓ verifyToken - JWT validation
✓ authorizeRoles - RBAC enforcement

// Mock DB Support
✓ Automatic fallback if MongoDB unavailable
✓ Seeded with demo accounts
```

---

## 🚀 Getting Started

### Development (Local)

#### Prerequisites
- Node.js 16+
- MongoDB (local) OR Atlas connection
- Git

#### Setup
```bash
# Clone or extract project
cd FSD-1-Experiment-8-main

# Backend setup
cd backend
npm install
cp .env.example .env  # Configure MONGODB_URI
npm run dev           # Starts on :5000

# Frontend setup (new terminal)
cd frontend
npm install
npm run dev           # Starts on http://localhost:5173
```

#### Test Credentials
```
Admin:
  Email: admin@example.com
  Pass: admin123

User:
  Email: user@example.com
  Pass: user123
```

### Production (Deployed)

See [DEPLOYMENT.md](./DEPLOYMENT.md) for:
- MongoDB Atlas setup
- Vercel frontend deployment
- Render backend deployment
- Environment variables
- Troubleshooting

---

## 📊 Testing Scenarios

| Scenario | Steps | Expected | Status |
|----------|-------|----------|--------|
| **Login with invalid email** | Enter "notanemail", submit | Show validation error | ✅ |
| **Login with short password** | Enter "12345", submit | Show min length error | ✅ |
| **Login as admin** | Enter admin credentials | Token stored, redirect to dash | ✅ |
| **Access protected route** | Try `/exp3` without login | Redirect to login | ✅ |
| **Access admin endpoint as user** | Click admin console as user | Show 403 error | ✅ |
| **Admin sees all users** | Login as admin, click admin | Display all users | ✅ |
| **Logout** | Click sign out button | Clear storage, redirect to login | ✅ |

---

## 🔄 Authentication Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    LOGIN PAGE (Login.jsx)                   │
│                                                              │
│  Email: [________@___._]  ← validation: email format       │
│  Pass:  [_______]          ← validation: min 6 chars        │
│  [Sign In]                                                  │
└────────────┬────────────────────────────────────────────────┘
             │
       (POST /api/auth/login)
             │
┌────────────▼────────────────────────────────────────────────┐
│                 BACKEND VERIFICATION                        │
│  1. Find user by email in MongoDB                           │
│  2. Compare password with bcrypt                            │
│  3. Generate JWT token (4h expiration)                      │
│  4. Return { token, role, user }                            │
└────────────┬────────────────────────────────────────────────┘
             │
    (Store in localStorage)
             │
┌────────────▼────────────────────────────────────────────────┐
│               PROTECTED ROUTES (ProtectedRoute)             │
│  1. Check if token exists                                   │
│  2. Check if user role matches required role                │
│  3. If valid → Render component                             │
│  4. If invalid → Redirect to login                          │
└────────────┬────────────────────────────────────────────────┘
             │
┌────────────▼────────────────────────────────────────────────┐
│                 DASHBOARD (Home, Exp1-3)                    │
│  - User info displayed (name, role)                         │
│  - Role-specific content shown                              │
│  - Logout available                                         │
└─────────────────────────────────────────────────────────────┘
```

---

## 🛠️ API Endpoints Reference

### Auth
| Method | Endpoint | Auth | Response |
|--------|----------|------|----------|
| POST | `/api/auth/login` | None | `{ token, role, user, isMock }` |

### Protected (3.1.2)
| Method | Endpoint | Auth | Role | Response |
|--------|----------|------|------|----------|
| GET | `/api/exp2/protected` | JWT | Any | User data + DB type |

### RBAC (3.1.3)
| Method | Endpoint | Auth | Role | Response |
|--------|----------|------|------|----------|
| GET | `/api/exp3/user-data` | JWT | User+ | `{ userIdentity, message }` |
| GET | `/api/exp3/admin-data` | JWT | Admin | `{ users[], message }` |

---

## 📝 Validation Rules

### Frontend (Client-side)
```javascript
Email Validation:
  Pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  Error: "Invalid email format (e.g., user@example.com)"

Password Validation:
  Min Length: 6 characters
  Error: "Password must be at least 6 characters"
```

### Backend (Server-side)
```javascript
Password Hashing: bcryptjs (10 rounds)
JWT Signing: HS256 algorithm
Token Expiration: 4 hours
```

---

## 🌐 Deployment Platforms

### Frontend: Vercel
- ✅ Supports Vite builds
- ✅ Free unlimited bandwidth
- ✅ Automatic deployments from Git
- 📝 See DEPLOYMENT.md for setup

### Backend: Render
- ✅ Free tier web services
- ✅ Easy environment variables
- ✅ Integrated MongoDB support
- 📝 See DEPLOYMENT.md for setup

### Database: MongoDB Atlas
- ✅ Free shared cluster (M0)
- ✅ 512MB storage
- ✅ Cloud-hosted, no setup needed
- 📝 See DEPLOYMENT.md for setup

---

## 🐛 Troubleshooting

### Frontend Issues
| Problem | Solution |
|---------|----------|
| "Cannot reach backend" | Check VITE_API_URL in .env |
| Login never completes | Check browser network tab for 500 errors |
| Protected routes don't work | Verify token in localStorage (DevTools) |

### Backend Issues
| Problem | Solution |
|---------|----------|
| "MongoDB connection failed" | Run `mongod` locally or add MONGODB_URI |
| "Invalid token" errors | Verify JWT_SECRET matches frontend |
| CORS errors | Check allowedOrigins includes frontend URL |

### Database Issues
| Problem | Solution |
|---------|----------|
| Atlas cluster not found | Check region and network access whitelist |
| Can't find demo users | Seeds automatically on first connection |

---

## 📖 Reference Documentation

### Dependencies Used

**Frontend:**
- `react` - UI framework
- `react-router-dom` - Client-side routing + ProtectedRoute logic
- `axios` - HTTP requests with JWT headers
- `framer-motion` - Animations
- `lucide-react` - Icons
- `tailwind + postcss` - Styling

**Backend:**
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `jsonwebtoken` - JWT creation/verification
- `bcryptjs` - Password hashing
- `cors` - Cross-origin requests
- `dotenv` - Environment variables

### Key Concepts
1. **JWT (JSON Web Tokens)**: Stateless authentication
2. **RBAC (Role-Based Access Control)**: Permission system
3. **Bcrypt**: Secure password hashing
4. **Protected Routes**: Frontend authorization
5. **Middleware**: Backend request validation

---

## ✨ Summary

This Experiment implements a **production-ready authentication system** with:
- ✅ Client-side validation & error feedback
- ✅ JWT-based stateless auth
- ✅ Two-tier RBAC (Admin/User)
- ✅ Protected routes on both frontend & backend
- ✅ MongoDB persistence
- ✅ Ready for Vercel + Render deployment
- ✅ Fallback to mock database if MongoDB unavailable

**Ready to deploy!** See [DEPLOYMENT.md](./DEPLOYMENT.md) for production setup.
