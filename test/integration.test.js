const request = require('supertest');
const service1 = require('../src/service1');
const service2 = require('../src/service2');

describe('Интеграционные тесты', () => {
    let server1, server2;
    
    beforeAll((done) => {
        server1 = service1.listen(3000, () => {
            server2 = service2.listen(3001, done);
        });
    });
    
    afterAll((done) => {
        server1.close(() => {
            server2.close(done);
        });
    });
    
    test('Сервис 1 отвечает корректно', async () => {
        const response = await request(service1).get('/');
        expect(response.status).toBe(200);
        expect(response.text).toBe('Hello from Service 1!');
    });
    
    test('Сервис 2 отвечает корректно', async () => {
        const response = await request(service2).get('/');
        expect(response.status).toBe(200);
        expect(response.text).toBe('Hello from Service 2!');
    });
    
    test('Оба сервиса работают одновременно', async () => {
        // Тестируем оба сервиса последовательно
        const response1 = await request(service1).get('/');
        const response2 = await request(service2).get('/');
        
        expect(response1.status).toBe(200);
        expect(response2.status).toBe(200);
        
        console.log('Интеграционный тест пройден: оба сервиса отвечают корректно');
    });
});

