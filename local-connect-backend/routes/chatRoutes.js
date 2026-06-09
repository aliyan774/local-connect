const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const ChatMessage = require('../models/ChatMessage');

// Send a message (user OR admin reply)
router.post('/send', auth, chatController.sendMessage);

// Authed user: get their own thread
router.get('/me', auth, (req, res, next) => {
  req.params.userId = String(req.user._id);
  return chatController.getMessages(req, res, next);
});

// Authed user: count of unread admin messages to them (without marking as read)
router.get('/unread-count', auth, async (req, res) => {
  try {
    const count = await ChatMessage.countDocuments({
      userId: String(req.user._id),
      fromAdmin: true,
      read: false,
    });
    res.json({ count });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: list all conversations
router.get('/conversations', auth, admin, chatController.listConversations);

// Admin: get messages for a specific userId
router.get('/messages/:userId', auth, chatController.getMessages);

// Admin: React-Admin style list of all messages
router.get('/messages', auth, admin, async (req, res) => {
  try {
    const filter = req.query.filter ? JSON.parse(req.query.filter) : {};
    const range = req.query.range ? JSON.parse(req.query.range) : [0, 9];
    const sort = req.query.sort ? JSON.parse(req.query.sort) : ['_id', 'ASC'];
    const sortField = sort[0];
    const sortOrder = sort[1] === 'ASC' ? 1 : -1;
    const skip = range[0];
    const limit = range[1] - range[0] + 1;
    const total = await ChatMessage.countDocuments(filter);
    const messages = await ChatMessage.find(filter)
      .sort({ [sortField]: sortOrder })
      .skip(skip)
      .limit(limit);
    res.set('Content-Range', `chat/messages ${skip}-${skip + messages.length - 1}/${total}`);
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
