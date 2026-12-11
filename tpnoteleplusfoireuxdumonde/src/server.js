import express from 'express';
import {connectDB} from "./config/db.js";
import {getRedis} from './config/redis.js';
import routes from './routes/index.js';
import {registerUser} from './controllers/authController.js';

try {
    process.loadEnvFile();
} catch (e) {
  if (e.code !== 'ENOENT') {
    throw e;
  }
}

const port = process.env.PORT || 1236;

const app = express();
app.use(express.json());

app.use('/api', routes);

app.use(express.static('src/static'));

async function start() {
    await connectDB();
    const redis = getRedis();
    await redis.connect();
    const username = process.env.TEST_USERNAME || 'exam';
    const password = process.env.TEST_PASSWORD || 'exam123';
    await registerUser(username, password);

    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });

}

start().catch(e => {
    console.error(e); process.exit(1)
});
