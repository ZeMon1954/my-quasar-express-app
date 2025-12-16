import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import taskRoutes from './routes/task.routes';

import { prisma } from './prisma';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

const logsDir = path.join(__dirname, '../logs');
if (!fs.existsSync(logsDir)) fs.mkdirSync(logsDir, { recursive: true });

// Health check route with database status
app.get('/', async (_req, res) => {
  let dbStatus = 'disconnected';
  let dbMessage = '';
  
  try {
    // Test database connection
    await prisma.$queryRaw`SELECT 1`;
    dbStatus = 'connected';
    dbMessage = 'เชื่อมต่อ Supabase สำเร็จ';
  } catch (error) {
    dbStatus = 'error';
    dbMessage = error instanceof Error ? error.message : 'ไม่สามารถเชื่อมต่อฐานข้อมูลได้';
  }

  res.json({
    message: 'API พร้อมใช้งาน',
    stack: {
      backend: 'Express + TypeScript + Prisma',
      database: 'Supabase (PostgreSQL)',
      frontend: 'Quasar (Vue.js)'
    },
    database: {
      status: dbStatus,
      message: dbMessage
    },
    timestamp: new Date().toISOString()
  });
});
app.use('/api/tasks', taskRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'ไม่พบเส้นทาง', path: req.originalUrl });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});