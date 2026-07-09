import express from 'express';
import cors from 'cors';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { connectDB, seedDB } from './server/config/db';
import authRoutes from './server/routes/authRoutes';
import appRoutes from './server/routes/appRoutes';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 5000;

  // Connect to Database (falls back to local JSON file gracefully if no MONGO_URI)
  await connectDB();
  
  // Seed DB with demo accounts if empty
  await seedDB();

  // Enable CORS & JSON Parsing
  app.use(cors());
  app.use(express.json());

  // Bind API Routing endpoints
  app.use('/api/auth', authRoutes);
  app.use('/api/admission', appRoutes);

  // Integrate Vite Dev Server in dev mode, serve static files in production mode
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Antigravity Admission Portal active on port ${PORT}`);
  });
}

startServer();
