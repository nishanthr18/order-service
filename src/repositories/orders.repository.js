import { pool } from '../config/db.js';

export const insertIntoOrdersTable = async (userId) => {
    const result = await pool.query(`INSERT INTO orders(user_id)VALUES($1) RETURNING id, user_id`, [userId]);
    return result.rows[0]
};

export const insertIntoOrderItems = async (
    orderId,
    productId,
    quantity
) => {
    const result = await pool.query(
        `
        INSERT INTO order_items (order_id, product_id, quantity)
        VALUES ($1, $2, $3)
        RETURNING id, order_id, product_id, quantity
        `,
        [orderId, productId, quantity]
    );

    return result.rows[0];
};

export const getAllOrdeIdsFromDB = async (userId) => {
    const result = await pool.query(`SELECT * orders WHERE user_id = $1`, [userId]);
    return result.rows;
};

export const getAllOrdersFromDB = async (orderId) => {
    const result = await pool.query(`SELECT product_id FROM order_items WHERE order_id = $1`, [orderId]);
    return result.rows;
}