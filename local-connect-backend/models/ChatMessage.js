const mongoose = require('mongoose');

const AttachmentSchema = new mongoose.Schema({
  kind: { type: String, enum: ['image', 'audio', 'file'] },
  dataUrl: String,
  name: String,
  size: Number,
  mimeType: String,
}, { _id: false });

const ChatMessageSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  text: { type: String },
  type: { type: String, enum: ['text', 'audio', 'image', 'file'], default: 'text' },
  audioLength: { type: String },
  attachment: { type: AttachmentSchema, default: null },
  fromAdmin: { type: Boolean, default: false },
  read: { type: Boolean, default: false },
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ChatMessage', ChatMessageSchema);
