const express = require('express');
const router = express.Router();
const Registration = require('../models/Registration');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// POST /api/register
router.post('/register', async (req, res) => {
  const { name, email } = req.body;

  if (!name || name.length < 2 || name.length > 50) {
    return res.status(400).json({ error: 'Tên không hợp lệ (2-50 ký tự)' });
  }
  if (!email || !EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'Email không hợp lệ' });
  }

  try {
    const reg = new Registration({ name: name.trim(), email: email.trim().toLowerCase() });
    await reg.save();
    return res.status(201).json({ message: 'Đăng ký thành công' });
  } catch (err) {
    console.error('Error saving registration:', err);
    return res.status(500).json({ error: 'Có lỗi xảy ra, vui lòng thử lại sau' });
  }
});

// GET /api/registrations?page=1&limit=10
router.get('/registrations', async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 10));

  try {
    const total = await Registration.countDocuments();
    const items = await Registration.find()
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    return res.json({ page, limit, total, items });
  } catch (err) {
    console.error('Error fetching registrations:', err);
    return res.status(500).json({ error: 'Có lỗi xảy ra, vui lòng thử lại sau' });
  }
});

module.exports = router;
