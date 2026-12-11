import { createClient } from 'redis';

let client;

export function getRedis() {
  if (!client) {
    client = createClient({ url: process.env.REDIS_URL });

    client.on('connect', () => console.log('Connected to Redis'));
    client.on('error', (err) => console.error('Redis error:', err));    
  }

  return client;
}


