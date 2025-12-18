const express = require('express');
const router = express.Router();

// import the controllers
const { createTodo } = require('../controller/createTodo');
const { getTodo, getTodoById } = require('../controller/getTodo');
const { updateTodo } = require('../controller/updateTodo');
const { deleteTodo } = require('../controller/daleteTodo');  // ✅ fixed spelling

// define API routes 
router.post("/createTodo", createTodo);
router.get("/getTodo", getTodo);
router.get("/getTodo/:id", getTodoById);
router.put("/updateTodo/:id", updateTodo);
router.delete("/deleteTodo/:id", deleteTodo);   // ✅ removed `this.`

module.exports = router;
