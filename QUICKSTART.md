# Quick Start Guide - Experiment 8 (3.1)

## 🚀 Start in 3 Minutes (Local)

### 1. Terminal 1: Start Backend
```bash
cd backend
npm install
npm run dev
```
You should see:
```
🚀 Security Node active on http://localhost:5000
```

### 2. Terminal 2: Start Frontend
```bash
cd frontend
npm install
npm run dev
```
You should see:
```
VITE v... ready in ... ms

➜ Local:   http://localhost:5173/
```

### 3. Open in Browser
Go to: `http://localhost:5173`

### 4. Test Login
**Admin Account:**
- Email: `admin@example.com`
- Password: `admin123`

**User Account:**
- Email: `user@example.com`
- Password: `user123`

---

## ✅ What Was Implemented

### 3.1.1: Secure Login Form ✓
- Email validation (must be valid email format)
- Password validation (min 6 characters)
- Real-time error messages
- Success feedback
- Loading indicator

### 3.1.2: JWT Authentication ✓
- Token generation on login
- Protected routes (auto-redirect if not logged in)
- Token stored securely
- Automatic logout on expiration (4 hours)

### 3.1.3: Role-Based Access Control (RBAC) ✓
- Admin role can see all users
- User role can see only filtered data
- 403 Forbidden for unauthorized access
- Role badges in UI

---

## 📁 Files Created/Modified

### New Files
```
✓ frontend/src/components/ProtectedRoute.jsx    (Protected routes)
✓ frontend/.env.local                           (Frontend config)
✓ frontend/vercel.json                          (Vercel deployment)
✓ backend/.env                                  (Backend config)
✓ backend/render.yaml                           (Render deployment)
✓ DEPLOYMENT.md                                 (Deploy guide)
✓ EXPERIMENT8_README.md                         (Full documentation)
✓ QUICKSTART.md                                 (This file)
```

### Modified Files
```
✓ frontend/src/App.jsx                          (Added ProtectedRoute wrapper)
✓ frontend/src/pages/Login.jsx                  (Enhanced validation)
✓ frontend/src/api.js                           (Dynamic API config)
```

---

## 🔐 Security Features

| Feature | Implementation | Status |
|---------|----------------|--------|
| Email validation | Regex pattern matching | ✅ |
| Password strength | Min 6 chars | ✅ |
| Token security | JWT with 4h expiration | ✅ |
| Route protection | ProtectedRoute component | ✅ |
| Authorization | Role-based middleware | ✅ |
| Password hashing | bcryptjs (10 rounds) | ✅ |
| CORS security | Whitelist configured | ✅ |

---

## 📊 Testing Checklist

- [ ] Login with invalid email → Shows validation error
- [ ] Login with short password → Shows validation error
- [ ] Login as admin → Redirects to dashboard, token stored
- [ ] Try accessing /exp3 without login → Redirects to login
- [ ] Login as user → Can see user data only
- [ ] Login as admin → Can see all users and admin data
- [ ] Logout → Clears data, redirects to login
- [ ] Refresh page while logged in → Stays logged in (token persists)

---

## 🌐 Deploy to Production

1. **Push to GitHub** (if not already)
2. **Configure MongoDB Atlas** - See DEPLOYMENT.md
3. **Deploy backend to Render** - See DEPLOYMENT.md
4. **Deploy frontend to Vercel** - See DEPLOYMENT.md
5. **Test live deployment** - Use test credentials

---

## 🆘 Need Help?

### Check These Files
- `DEPLOYMENT.md` - Detailed deployment guide
- `EXPERIMENT8_README.md` - Full technical documentation
- `backend/.env` - Environment variables
- `frontend/.env.local` - Frontend config

### Common Issues
**Backend not starting?**
- Check port 5000 isn't in use: `netstat -ano | findstr :5000`
- MongoDB not running? Use mock mode (auto-falls back)

**Frontend shows "Cannot reach API"?**
- Check backend is running (see http://localhost:5000 in browser)
- Check Vite proxy settings in `vite.config.js`

**Login not working?**
- Check .env file has correct MongoDB URI
- Try the test credentials: admin@example.com / admin123

---

## 📝 Next Steps

1. ✅ Understand the implementation (read EXPERIMENT8_README.md)
2. ✅ Test locally with both accounts
3. ✅ Explore the code and see how JWT tokens work
4. ✅ Deploy to production (follow DEPLOYMENT.md)
5. Optional: Implement password reset, user registration, etc.

---

## 💾 Important Notes

- All commits should exclude `.env` (already in .gitignore)
- Frontend builds to `dist/` folder for deployment
- Backend uses port 5000 (configurable in .env)
- Frontend uses port 3005 in dev (configurable in vite.config.js)
- Default token expiration: 4 hours
- Demo accounts are seeded automatically

---

**Ready to test? Start the servers above and navigate to http://localhost:5173!** 🎉
