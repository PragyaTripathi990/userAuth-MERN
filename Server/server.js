import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './config/mongodb.js';
import authRoutes from './routes/authRoutes.js';

const app = express();
const port = process.env.PORT || 4000;

app.use(express.json());
app.use(cookieParser());
app.use(cors());

app.get('/', (req, res) => res.send('API is running...'));
app.use('/api/auth', authRoutes);

connectDB().then(() => {
  app.listen(port, () => console.log(`✅ Server running on http://localhost:${port}`));
}).catch(err => console.error('DB connection failed:', err));
