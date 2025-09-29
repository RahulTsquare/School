const staffService = require('../service/staffService');

// CREATE
async function createStaff(req, res, next) {
  try {
    const staff = await staffService.createStaff(req.body);
    res.status(201).json({
      status: 'Success',
      message: 'Student registered successfully',
      staffId: staff.id
    });
  } catch (err) {
    next(err);
  }
}

// READ ALL
async function getAllStaffs(req, res, next) {
  try {
    const staffs = await staffService.getAllStaffs();
    res.status(200).json({ status: 'Success', data: staffs });
  } catch (err) {
    next(err);
  }
}

// READ ONE
async function getStaffById(req, res, next) {
  try {
    const id = req.params.id;
    const staff = await staffService.getStaffById(id);
    if (!staff) {
      return res.status(404).json({ message: 'Staff not found' });
    }
    res.status(200).json({ status: 'Success', data: staff });
  } catch (err) {
    next(err);
  }
}

// UPDATE
async function updateStaff(req, res, next) {
  try {
    const id = req.params.id;
    const result = await staffService.updateStaff(id, req.body);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Staff not found' });
    }
    res.status(200).json({ status: 'Success', message: 'Staff updated successfully' });
  } catch (err) {
    next(err);
  }
}

// DELETE
async function deleteStaff(req, res, next) {
  try {
    const id = req.params.id;
    const result = await staffService.deleteStaff(id);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.status(200).json({ status: 'Success', message: 'Staff deleted successfully' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createStaff,
  getAllStaffs,
  getStaffById,
  updateStaff,
  deleteStaff
};