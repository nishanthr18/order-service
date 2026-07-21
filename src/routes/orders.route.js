import {Router} from 'express';
import { getAllOrderService, orderService } from '../services/orders.services.js';

export const orderRoutes = Router();
const mockuserId = 'ef0bbddc-6dde-44c6-8586-83150d89918b';

orderRoutes.post('/order', async(req, res) => {
    const {products, userId} = req.body;

    const response = await orderService(userId ?? mockuserId, products);

    res.status(201).json({
        message: 'order created',
        order: response
    })
})

orderRoutes.get('/orders/:orderId', async(req, res) => {
    const {orderId} = req.params;

    const orders = await getAllOrderService(orderId);

    res.status(200).json({
        orderItems: orders
    })
})