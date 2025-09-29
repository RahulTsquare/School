const db = require('../service/dbService');

// CREATE
async function createStaff(data) {
  const {
  staff_name, subject
} = data;

const sql = `
  INSERT INTO staff_details (
    staff_name, subject
  ) VALUES (?, ?)
`;

 const result = await db.query(sql, [
  staff_name, subject
]);

  return { id: result.insertId };
}

// READ ALL
async function getAllStaffs() {
  const sql = 'SELECT * FROM staff_details';
  return await db.query(sql);
}

// READ ONE
async function getStaffById(id) {
  const sql = 'SELECT * FROM staff_details WHERE id = ?';
  const result = await db.query(sql, [id]);
  return result[0]; // single object
}

// UPDATE
async function updateStaff(id, data) {
  const {
    staff_name, subject
  } = data;

  const sql = `
    UPDATE staff_details SET
      staff_name = ?, subject = ?,
    WHERE id = ?
  `;

  const result = await db.query(sql, [
    staff_name, subject,
    id
  ]);

  return result;
}

// DELETE (Soft delete)
async function deleteStaff(id) {
  const sql = 'DELETE FROM staff_details WHERE id = ?';
  const result = await db.query(sql, [id]);
  return result;
}

module.exports = {
  createStaff,
  getAllStaffs,
  getStaffById,
  updateStaff,
  deleteStaff
};