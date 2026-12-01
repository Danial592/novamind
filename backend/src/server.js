import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import connectDB from './config/db.js';
import contactRoutes from './routes/contactRoutes.js';
import courseRoutes from './routes/courseRoutes.js';
import authRoutes from './routes/authRoutes.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

const app = express();
const isProduction = process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT) || 5000;
const configuredOrigins = (process.env.CLIENT_URL || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
const allowedOrigins = configuredOrigins.length
  ? configuredOrigins
  : isProduction
    ? []
    : ['http://localhost:5173', 'http://127.0.0.1:5173'];

const validateProductionEnvironment = () => {
  if (!isProduction) return;

  const required = [
    ['JWT_SECRET', process.env.JWT_SECRET],
    ['CLIENT_URL', process.env.CLIENT_URL],
    ['SMTP_USER', process.env.SMTP_USER],
    ['SMTP_APP_PASSWORD', process.env.SMTP_APP_PASSWORD],
  ];
  const missing = required.filter(([, value]) => !value?.trim()).map(([name]) => name);

  if (missing.length) {
    throw new Error(`Missing required production environment variables: ${missing.join(', ')}`);
  }

  if (process.env.JWT_SECRET.length < 32) {
    throw new Error('JWT_SECRET must be at least 32 characters in production.');
  }

  if (!allowedOrigins.length) {
    throw new Error('Set CLIENT_URL to the public website origin in production.');
  }
};

validateProductionEnvironment();
app.disable('x-powered-by');

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    credentials: true,
  }),
);
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

app.get('/', (_req, res) => {
  res.json({ success: true, message: 'NovaMind API is running' });
});

app.get('/api/health', (_req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;
  res.status(databaseConnected ? 200 : 503).json({
    success: databaseConnected,
    service: 'NovaMind API',
    database: databaseConnected ? 'connected' : 'disconnected',
  });
});

app.use('/api/contact', contactRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/auth', authRoutes);
app.use(notFound);
app.use(errorHandler);

const startServer = async () => {
  await connectDB();

  const server = app.listen(port, '0.0.0.0', () => {
    console.log(`NovaMind backend listening on port ${port}`);
  });

  const shutdown = (signal) => {
    console.log(`${signal} received; shutting down NovaMind backend.`);
    server.close(async () => {
      await mongoose.disconnect();
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 10000).unref();
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
};

startServer().catch((error) => {
  console.error(`NovaMind backend startup failed: ${error.message}`);
  process.exitCode = 1;
});
