const express = require('express');
const router = express.Router();
const subjectCtrl = require('../controller/subjectCtrl');

// POST - Create Subject
router.post('/insert', subjectCtrl.createSubject);

// GET - All Subjects
router.get('/', subjectCtrl.getAllSubjects);

// GET - Single Subject
router.get('/:id', subjectCtrl.getSubjectById);

// PUT - Update Subject
router.put('/:id', subjectCtrl.updateSubject);

// DELETE - Delete Subject
router.delete('/:id', subjectCtrl.deleteSubject);

module.exports = router;