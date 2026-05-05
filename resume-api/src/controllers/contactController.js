const db = require('../config/database');

const getByProfile = async (req, res, next) => {
  try {
    const { rows } = await db.query(
      'SELECT * FROM contact_message WHERE profile_id=$1 ORDER BY created_at DESC',
      [req.params.profileId]
    );
    res.json(rows);
  } catch (err) { next(err); }
};

const getById = async (req, res, next) => {
  try {
    const { rows } = await db.query('SELECT * FROM contact_message WHERE id=$1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Message not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
};

const create = async (req, res, next) => {
  try {
    const { sender_name, sender_email, subject, body } = req.body;
    const { rows } = await db.query(
      `INSERT INTO contact_message (profile_id,sender_name,sender_email,subject,body)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [req.params.profileId, sender_name, sender_email, subject, body]
    );
    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
};

// PATCH — marcar como lido/não lido
const markRead = async (req, res, next) => {
  try {
    const { read } = req.body;
    const { rows } = await db.query(
      'UPDATE contact_message SET read=$1 WHERE id=$2 AND profile_id=$3 RETURNING *',
      [read, req.params.id, req.params.profileId]
    );
    if (!rows.length) return res.status(404).json({ error: 'Message not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
};

const remove = async (req, res, next) => {
  try {
    const { rowCount } = await db.query(
      'DELETE FROM contact_message WHERE id=$1 AND profile_id=$2', [req.params.id, req.params.profileId]
    );
    if (!rowCount) return res.status(404).json({ error: 'Message not found' });
    res.status(204).send();
  } catch (err) { next(err); }
};

module.exports = { getByProfile, getById, create, markRead, remove };
