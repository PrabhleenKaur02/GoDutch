import express, { Request, Response } from 'express';
import swaggerUi from 'swagger-ui-express';

import { swaggerSpec } from './config/swagger.js';
import dotenv from 'dotenv';

dotenv.config();

import userRoutes from "./routes/userRoutes.js";
import recordsRoutes from "./routes/recordsRoute.js";
import dashboardRoutes from "./routes/dashboardRoute.js";
import { errorHandler } from "./middleware/errorHandlingMiddleware.js"

const app = express();

app.use(express.json());

// Serve Swagger documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));


// Mount user routes
app.use('/api/users', userRoutes);

// Mount records routes
app.use('/api/records', recordsRoutes);

// Mount dashboard routes
app.use('/api/dashboard', dashboardRoutes);

// testing home route
app.get('/', (req: Request, res: Response) => {
    res.send('API is running...');
});

app.use(errorHandler);

export default app;