import express, { Request, Response } from 'express';
import dotenv from 'dotenv';

dotenv.config();

import userRoutes from "./routes/userRoutes.js";
import recordsRoutes from "./routes/recordsRoute.js";

const app = express();

app.use(express.json());

// Mount user routes
app.use('/api/users', userRoutes);

// Mount records routes
app.use('/api/records', recordsRoutes);

// testing home route
app.get('/', (req: Request, res: Response) => {
    res.send('API is running...');
});

export default app;