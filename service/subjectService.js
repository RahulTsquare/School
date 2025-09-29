const db = require('../service/dbService');

// CREATE
async function createSubject(data) {
  const {
  subject_name, mark
} = data;

const sql = `
  INSERT INTO subject_details (
    subject_name, mark
  ) VALUES (?, ?)
`;

 const result = await db.query(sql, [
  subject_name, mark
]);

  return { id: result.insertId };
}

// READ ALL
async function getAllSubjects() {
  const sql = 'SELECT * FROM subject_details';
  return await db.query(sql);
}

// READ ONE
async function getSubjectById(id) {
  const sql = 'SELECT * FROM subject_details WHERE id = ?';
  const result = await db.query(sql, [id]);
  return result[0]; // single object
}

// UPDATE
async function updateSubject(id, data) {
  const {
    subject_name, mark
  } = data;

  const sql = `
    UPDATE staff_details SET
      subject_name = ?, mark = ?,
    WHERE id = ?
  `;

  const result = await db.query(sql, [
    subject_name, mark,
    id
  ]);

  return result;
}

// DELETE (Soft delete)
async function deleteSubject(id) {
  const sql = 'DELETE FROM subject_details WHERE id = ?';
  const result = await db.query(sql, [id]);
  return result;
}

module.exports = {
  createSubject,
  getAllSubjects,
  getSubjectById,
  updateSubject,
  deleteSubject
};