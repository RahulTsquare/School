const db = require('../service/dbService');

// CREATE
async function createStudent(data) {
  const {
  student_name, roll_no, 
   class_name
} = data;

const sql = `
  INSERT INTO student_details (
    student_name, roll_no, class_name
  ) VALUES (?, ?, ?)
`;

 const result = await db.query(sql, [
  student_name, roll_no, class_name
]);

  return { id: result.insertId };
}

// READ ALL
async function getAllStudents() {
  const sql = 'SELECT * FROM student_details';
  return await db.query(sql);
}

// READ ONE
async function getStudentById(id) {
  const sql = 'SELECT * FROM student_details WHERE id = ?';
  const result = await db.query(sql, [id]);
  return result[0]; // single object
}

// UPDATE
async function updateStudent(id, data) {
  const {
    student_name, roll_no, class_name
  } = data;

  const sql = `
    UPDATE student_details SET
      student_name = ?, roll_no = ?,  class_name = ?
    WHERE id = ?
  `;

  const result = await db.query(sql, [
    student_name, roll_no, class_name,
    id
  ]);

  return result;
}

// DELETE (Soft delete)
async function deleteStudent(id) {
  const sql = 'DELETE FROM student_details WHERE id = ?';
  const result = await db.query(sql, [id]);
  return result;
}

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent
};