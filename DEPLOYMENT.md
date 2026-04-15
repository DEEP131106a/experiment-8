# Experiment 8 (3.1) Deployment Guide

## Overview
This guide covers deploying the FSD Experiment 8 application with:
- **Frontend**: React + Vite → Vercel
- **Backend**: Express.js + MongoDB → Render
- **Database**: MongoDB Atlas (Cloud)

---

## Part 1: MongoDB Atlas Setup (Cloud Database)

### Step 1: Create MongoDB Atlas Account
1. Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Click "Try Free" and sign up
3. Create a new organization and project

### Step 2: Create a Cluster
1. Click "Create" to build a new cluster
2. Select **Free Shared Tier** (M0)
3. Choose your region (select closest to users)
4. Click "Create Cluster"

### Step 3: Add Database User
1. Go to "Database Access" in left menu
2. Click "Add New Database User"
3. Enter username and generate strong password
4. Save credentials securely (you'll use this in .env)

### Step 4: Configure Network Access
1. Go to "Network Access"
2. Click "Add IP Address"
3. Select "Allow Access from Anywhere" (0.0.0.0/0) for development
4. For production: add specific Render IP if available

### Step 5: Get Connection String
1. Go to "Databases" → "Connect" button
2. Select "Drivers" → "Node.js"
3. Copy connection string: `mongodb+srv://username:password@cluster.mongodb.net/dbname?retryWrites=true&w=majority`
4. Replace `<username>`, `<password>`, and set database name to `experiment8_db`

**Example:**
```
mongodb+srv://admin:securepass123@cluster0.abcdef.mongodb.net/experiment8_db?retryWrites=true&w=majority
```

---

## Part 2: Backend Deployment to Render

### Step 1: Prepare Backend Repository
1. Make sure `.env` is in `.gitignore` (it already is)
2. Commit all code changes:
   ```bash
   git add .
   git commit -m "Setup: JWT auth, RBAC, MongoDB integration"
   git push origin main
   ```

### Step 2: Create Render Account
1. Go to [render.com](https://render.com)
2. Sign up with GitHub
3. Authorize Render to access your repositories

### Step 3: Deploy Backend Service
1. Click "New +" → "Web Service"
2. Select your GitHub repository
3. Configure:
   - **Name**: `experiment8-backend`
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Region**: Choose closest to users

### Step 4: Add Environment Variables
In Render dashboard, under Environment:
```
MONGODB_URI=mongodb+srv://username:password@cluster0.abcdef.mongodb.net/experiment8_db?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_key_min_32_characters_long
PORT=5000
FRONTEND_URL=https://your-app.vercel.app
```

### Step 5: Deploy
1. Click "Create Web Service"
2. Wait for deployment (check Logs for status)
3. Note your backend URL: `https://experiment8-backend.onrender.com`

---

## Part 3: Frontend Deployment to Vercel

### Step 1: Prepare Frontend Repository
1. Ensure all changes are committed
2. Update `frontend/.env.local` for production:
   ```
   VITE_API_URL=https://experiment8-backend.onrender.com
   ```

### Step 2: Create Vercel Account
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Authorize Vercel to access your repositories

### Step 3: Deploy Frontend
1. Click "Import Project"
2. Select your GitHub repository
3. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### Step 4: Add Environment Variables
In Vercel dashboard, Environment Variables:
```
VITE_API_URL=https://experiment8-backend.onrender.com
```

### Step 5: Deploy
1. Click "Deploy"
2. Wait for build completion
3. Note your frontend URL: `https://your-app.vercel.app`

### Step 6: Update Backend CORS
Update `FRONTEND_URL` in Render environment variables to your Vercel URL

---

## Testing Deployment

### 1. Test Login Form
- Navigate to login page
- Try invalid email: Should show "Invalid email format"
- Try short password: Should show "Password must be at least 6 characters"
- Use test credentials:
  - **Admin**: admin@example.com / admin123
  - **User**: user@example.com / user123

### 2. Test Protected Routes
- After login, verify you can access dashboard
- Logout and try accessing `/exp1` directly - should redirect to login
- As regular user, try accessing admin-only features - should show access denied

### 3. Test RBAC
- Login as admin and verify admin console works
- Login as user and verify user can only see standard features
- Check browser console for network requests

---

## Deployment Checklist

- [ ] MongoDB Atlas cluster created and secured
- [ ] MongoDB user credentials added to Render env vars
- [ ] Backend deployed to Render successfully
- [ ] Frontend deployed to Vercel successfully
- [ ] VITE_API_URL points to Render backend
- [ ] CORS whitelist updated with Vercel URL
- [ ] Test login with demo credentials
- [ ] Test protected routes
- [ ] Test RBAC (admin vs user)
- [ ] Monitor error logs in Render dashboard

---

## Troubleshooting

### Backend fails to connect to MongoDB
- Check `MONGODB_URI` format in Render env vars
- Verify IP whitelist includes Render servers (use 0.0.0.0/0)
- Check Network Access settings in MongoDB Atlas

### Frontend shows "Cannot reach backend"
- Verify `VITE_API_URL` in Vercel env vars
- Check that Render backend is running (see Logs)
- Verify CORS origin whitelist includes Vercel URL

### Login succeeds but redirects back to login
- Check token is storing in localStorage
- Open DevTools → Application → Local Storage
- Verify `token` and `role` keys exist

### RBAC restrictions not working
- Ensure `role` is stored in localStorage after login
- Check that token contains role information
- Verify backend middleware is applied to protected endpoints

---

## Production Security Notes

1. **Change JWT_SECRET**: Use a long, random string (min 32 characters)
2. **Change MongoDB Password**: Use strong password with special characters
3. **CORS Whitelist**: Only allow your Vercel domain in production
4. **HTTPS**: Both Render and Vercel provide free HTTPS
5. **API Rate Limiting**: Consider adding rate limiting to backend
6. **Input Validation**: Frontend validation is working, backend validates too

---

## Local Development Setup

### Running Locally
```bash
# Terminal 1: Backend
cd backend
npm install
npm run dev  # Requires local MongoDB running

# Terminal 2: Frontend
cd frontend
npm install
npm run dev
```

### Using Mock Database
If MongoDB not running locally:
- Backend will auto-switch to in-memory mock mode
- Test credentials still work: admin@example.com / admin123

---

## Next Steps

1. Monitor application performance in Render/Vercel dashboards
2. Set up error tracking (Sentry, LogRocket)
3. Implement password reset functionality
4. Add email verification
5. Implement refresh token rotation
6. Add user registration endpoint
