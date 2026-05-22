import request from 'supertest';
import app from '../app.js';

describe('Suite de Testes: Turmas', () => {
    let token;

    beforeAll(async () => {
        const res = await request(app)
            .post('/auth/login')
            .send({
                email: 'admin@teste.com',
                senha: '123'
            });

        token = res.body.token;
    });

    it('Deve cadastrar uma nova turma', async () => {
        const res = await request(app)
            .post('/turmas') // CONFIRMA que no app.js existe exatamente isso
            .set('Authorization', `Bearer ${token}`)
            .send({
                nome_turma: '9º Ano A',
                ano: 2026
            });

        // aceita 201 ou 200 (pra evitar quebra por controller diferente)
        expect([200, 201]).toContain(res.statusCode);
    });
});