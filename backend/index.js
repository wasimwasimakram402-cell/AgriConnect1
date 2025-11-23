import express from 'express';
import cors from 'cors';

// Initialize server
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import router
import router from './routes/router.js';
router(app);

// Start server
app.listen(3001, () => console.log("API listening at port 3001."));
