const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Profile = require('../models/Profile');

// ── Multer config for image uploads ──
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {
  const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
  if (allowed.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only JPEG, PNG, WebP, and GIF images are allowed'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB max
});

// ── GET /api/profiles ──
router.get('/', async (req, res) => {
  try {
    const profiles = await Profile.find().sort({ createdAt: -1 });
    res.json(profiles);
  } catch (err) {
    console.error('Error fetching profiles:', err);
    res.status(500).json({ error: 'Failed to fetch profiles' });
  }
});

// ── POST /api/profiles ──
router.post('/', upload.single('profilePic'), async (req, res) => {
  try {
    const { name, instagram, snapchat } = req.body;

    if (!name || !instagram || !snapchat) {
      return res.status(400).json({ error: 'Name, Instagram ID, and Snapchat ID are required' });
    }

    const profileData = {
      name: name.trim(),
      instagram: instagram.trim().replace(/^@/, ''),
      snapchat: snapchat.trim().replace(/^@/, ''),
    };

    if (req.file) {
      profileData.profilePic = req.file.filename;
    }

    const profile = await Profile.create(profileData);

    // Emit real-time event via Socket.io
    const io = req.app.get('io');
    if (io) {
      io.emit('newProfile', profile);
    }

    res.status(201).json(profile);
  } catch (err) {
    console.error('Error creating profile:', err);
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ error: messages.join(', ') });
    }
    res.status(500).json({ error: 'Failed to create profile' });
  }
});

module.exports = router;
