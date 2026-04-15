require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();
const allowedOrigins = [
    'http://localhost:3005',
    'http://localhost:5173',
    process.env.FRONTEND_URL, // Set this in Render env vars after Vercel deploy
].filter(Boolean);

app.use(cors({
    origin: function (origin, callback) {
        // Allow server-to-server or same-origin requests (no origin header)
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true,
}));
app.use(express.json());

const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_key_v8_stable';

// --- IN-MEMORY MOCK DB (FOR "DO IT OWN YOUR OWN" MODE) ---
let isUsingMockDB = false;
let mockUsers = [];

const seedMockDatabase = async () => {
    const adminPass = await bcrypt.hash('admin123', 10);
    const userPass = await bcrypt.hash('user123', 10);
    mockUsers = [
        { _id: 'mock1', name: 'Demo Admin (Mock)', email: 'admin@example.com', password: adminPass, role: 'admin' },
        { _id: 'mock2', name: 'Demo User (Mock)', email: 'user@example.com', password: userPass, role: 'user' }
    ];
    console.log('🍦 In-Memory Mock DB seeded for demonstration.');
};

// --- ROBUST DB CONNECTION ---
const connectDB = async () => {
    const cloudUri = process.env.MONGODB_URI;
    const localUri = 'mongodb://127.0.0.1:27017/experiment8_db';

    // 1. Try Cloud Atlas
    if (cloudUri && !cloudUri.includes('localhost') && !cloudUri.includes('127.0.0.1') && !cloudUri.includes('<db_password>')) {
        try {
            console.log('🔗 Attempting to connect to MongoDB Atlas...');
            await mongoose.connect(cloudUri, { serverSelectionTimeoutMS: 5000 });
            console.log('✅ Connected to MongoDB Atlas (Cloud)');
            return;
        } catch (err) {
            console.warn('⚠️ Cloud Atlas connection failed. Reason:', err.message);
        }
    }

    // 2. Try Local MongoDB
    try {
        console.log('🔗 Attempting to connect to Local MongoDB...');
        await mongoose.connect(localUri, { serverSelectionTimeoutMS: 2000 });
        console.log('✅ Connected to Local MongoDB');
    } catch (err) {
        console.error('❌ Local MongoDB not found (mongod is likely not running).');
        console.log('🚀 ACTIVATING FALLBACK: In-Memory Mock Mode');
        isUsingMockDB = true;
        await seedMockDatabase();
    }
};

connectDB().then(() => {
    if (!isUsingMockDB) seedDatabase();
});

// --- MODELS / MOCK HELPERS ---
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' }
});

const User = mongoose.model('User', userSchema);

const seedDatabase = async () => {
  try {
    const usersCount = await User.countDocuments();
    if (usersCount === 0) {
      const adminPass = await bcrypt.hash('admin123', 10);
      const userPass = await bcrypt.hash('user123', 10);
      await User.create([
        { name: 'System Admin', email: 'admin@example.com', password: adminPass, role: 'admin' },
        { name: 'Standard User', email: 'user@example.com', password: userPass, role: 'user' }
      ]);
      console.log('🌱 Seeded MongoDB with default accounts.');
    }
  } catch (err) {
    console.error('Error seeding DB:', err.message);
  }
};

// --- AUTH ---
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    let user;
    
    if (isUsingMockDB) {
        user = mockUsers.find(u => u.email === email);
    } else {
        user = await User.findOne({ email });
    }

    if (!user) return res.status(401).json({ message: 'Identity not recognized.' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials provided.' });

    const token = jwt.sign(
      { id: user._id || user.id, email: user.email, role: user.role, name: user.name, isMock: isUsingMockDB },
      JWT_SECRET,
      { expiresIn: '4h' }
    );
    res.json({ token, role: user.role, user: { name: user.name, email: user.email }, isMock: isUsingMockDB });
  } catch (err) {
    res.status(500).json({ message: 'Server malfunction.' });
  }
});

// --- MIDDLEWARE ---
const verifyToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Verification token required.' });

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ message: 'Session expired or invalid.' });
    req.user = decoded;
    next();
  });
};

const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden: Insufficient privilege level.' });
    }
    next();
  };
};

// --- ROUTES ---
app.get('/api/exp2/protected', verifyToken, (req, res) => {
  res.json({
    message: 'Authorized transmission received.',
    user: req.user,
    data: 'Cryptographic handshake verified.',
    dbType: isUsingMockDB ? 'Memory (Mock)' : 'MongoDB'
  });
});

app.get('/api/status', (req, res) => {
    res.json({ status: 'online', db: isUsingMockDB ? 'mock' : 'mongodb' });
});

app.get('/api/exp3/user-data', verifyToken, authorizeRoles('user', 'admin'), (req, res) => {
  res.json({ 
    message: 'Standard Node Data Accessed.', 
    userIdentity: req.user.email,
    dataSource: isUsingMockDB ? 'Mock Store' : 'Database'
  });
});

app.get('/api/exp3/admin-data', verifyToken, authorizeRoles('admin'), async (req, res) => {
  try {
    let users;
    if (isUsingMockDB) {
        users = mockUsers.map(({name, email, role}) => ({name, email, role}));
    } else {
        users = await User.find({}, 'name email role');
    }
    res.json({ message: 'Restricted Registry Override Successful.', users, isMock: isUsingMockDB });
  } catch(err) {
    res.status(500).json({ message: 'Error fetching identity records.' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Security Node active on http://localhost:${PORT}`);
});
