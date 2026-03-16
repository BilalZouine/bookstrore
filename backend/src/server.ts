import express, { type Express, type Request, type Response } from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

import router from './http/routes/index.js';
import { config } from 'dotenv';

config();
const app: Express = express();

app.use(cors());

const port: number = 9000;
const host: string = '0.0.0.0';

const db_url = process.env.MONGO_URL || '';


try {
    await mongoose.connect(db_url);
    console.log("✅ Mongo connected");
} catch (error) {
    console.log(error);
}



app.use(express.json());

app.get('/', router.get('/', (_req: Request, res: Response): void => {
    return res.status(301).redirect("/api/books");
}))

app.use('/api', router)



app.listen(port, host, () => {
    console.log(`- Local     http://localhost:${port}`);

})




