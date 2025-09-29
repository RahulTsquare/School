const express = require('express');
const router = express.Router();
const classCtrl = require('../controller/classCtrl');

// POST - Create Class
router.post('/insert', classCtrl.createClass);

// GET - All Classes
router.get('/', classCtrl.getAllClasses);

// GET - Single Class
router.get('/:id', classCtrl.getClassById);

// PUT - Update class
router.put('/:id', classCtrl.updateClass);

// DELETE - Delete Class
router.delete('/:id', classCtrl.deleteClass);

module.exports = router;