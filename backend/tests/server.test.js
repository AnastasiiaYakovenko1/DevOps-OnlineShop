const request = require('supertest');
const app = require('../src/server');

describe('OnlineShop API Tests', () => {

    test('GET / should return welcome message', async () => {
        const response = await request(app).get('/');

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe('OK');
        expect(response.body.message).toBe('Welcome to OnlineShop API!');
    });

    test('GET /health should return healthy status', async () => {
        const response = await request(app).get('/health');

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe('healthy');
    });

    test('GET /api/products should return three products', async () => {
        const response = await request(app).get('/api/products');

        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveLength(3);
        expect(response.body[0].name).toBe('Laptop');
    });

});
