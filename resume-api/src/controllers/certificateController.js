const db = require('../config/database');

const getByProfile = async (req, res, next) => {
  try {
    const { rows } = await db.query(
      'SELECT * FROM certificate WHERE profile_id=$1 ORDER BY issue_date DESC',
      [req.params.profileId]
    );
    res.json(rows);
  } catch (err) { next(err); }
};

const getById = async (req, res, next) => {
  try {
    const { rows } = await db.query('SELECT * FROM certificate WHERE id=$1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Certificate not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
};

const create = async (req, res, next) => {
  try {
    const { name, issuer, issue_date, expiry_date, credential_id, credential_url } = req.body;
    const { rows } = await db.query(
      `INSERT INTO certificate (profile_id,name,issuer,issue_date,expiry_date,credential_id,credential_url)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [req.params.profileId, name, issuer, issue_date, expiry_date || null, credential_id, credential_url]
    );
    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
};

const update = async (req, res, next) => {
  try {
    const { name, issuer, issue_date, expiry_date, credential_id, credential_url } = req.body;
    const { rows } = await db.query(
      `UPDATE certificate SET name=$1,issuer=$2,issue_date=$3,expiry_date=$4,
        credential_id=$5,credential_url=$6
       WHERE id=$7 AND profile_id=$8 RETURNING *`,
      [name, issuer, issue_date, expiry_date || null, credential_id, credential_url, req.params.id, req.params.profileId]
    );
    if (!rows.length) return res.status(404).json({ error: 'Certificate not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
};

const remove = async (req, res, next) => {
  try {
    const { rowCount } = await db.query(
      'DELETE FROM certificate WHERE id=$1 AND profile_id=$2', [req.params.id, req.params.profileId]
    );
    if (!rowCount) return res.status(404).json({ error: 'Certificate not found' });
    res.status(204).send();
  } catch (err) { next(err); }
};

module.exports = { getByProfile, getById, create, update, remove };
