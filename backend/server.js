require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const authRouter = require('./routers/authRoutes');
const projectRouter = require('./routers/projectRoute');
const aiRouter = require('./routers/airoute');

const app = express();

app.use(cors({
  origin: [
    'http://127.0.0.1:5173', 
    'http://localhost:5173', 
    'http://127.0.0.1:5174', 
    'http://localhost:5174', 
    'http://127.0.0.1:5175', 
    'http://localhost:5175', 
    'https://notesmanagementsystemm.netlify.app',
    'https://aicodesexplainer.netlify.app'
  ],
  credentials: true,
}));
app.use(express.json());

// Request logger middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  res.on('finish', () => {
    console.log(`  └─ Status: ${res.statusCode}`);
  });
  next();
});

// ── Routes ──
app.use('/api/auth', authRouter);
app.use('/api/projects', projectRouter);
app.use('/api/ai', aiRouter);

app.get('/', (req, res) => {
  res.json({ message: 'AI Code Explainer API is running', port: process.env.PORT || 3450 });
});

// ── MongoDB connection ──
const connectdb = async () => {
  try {
    await mongoose.connect(process.env.mongodb);
    console.log('✅ MongoDB connected successfully');
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
    console.error('\n🔧 Fix: Go to MongoDB Atlas → Network Access → Add your current IP address.\n');
    // Do NOT exit — let the server keep running so you see the error
  }
};

connectdb();

const PORT = process.env.PORT || 3450;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});