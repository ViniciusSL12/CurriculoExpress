const db = require('../config/database');

const getByProfile = async (req, res, next) => {
  try {
    const { rows } = await db.query(
      'SELECT * FROM experience WHERE profile_id=$1 ORDER BY start_date DESC',
      [req.params.profileId]
    );
    res.json(rows);
  } catch (err) { next(err); }
};

const getById = async (req, res, next) => {
  try {
    const { rows } = await db.query('SELECT * FROM experience WHERE id=$1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Experience not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
};

const create = async (req, res, next) => {
  try {
    const { company, role, location, start_date, end_date, is_current, description } = req.body;
    const { rows } = await db.query(
      `INSERT INTO experience (profile_id,company,role,location,start_date,end_date,is_current,description)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
      [req.params.profileId, company, role, location, start_date, end_date || null, is_current || false, description]
    );
    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
};

const update = async (req, res, next) => {
  try {
    const { company, role, location, start_date, end_date, is_current, description } = req.body;
    const { rows } = await db.query(
      `UPDATE experience SET company=$1,role=$2,location=$3,start_date=$4,
        end_date=$5,is_current=$6,description=$7,updated_at=NOW()
       WHERE id=$8 AND profile_id=$9 RETURNING *`,
      [company, role, location, start_date, end_date || null, is_current, description, req.params.id, req.params.profileId]
    );
    if (!rows.length) return res.status(404).json({ error: 'Experience not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
};

const remove = async (req, res, next) => {
  try {
    const { rowCount } = await db.query(
      'DELETE FROM experience WHERE id=$1 AND profile_id=$2', [req.params.id, req.params.profileId]
    );
    if (!rowCount) return res.status(404).json({ error: 'Experience not found' });
    res.status(204).send();
  } catch (err) { next(err); }
};

module.exports = { getByProfile, getById, create, update, remove };
