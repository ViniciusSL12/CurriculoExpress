const db = require('../config/database');

// ─── SKILL CATEGORIES ─────────────────────────────────────────

const getCategories = async (req, res, next) => {
  try {
    const { rows } = await db.query(
      'SELECT * FROM skill_category WHERE profile_id=$1 ORDER BY id',
      [req.params.profileId]
    );
    res.json(rows);
  } catch (err) { next(err); }
};

const createCategory = async (req, res, next) => {
  try {
    const { name } = req.body;
    const { rows } = await db.query(
      'INSERT INTO skill_category (profile_id,name) VALUES ($1,$2) RETURNING *',
      [req.params.profileId, name]
    );
    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
};

const updateCategory = async (req, res, next) => {
  try {
    const { name } = req.body;
    const { rows } = await db.query(
      'UPDATE skill_category SET name=$1 WHERE id=$2 AND profile_id=$3 RETURNING *',
      [name, req.params.catId, req.params.profileId]
    );
    if (!rows.length) return res.status(404).json({ error: 'Category not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
};

const removeCategory = async (req, res, next) => {
  try {
    const { rowCount } = await db.query(
      'DELETE FROM skill_category WHERE id=$1 AND profile_id=$2',
      [req.params.catId, req.params.profileId]
    );
    if (!rowCount) return res.status(404).json({ error: 'Category not found' });
    res.status(204).send();
  } catch (err) { next(err); }
};

// ─── SKILLS ───────────────────────────────────────────────────

const getByProfile = async (req, res, next) => {
  try {
    const { rows } = await db.query(
      `SELECT s.*, sc.name AS category_name
       FROM skill s
       LEFT JOIN skill_category sc ON s.category_id = sc.id
       WHERE s.profile_id=$1
       ORDER BY sc.name, s.name`,
      [req.params.profileId]
    );
    res.json(rows);
  } catch (err) { next(err); }
};

const getById = async (req, res, next) => {
  try {
    const { rows } = await db.query('SELECT * FROM skill WHERE id=$1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Skill not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
};

const create = async (req, res, next) => {
  try {
    const { name, level, category_id } = req.body;
    const { rows } = await db.query(
      'INSERT INTO skill (profile_id,category_id,name,level) VALUES ($1,$2,$3,$4) RETURNING *',
      [req.params.profileId, category_id || null, name, level || null]
    );
    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
};

const update = async (req, res, next) => {
  try {
    const { name, level, category_id } = req.body;
    const { rows } = await db.query(
      'UPDATE skill SET name=$1,level=$2,category_id=$3 WHERE id=$4 AND profile_id=$5 RETURNING *',
      [name, level || null, category_id || null, req.params.id, req.params.profileId]
    );
    if (!rows.length) return res.status(404).json({ error: 'Skill not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
};

const remove = async (req, res, next) => {
  try {
    const { rowCount } = await db.query(
      'DELETE FROM skill WHERE id=$1 AND profile_id=$2', [req.params.id, req.params.profileId]
    );
    if (!rowCount) return res.status(404).json({ error: 'Skill not found' });
    res.status(204).send();
  } catch (err) { next(err); }
};

module.exports = {
  getCategories, createCategory, updateCategory, removeCategory,
  getByProfile, getById, create, update, remove
};
