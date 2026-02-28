// server.js

const express = require('express');
const app = express();
const PORT = 3000;
const cors = require('cors');

// Configuration object for CORS
const corsOptions = {
  // Replace these with the exact URLs where your frontend runs
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', // Specify allowed methods
  credentials: true, // Allow cookies/authorization headers
};

app.use(cors(corsOptions));

// Import the user routes module
const routes = require('../Routes/routes'); 

// Global Middleware
app.use(express.json()); // Body parser

// --- Load and Mount the Router ---
// All methods defined in userRoutes are now accessible under the /api/htmlQuestions path
app.use('/api/quiz', routes); 

// Start the server...
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});