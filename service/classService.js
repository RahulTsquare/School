const db = require('../service/dbService');

// CREATE
async function createClass(data) {
  const {
  class_name, staff_id
} = data;

const sql = `
  INSERT INTO class_details (
    class_name, staff_id
  ) VALUES (?, ?)
`;

 const result = await db.query(sql, [
  class_name, staff_id
]);

  return { id: result.insertId };
}

// READ ALL
async function getAllClasses() {
  const sql = 'SELECT * FROM class_details';
  return await db.query(sql);
}

// READ ONE
async function getClassById(id) {
  const sql = 'SELECT * FROM class_details WHERE id = ?';
  const result = await db.query(sql, [id]);
  return result[0]; // single object
}

// UPDATE
async function updateClass(id, data) {
  const {
    class_name, staff_id
  } = data;

  const sql = `
    UPDATE class_details SET
      class_name = ?, staff_id = ?,
    WHERE id = ?
  `;

  const result = await db.query(sql, [
    class_name, staff_id,
    id
  ]);

  return result;
}

// DELETE (Soft delete)
async function deleteClass(id) {
  const sql = 'DELETE FROM class_details WHERE id = ?';
  const result = await db.query(sql, [id]);
  return result;
}

module.exports = {
  createClass,
  getAllClasses,
  getClassById,
  updateClass,
  deleteClass
};