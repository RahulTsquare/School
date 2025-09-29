const subjectService = require('../service/subjectService');

// CREATE
async function createSubject(req, res, next) {
  try {
    const subject = await subjectService.createSubject(req.body);
    res.status(201).json({
      status: 'Success',
      message: 'Subject added successfully',
      subjectId: subject.id
    });
  } catch (err) {
    next(err);
  }
}

// READ ALL
async function getAllSubjects(req, res, next) {
  try {
    const subjects = await subjectService.getAllSubjects();
    res.status(200).json({ status: 'Success', data: subjects });
  } catch (err) {
    next(err);
  }
}

// READ ONE
async function getSubjectById(req, res, next) {
  try {
    const id = req.params.id;
    const subject = await subjectService.getSubjectById(id);
    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }
    res.status(200).json({ status: 'Success', data: subject });
  } catch (err) {
    next(err);
  }
}

// UPDATE
async function updateSubject(req, res, next) {
  try {
    const id = req.params.id;
    const result = await subjectService.updateSubject(id, req.body);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Subject not found' });
    }
    res.status(200).json({ status: 'Success', message: 'Subject updated successfully' });
  } catch (err) {
    next(err);
  }
}

// DELETE
async function deleteSubject(req, res, next) {
  try {
    const id = req.params.id;
    const result = await subjectService.deleteSubject(id);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Subject not found' });
    }
    res.status(200).json({ status: 'Success', message: 'Subject deleted successfully' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createSubject,
  getAllSubjects,
  getSubjectById,
  updateSubject,
  deleteSubject
};