const db = require('../config/database');

const getByProfile = async (req, res, next) => {
  try {
    const { rows } = await db.query(
      'SELECT * FROM language WHERE profile_id=$1 ORDER BY name',
      [req.params.profileId]
    );
    res.json(rows);
  } catch (err) { next(err); }
};

const getById = async (req, res, next) => {
  try {
    const { rows } = await db.query('SELECT * FROM language WHERE id=$1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Language not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
};

const create = async (req, res, next) => {
  try {
    const { name, proficiency } = req.body;
    const { rows } = await db.query(
      'INSERT INTO language (profile_id,name,proficiency) VALUES ($1,$2,$3) RETURNING *',
      [req.params.profileId, name, proficiency]
    );
    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
};

const update = async (req, res, next) => {
  try {
    const { name, proficiency } = req.body;
    const { rows } = await db.query(
      'UPDATE language SET name=$1,proficiency=$2 WHERE id=$3 AND profile_id=$4 RETURNING *',
      [name, proficiency, req.params.id, req.params.profileId]
    );
    if (!rows.length) return res.status(404).json({ error: 'Language not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
};

const remove = async (req, res, next) => {
  try {
    const { rowCount } = await db.query(
      'DELETE FROM language WHERE id=$1 AND profile_id=$2', [req.params.id, req.params.profileId]
    );
    if (!rowCount) return res.status(404).json({ error: 'Language not found' });
    res.status(204).send();
  } catch (err) { next(err); }
};

module.exports = { getByProfile, getById, create, update, remove };
