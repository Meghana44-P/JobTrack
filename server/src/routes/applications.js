const router = require('express').Router();
const Application = require('../models/Application');
const { STATUSES } = Application;

const FIELDS = ['company', 'role', 'status', 'location', 'link', 'notes', 'appliedOn'];
const pick = (body = {}) => Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);

router.get('/', wrap(async (req, res) => {
  const { status, q } = req.query;
  const filter = {};
  if (status) {
    if (!STATUSES.includes(status)) return res.status(400).json({ error: 'Invalid status filter' });
    filter.status = status;
  }
  if (q) {
    const rx = new RegExp(escapeRegex(String(q)), 'i');
    filter.$or = [{ company: rx }, { role: rx }];
  }
  res.json(await Application.find(filter).sort({ appliedOn: -1, createdAt: -1 }));
}));

router.get('/stats', wrap(async (req, res) => {
  const rows = await Application.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
  const stats = Object.fromEntries(STATUSES.map((s) => [s, 0]));
  rows.forEach((r) => { stats[r._id] = r.count; });
  stats.total = Object.values(stats).reduce((a, b) => a + b, 0);
  res.json(stats);
}));

router.post('/', wrap(async (req, res) => {
  res.status(201).json(await Application.create(pick(req.body)));
}));

router.put('/:id', wrap(async (req, res) => {
  const doc = await Application.findByIdAndUpdate(req.params.id, pick(req.body), { new: true, runValidators: true });
  if (!doc) return res.status(404).json({ error: 'Application not found' });
  res.json(doc);
}));

router.delete('/:id', wrap(async (req, res) => {
  const doc = await Application.findByIdAndDelete(req.params.id);
  if (!doc) return res.status(404).json({ error: 'Application not found' });
  res.status(204).end();
}));

module.exports = router;
