const db = require('../config/database');

const getByProfile = async (req, res, next) => {
  try {
    const { rows } = await db.query(
      'SELECT * FROM education WHERE profile_id=$1 ORDER BY start_date DESC',
      [req.params.profileId]
    );
    res.json(rows);
  } catch (err) { next(err); }
};

const getById = async (req, res, next) => {
  try {
    const { rows } = await db.query('SELECT * FROM education WHERE id=$1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Education not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
};

const create = async (req, res, next) => {
  try {
    const { institution, degree, field, start_date, end_date, is_current, description } = req.body;
    const { rows } = await db.query(
      `INSERT INTO education (profile_id,institution,degree,field,start_date,end_date,is_current,description)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
      [req.params.profileId, institution, degree, field, start_date, end_date || null, is_current || false, description]
    );
    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
};

const update = async (req, res, next) => {
  try {
    const { institution, degree, field, start_date, end_date, is_current, description } = req.body;
    const { rows } = await db.query(
      `UPDATE education SET institution=$1,degree=$2,field=$3,start_date=$4,
        end_date=$5,is_current=$6,description=$7,updated_at=NOW()
       WHERE id=$8 AND profile_id=$9 RETURNING *`,
      [institution, degree, field, start_date, end_date || null, is_current, description, req.params.id, req.params.profileId]
    );
    if (!rows.length) return res.status(404).json({ error: 'Education not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
};

const remove = async (req, res, next) => {
  try {
    const { rowCount } = await db.query(
      'DELETE FROM education WHERE id=$1 AND profile_id=$2', [req.params.id, req.params.profileId]
    );
    if (!rowCount) return res.status(404).json({ error: 'Education not found' });
    res.status(204).send();
  } catch (err) { next(err); }
};

module.exports = { getByProfile, getById, create, update, remove };
