const mongoose = require('mongoose');
const postSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required'], minlength: [3, 'Title min 3 chars'], maxlength: 200, trim: true },
  content: { type: String, required: [true, 'Content is required'], minlength: [10, 'Content min 10 chars'] },
  author: { type: String, required: [true, 'Author is required'] },
  likes: { type: Number, default: 0 },
  published: { type: Boolean, default: true }
}, { timestamps: true });
module.exports = mongoose.model('Post', postSchema);
