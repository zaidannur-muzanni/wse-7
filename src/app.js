require('dotenv').config(); // 1. Load env vars paling atas

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const fs = require('fs');
const path = require('path');

// Import Middlewares & Routes
const memberRoutes = require('./routes/memberRoutes.js'); // Resource events Anda
const errorHandler = require('./middleware/errorHandler');
const limiter = require('./middleware/limiter');

const app = express();
const PORT = process.env.PORT || 3000;

// --- A. SECURITY MIDDLEWARE ---
app.use(helmet()); // Menambahkan security headers HTTP
app.use(cors());   // Mengizinkan akses dari domain lain (default: all)
app.use(limiter);  // Mencegah brute-force/spam request

// --- B. LOGGING (Aktivitas 7) ---
// Buat write stream untuk menyimpan log ke file 'access.log'
const accessLogStream = fs.createWriteStream(path.join(__dirname, 'logs', 'access.log'), { flags: 'a' });
app.use(morgan('combined', { stream: accessLogStream })); // Log ke file
app.use(morgan('dev')); // Log ke console juga agar terlihat saat dev

// --- C. BODY PARSER ---
app.use(express.json());

// --- D. ROUTES ---

// 1. Health Check (Monitoring Endpoint - Aktivitas 9)
app.get('/api/health', (req, res) => {
    res.status(200).json({ 
        status: "ok", 
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// 2. Info Endpoint (Dari UTS)
app.get('/api/info', (req, res) => {
  res.status(200).json({
    author: "Zaidannur Muzanni",
    nim: "230104040225",      
    resource: "members",
    description: "API Hardening Practice (P7)"
  });
});

// 3. Resource Routes (Events)
app.use('/api', memberRoutes);


// --- E. ERROR HANDLING (Wajib ditaruh PALING BAWAH) ---

// 404 Handler (Untuk rute yang tidak tersedia)
app.use((req, res, next) => {
    res.status(404).json({
        status: "fail",
        message: `Endpoint ${req.originalUrl} tidak ditemukan pada server ini.`
    });
});

// Global Error Handler (Menangkap error 500)
app.use(errorHandler);

// Jalankan Server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
    console.log(`Mode: ${process.env.NODE_ENV}`);
});