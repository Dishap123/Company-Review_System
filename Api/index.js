import express from 'express';
import dbConnect from '../config/database.js';
import feedbackRoute from '../routes/feedbackRoutes.js';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();
const app = express();
dbConnect();

// Middleware for parsing JSON requests
app.use(express.json());

// Serve static files from the 'public' directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, '../public')));

// Mount feedback routes
app.use("/api/v1", feedbackRoute);

// Root route
app.get("/", (req, res) => {
 res.send("Company Feedback System");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
 console.log(`Server is running at port: ${PORT}`);
});
