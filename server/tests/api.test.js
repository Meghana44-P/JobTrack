const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/app');
const Application = require('../src/models/Application');

let mongod;
beforeAll(async () => { mongod = await MongoMemoryServer.create(); await mongoose.connect(mongod.getUri()); });
afterAll(async () => { await mongoose.disconnect(); await mongod.stop(); });
beforeEach(() => Application.deleteMany({}));

const valid = { company: 'Acme', role: 'Intern' };

test('creates an application with defaults', async () => {
  const res = await request(app).post('/api/applications').send(valid);
  expect(res.status).toBe(201);
  expect(res.body.status).toBe('Applied');
  expect(await Application.countDocuments()).toBe(1);
});

test('rejects missing fields and bad link/status', async () => {
  const res = await request(app).post('/api/applications').send({ link: 'ftp://x', status: 'Maybe' });
  expect(res.status).toBe(400);
  expect(res.body.details.length).toBe(4);
});

test('lists with status filter and search; rejects bad filter', async () => {
  await Application.create([{ ...valid }, { company: 'Beta', role: 'Dev', status: 'Offer' }]);
  expect((await request(app).get('/api/applications?status=Offer')).body).toHaveLength(1);
  expect((await request(app).get('/api/applications?q=acm')).body).toHaveLength(1);
  expect((await request(app).get('/api/applications?q=(')).status).toBe(200);
  expect((await request(app).get('/api/applications?status=Nope')).status).toBe(400);
});

test('updates, validates updates, and 404s unknown ids', async () => {
  const { _id } = await Application.create(valid);
  const ok = await request(app).put(`/api/applications/${_id}`).send({ status: 'Interview' });
  expect(ok.body.status).toBe('Interview');
  expect((await request(app).put(`/api/applications/${_id}`).send({ status: 'Bad' })).status).toBe(400);
  expect((await request(app).put(`/api/applications/${new mongoose.Types.ObjectId()}`).send({ role: 'x' })).status).toBe(404);
  expect((await request(app).put('/api/applications/not-an-id').send({})).status).toBe(400);
});

test('deletes and reports stats', async () => {
  const { _id } = await Application.create(valid);
  await Application.create({ ...valid, status: 'Offer' });
  const stats = await request(app).get('/api/applications/stats');
  expect(stats.body).toMatchObject({ Applied: 1, Offer: 1, total: 2 });
  expect((await request(app).delete(`/api/applications/${_id}`)).status).toBe(204);
  expect((await request(app).delete(`/api/applications/${_id}`)).status).toBe(404);
});
