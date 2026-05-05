const db = require('../config/database');

// GET /api/profile
const getAll = async (req, res, next) => {
  try {
    const { rows } = await db.query('SELECT * FROM profile ORDER BY id');
    res.json(rows);
  } catch (err) { next(err); }
};

// GET /api/profile/:id
const getById = async (req, res, next) => {
  try {
    const { rows } = await db.query('SELECT * FROM profile WHERE id = $1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Profile not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
};

// POST /api/profile
const create = async (req, res, next) => {
  try {
    const {
      full_name, title, email, phone, location,
      website, linkedin, github, bio, avatar_url
    } = req.body;
    const { rows } = await db.query(
      `INSERT INTO profile (full_name,title,email,phone,location,website,linkedin,github,bio,avatar_url)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
      [full_name, title, email, phone, location, website, linkedin, github, bio, avatar_url]
    );
    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
};

// PUT /api/profile/:id
const update = async (req, res, next) => {
  try {
    const {
      full_name, title, email, phone, location,
      website, linkedin, github, bio, avatar_url
    } = req.body;
    const { rows } = await db.query(
      `UPDATE profile SET
        full_name=$1, title=$2, email=$3, phone=$4, location=$5,
        website=$6, linkedin=$7, github=$8, bio=$9, avatar_url=$10,
        updated_at=NOW()
       WHERE id=$11 AND (email=$3 OR NOT EXISTS (
         SELECT 1 FROM profile WHERE email=$3 AND id != $11
       )) RETURNING *`,
      [full_name, title, email, phone, location, website, linkedin, github, bio, avatar_url, req.params.id]
    );
    if (!rows.length) return res.status(409).json({ error: 'Email already in use by another profile' });
    res.json(rows[0]);
  } catch (err) { next(err); }
};

// DELETE /api/profile/:id
const remove = async (req, res, next) => {
  try {
    const { rowCount } = await db.query('DELETE FROM profile WHERE id=$1', [req.params.id]);
    if (!rowCount) return res.status(404).json({ error: 'Profile not found' });
    res.status(204).send();
  } catch (err) { next(err); }
};

module.exports = { getAll, getById, create, update, remove };
