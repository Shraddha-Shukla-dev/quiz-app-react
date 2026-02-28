// routes/routes.js

const express = require('express');
const router = express.Router(); 
// Import the controller functions
const quizController = require("../Controller/quizController/quizController")

// Define all GET, POST, PUT, DELETE methods

// GET /api/users/
router.get('/htmlquiz', quizController.getQuestions);
router.get('/htmllevel2quiz',quizController.getQuestions);
router.get('/htmllevel3quiz',quizController.getQuestions);
router.get('/cssquiz',quizController.getQuestions);
router.get('/csslevel2quiz',quizController.getQuestions);
router.get('/csslevel2quiz',quizController.getQuestions);

// Route to handle compare answers
// router.post('/compareanswer', quizController.compareAnswer);
router.post('/compareanswer',quizController.compareAnswer)

// POST /api/users/
// router.post('/', userController.createUser);

// You can chain methods for the same path
// router.route('/:id')
//     .get(userController.getUserById)     // GET /api/users/:id
    // .put(userController.updateUser)      // PUT /api/users/:id
    // .delete(userController.deleteUser);  // DELETE /api/users/:id

module.exports = router;