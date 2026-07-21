import {
    getAllOrdeIdsFromDB,
    insertIntoOrdersTable,
    getAllOrdersFromDB,
    insertIntoOrderItems
} from "../repositories/orders.repository.js";
import { users_db_endpoint, products_db_endpoint } from "../config/constant.js";

export const orderService = async (userId, products) => {
    if (!userId) {
        return;
    };

    const user = await (await fetch(users_db_endpoint)).json();

    if (!user) {
        return;
    }

    const {id} = await insertIntoOrdersTable(userId);

    const orderItems = await orderItemService(id, products);


    return {
        orderId: id,
        items: orderItems
    };
};

export const orderItemService = async (orderId, items) => {
    if (!orderId || !items?.length) {
        return;
    }

    const insertedItems = [];

    for (const item of items) {
        const orderItem = await insertIntoOrderItems(
            orderId,
            item.id,
            item.quantity
        );

        insertedItems.push(orderItem);
    }

    return insertedItems;
};

export const getAllOrderIdService = async (userId) => {
    const orderIds = await getAllOrdeIdsFromDB(userId);
    return orderIds;
};

export const getAllOrderService = async (orderId) => {
    const productIds = await getAllOrdersFromDB(orderId);

    const items = []

    for( const {product_id} of productIds){
        const item = await (await fetch(`${products_db_endpoint}/${product_id}`)).json();
        items.push(item);
    };

    return items;
}