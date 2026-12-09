const express = require('express');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to OnlineShop API!',
        status: 'OK'
    });
});

app.get('/health', (req, res) => {
    res.json({ status: 'healthy' });
});

app.get('/api/products', (req, res) => {
    res.json([
        { id: 1, name: 'Laptop', price: 25000 },
        { id: 2, name: 'Smartphone', price: 15000 },
        { id: 3, name: 'Headphones', price: 2500 }
    ]);
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`OnlineShop API running on port ${PORT}`);
    });
}

module.exports = app;
