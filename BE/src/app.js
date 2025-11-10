import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import apiRouter from './routes/index.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api', apiRouter);

app.get('/', (req,res)=> res.json({ ok: true }));

export default app;
