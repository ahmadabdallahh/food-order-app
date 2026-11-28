import fs from 'node:fs/promises';

import bodyParser from 'body-parser';
import express from 'express';
import { Redis } from '@upstash/redis';

const app = express();

app.use(bodyParser.json());
app.use(express.static('public'));

app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    next();
});

const redis = Redis.fromEnv();

async function seedMealsIfNeeded() {
    try {
        const existingMeals = await redis.get('meals');
        if (!existingMeals) {
            const mealsRaw = await fs.readFile('./data/available-meals.json', 'utf8');
            const meals = JSON.parse(mealsRaw);
            await redis.set('meals', meals);
        }
    } catch (err) {
        console.error('Failed seeding meals to Redis:', err);
    }
}

seedMealsIfNeeded();

app.get('/meals', async (req, res) => {
    try {
        const meals = await redis.get('meals');
        res.json(meals || []);
    } catch (err) {
        res.status(500).json({ message: 'Failed fetching meals.' });
    }
});

app.post('/orders', async (req, res) => {
    const orderData = req.body.order;

    if (!orderData || !orderData.items || orderData.items.length === 0) {
        return res
            .status(400)
            .json({ message: 'Missing data.' });
    }

    if (
        !orderData.customer ||
        !orderData.customer.email ||
        !orderData.customer.email.includes('@') ||
        !orderData.customer.name ||
        orderData.customer.name.trim() === '' ||
        !orderData.customer.street ||
        orderData.customer.street.trim() === '' ||
        !orderData.customer['postal-code'] ||
        orderData.customer['postal-code'].trim() === '' ||
        !orderData.customer.city ||
        orderData.customer.city.trim() === ''
    ) {
        return res.status(400).json({
            message:
                'Missing data: Email, name, street, postal code or city is missing.',
        });
    }

    const newOrder = {
        ...orderData,
        id: (Math.random() * 1000).toString(),
    };

    try {
        let allOrders = (await redis.get('orders')) || [];
        if (!Array.isArray(allOrders)) {
            allOrders = [];
        }
        allOrders.push(newOrder);
        await redis.set('orders', allOrders);
        res.status(201).json({ message: 'Order created!' });
    } catch (err) {
        res.status(500).json({ message: 'Failed saving order.' });
    }
});

app.get('/orders', async (req, res) => {
    try {
        const allOrders = (await redis.get('orders')) || [];
        res.json(allOrders);
    } catch (err) {
        res.status(500).json({ message: 'Failed fetching orders.' });
    }
});

app.use((req, res) => {
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }

    res.status(404).json({ message: 'Not found' });
});

if (process.env.NODE_ENV !== 'production') {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

export default app;
