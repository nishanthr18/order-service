import express from "express";
import { orderRoutes } from "./routes/orders.route.js";

export const runApp = () => {
    const app = express();
    app.use(express.json());

    app.use('/api', orderRoutes)

    return app;
};