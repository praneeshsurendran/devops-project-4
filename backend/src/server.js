import dotenv from 'dotenv';
dotenv.config({ path: new URL('../../.env', import.meta.url) });
import { createApp } from './app.js';
import { prisma } from './infrastructure/prisma.js';

const port = Number(process.env.PORT ?? 5000);
const server = createApp().listen(port, () => console.log(`Task Deck API listening on ${port}`));

async function shutdown() {
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
