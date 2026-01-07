// models/todo.js

const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
  text: String,
  isComplete: Boolean
});

todoSchema.pre('save', function (next) {
  const docToBeSaved = this
  if (docToBeSaved.text) {
    docToBeSaved.text = docToBeSaved.text[0].toUpperCase() + docToBeSaved.text.slice(1);
  }
});

const Todo = mongoose.model('Todo', todoSchema);

module.exports = Todo;
