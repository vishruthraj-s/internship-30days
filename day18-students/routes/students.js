const express = require('express');
const router = express.Router();

const studentController = require('../controllers/studentController');

// GET all students
router.get('/', studentController.getAll);

// GET student by ID
router.get('/:id', studentController.getById);

// CREATE student
router.post('/', studentController.create);

// UPDATE student
router.put('/:id', studentController.update);

// DELETE student
router.delete('/:id', studentController.remove);

module.exports = router;