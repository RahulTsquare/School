const studentService = require('../service/studentService');

// CREATE
async function createStudent(req, res, next) {
  try {
    const student = await studentService.createStudent(req.body);
    res.status(201).json({
      status: 'Success',
      message: 'Student registered successfully',
      studentId: student.id
    });
  } catch (err) {
    next(err);
  }
}

// READ ALL
async function getAllStudents(req, res, next) {
  try {
    const students = await studentService.getAllStudents();
    res.status(200).json({ status: 'Success', data: students });
  } catch (err) {
    next(err);
  }
}

// READ ONE
async function getStudentById(req, res, next) {
  try {
    const id = req.params.id;
    const student = await studentService.getStudentById(id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.status(200).json({ status: 'Success', data: student });
  } catch (err) {
    next(err);
  }
}

// UPDATE
async function updateStudent(req, res, next) {
  try {
    const id = req.params.id;
    const result = await studentService.updateStudent(id, req.body);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.status(200).json({ status: 'Success', message: 'Student updated successfully' });
  } catch (err) {
    next(err);
  }
}

// DELETE
async function deleteStudent(req, res, next) {
  try {
    const id = req.params.id;
    const result = await studentService.deleteStudent(id);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.status(200).json({ status: 'Success', message: 'Student deleted successfully' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent
};