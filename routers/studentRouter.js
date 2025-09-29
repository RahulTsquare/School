const express = require('express');
const router = express.Router();
const studentCtrl = require('../controller/studentCtrl');

// POST - Create Student
router.post('/insert', studentCtrl.createStudent);

// GET - All Students
router.get('/', studentCtrl.getAllStudents);

// GET - Single Student
router.get('/:id', studentCtrl.getStudentById);

// PUT - Update Student
router.put('/:id', studentCtrl.updateStudent);

// DELETE - Delete Student
router.delete('/:id', studentCtrl.deleteStudent);

module.exports = router;