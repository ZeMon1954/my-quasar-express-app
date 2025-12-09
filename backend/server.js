// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/', (req, res) => {
  res.json({
    message: 'API พร้อมใช้งาน (Supabase + Prisma)',
    timestamp: new Date().toISOString(),
  });
});

// Task Routes - สร้างตรงนี้เลย
const { Router } = require('express');
const { prisma } = require('./prisma');

const taskRouter = Router();

// CREATE
taskRouter.post('/', async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title) {
      return res.status(400).json({ message: 'กรุณาระบุ title' });
    }

    const task = await prisma.task.create({
      data: { title, description },
    });

    res.status(201).json({ data: task });
  } catch (err) {
    console.error('CREATE error:', err);
    res.status(500).json({ message: 'ไม่สามารถสร้างงานได้', error: err.message });
  }
});

// READ ALL
taskRouter.get('/', async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: { createdAt: 'desc' },
    });

    res.json({ data: tasks });
  } catch (err) {
    console.error('READ ALL error:', err);
    res.status(500).json({ message: 'ไม่สามารถดึงรายการได้', error: err.message });
  }
});

// READ ONE
taskRouter.get('/:id', async (req, res) => {
  try {
    const task = await prisma.task.findUnique({
      where: { id: req.params.id },
    });

    if (!task) {
      return res.status(404).json({ message: 'ไม่พบงาน' });
    }

    res.json({ data: task });
  } catch (err) {
    console.error('READ ONE error:', err);
    res.status(500).json({ message: 'ไม่สามารถดึงข้อมูลได้', error: err.message });
  }
});

// UPDATE
taskRouter.patch('/:id', async (req, res) => {
  try {
    const { title, description, completed } = req.body;

    const task = await prisma.task.update({
      where: { id: req.params.id },
      data: {
        ...(title && { title }),
        ...(description !== undefined && { description }),
        ...(completed !== undefined && { completed }),
      },
    });

    res.json({ data: task });
  } catch (err) {
    console.error('UPDATE error:', err);

    if (err.code === 'P2025') {
      return res.status(404).json({ message: 'ไม่พบงานที่ต้องการอัปเดต' });
    }

    res.status(500).json({ message: 'ไม่สามารถอัปเดตได้', error: err.message });
  }
});

// DELETE
taskRouter.delete('/:id', async (req, res) => {
  try {
    await prisma.task.delete({
      where: { id: req.params.id },
    });

    res.json({ message: 'ลบงานสำเร็จ' });
  } catch (err) {
    console.error('DELETE error:', err);

    if (err.code === 'P2025') {
      return res.status(404).json({ message: 'ไม่พบงานที่ต้องการลบ' });
    }

    res.status(500).json({ message: 'ไม่สามารถลบได้', error: err.message });
  }
});

// Mount routes
app.use('/api/tasks', taskRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    message: 'ไม่พบเส้นทาง',
    path: req.originalUrl,
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📋 ข้อมูลนักศึกษา: ชินกฤต กันนุฬา (6604101321)`);
});