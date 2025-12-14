// ===== index.js =====

import express from 'express';
import { createServer } from 'http';
import cors from 'cors';
import { setupSocket } from './socket.js';

const app = express();
const server = createServer(app);

app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true
}));
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

setupSocket(server);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`الخادم يعمل على المنفذ ${PORT}`);
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`المنفذ ${PORT} مستخدم بالفعل. يرجى إيقاف العملية الأخرى أو استخدام منفذ آخر.`);
    console.error(`يمكنك تعيين منفذ مختلف باستخدام: PORT=3001 node index.js`);
    process.exit(1);
  } else {
    console.error('خطأ في بدء الخادم:', err);
    process.exit(1);
  }
});

