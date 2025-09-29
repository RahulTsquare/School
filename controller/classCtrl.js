const classService = require('../service/classService');

// CREATE
async function createClass(req, res, next) {
  try {
    const result = await classService.createClass(req.body);
    res.status(201).json({
      status: 'Success',
      message: 'Class Added successfully',
      classId: result.id
    });
  } catch (err) {
    next(err);
  }
}

// READ ALL
async function getAllClasses(req, res, next) {
  try {
    const classes = await classService.getAllClasses();
    res.status(200).json({ status: 'Success', data: classes });
  } catch (err) {
    next(err);
  }
}

// READ ONE
async function getClassById(req, res, next) {
  try {
    const id = req.params.id;
    const result = await classService.getClassById(id);
    if (!result) {
      return res.status(404).json({ message: 'Class not found' });
    }
    res.status(200).json({ status: 'Success', data: result });
  } catch (err) {
    next(err);
  }
}

// UPDATE
async function updateClass(req, res, next) {
  try {
    const id = req.params.id;
    const result = await classService.updateClass(id, req.body);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Class not found' });
    }
    res.status(200).json({ status: 'Success', message: 'Class updated successfully' });
  } catch (err) {
    next(err);
  }
}

// DELETE
async function deleteClass(req, res, next) {
  try {
    const id = req.params.id;
    const result = await staffService.deleteClass(id);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Class not found' });
    }
    res.status(200).json({ status: 'Success', message: 'Class deleted successfully' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createClass,
  getAllClasses,
  getClassById,
  updateClass,
  deleteClass
};