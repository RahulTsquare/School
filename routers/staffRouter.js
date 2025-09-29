const express = require('express');
const router = express.Router();
const staffCtrl = require('../controller/staffCtrl');

// POST - Create Staff
router.post('/insert', staffCtrl.createStaff);

// GET - All Staff
router.get('/', staffCtrl.getAllStaffs);

// GET - Single Staff
router.get('/:id', staffCtrl.getStaffById);

// PUT - Update Staff
router.put('/:id', staffCtrl.updateStaff);

// DELETE - Delete Staff
router.delete('/:id', staffCtrl.deleteStaff);

module.exports = router;