const ChatMessage = require('../models/ChatMessage');
const User = require('../models/User');

// User sends a message (from authenticated user)
exports.sendMessage = async (req, res) => {
  try {
    const { text, type, audioLength, attachment, userId: bodyUserId, fromAdmin } = req.body;

    // If admin is replying, use bodyUserId (target user). Otherwise use authed user's id.
    let userId;
    let isFromAdmin = false;
    if (req.user && req.user.role === 'admin' && bodyUserId) {
      userId = bodyUserId;
      isFromAdmin = true;
    } else if (req.user) {
      userId = String(req.user._id);
    } else if (bodyUserId) {
      userId = bodyUserId;
      isFromAdmin = !!fromAdmin;
    } else {
      return res.status(400).json({ message: 'userId required' });
    }

    // Cap attachment size at ~8MB (base64-decoded) to avoid blowing up the DB
    if (attachment && attachment.dataUrl) {
      const approxBytes = Math.ceil((attachment.dataUrl.length - (attachment.dataUrl.indexOf(',') + 1)) * 0.75);
      if (approxBytes > 8 * 1024 * 1024) {
        return res.status(413).json({ message: 'Attachment too large. Max 8 MB.' });
      }
    }

    const message = new ChatMessage({
      userId,
      text,
      type: type || (attachment?.kind ? attachment.kind : 'text'),
      audioLength,
      attachment: attachment || null,
      fromAdmin: isFromAdmin,
      read: false,
    });
    await message.save();
    res.status(201).json(message);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get messages for a specific user (authed user can see their own; admin can see any)
exports.getMessages = async (req, res) => {
  try {
    const targetUserId = req.params.userId || req.query.userId;
    if (!targetUserId) return res.status(400).json({ message: 'userId required' });

    // Authorization
    if (req.user.role !== 'admin' && String(req.user._id) !== String(targetUserId)) {
      return res.status(403).json({ message: 'Not allowed to read other users\' messages' });
    }

    const messages = await ChatMessage.find({ userId: targetUserId }).sort({ timestamp: 1 });

    // Mark messages as read when fetched by the recipient
    const markFilter = req.user.role === 'admin'
      ? { userId: targetUserId, fromAdmin: false, read: false }
      : { userId: targetUserId, fromAdmin: true, read: false };
    await ChatMessage.updateMany(markFilter, { $set: { read: true } });

    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Admin: list all conversations (one per distinct userId) with last message + unread count
exports.listConversations = async (req, res) => {
  try {
    const convos = await ChatMessage.aggregate([
      { $sort: { timestamp: -1 } },
      {
        $group: {
          _id: '$userId',
          lastMessage: { $first: '$text' },
          lastType: { $first: '$type' },
          lastFromAdmin: { $first: '$fromAdmin' },
          lastTimestamp: { $first: '$timestamp' },
          unread: {
            $sum: { $cond: [{ $and: [{ $eq: ['$fromAdmin', false] }, { $eq: ['$read', false] }] }, 1, 0] }
          },
          total: { $sum: 1 },
        }
      },
      { $sort: { lastTimestamp: -1 } },
    ]);

    // Enrich with user info where possible
    const userIds = convos.map(c => c._id).filter(id => id && id.length === 24);
    let usersById = {};
    if (userIds.length) {
      const users = await User.find({ _id: { $in: userIds } }, 'fullName email phoneNumber');
      usersById = Object.fromEntries(users.map(u => [String(u._id), u]));
    }

    res.json(convos.map(c => ({
      userId: c._id,
      lastMessage: c.lastMessage,
      lastType: c.lastType,
      lastFromAdmin: c.lastFromAdmin,
      lastTimestamp: c.lastTimestamp,
      unread: c.unread,
      total: c.total,
      user: usersById[c._id] || null,
    })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
