const db = require('../config/database');

const getByProfile = async (req, res, next) => {
  try {
    const { rows } = await db.query(
      `SELECT p.*,
         COALESCE(
           json_agg(json_build_object('id', s.id, 'name', s.name)) FILTER (WHERE s.id IS NOT NULL),
           '[]'
         ) AS skills
       FROM project p
       LEFT JOIN project_skill ps ON ps.project_id = p.id
       LEFT JOIN skill s ON s.id = ps.skill_id
       WHERE p.profile_id = $1
       GROUP BY p.id
       ORDER BY p.featured DESC, p.start_date DESC`,
      [req.params.profileId]
    );
    res.json(rows);
  } catch (err) { next(err); }
};

const getById = async (req, res, next) => {
  try {
    const { rows } = await db.query(
      `SELECT p.*,
         COALESCE(
           json_agg(json_build_object('id', s.id, 'name', s.name)) FILTER (WHERE s.id IS NOT NULL),
           '[]'
         ) AS skills
       FROM project p
       LEFT JOIN project_skill ps ON ps.project_id = p.id
       LEFT JOIN skill s ON s.id = ps.skill_id
       WHERE p.id=$1
       GROUP BY p.id`,
      [req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Project not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
};

const create = async (req, res, next) => {
  const client = await db.connect();
  try {
    await client.query('BEGIN');
    const { name, description, url, repo_url, thumbnail, start_date, end_date, featured, skill_ids } = req.body;
    const { rows } = await client.query(
      `INSERT INTO project (profile_id,name,description,url,repo_url,thumbnail,start_date,end_date,featured)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [req.params.profileId, name, description, url, repo_url, thumbnail, start_date, end_date || null, featured || false]
    );
    const project = rows[0];
    if (skill_ids?.length) {
      const values = skill_ids.map((sid, i) => `($1, $${i + 2})`).join(',');
      await client.query(`INSERT INTO project_skill (project_id, skill_id) VALUES ${values}`, [project.id, ...skill_ids]);
    }
    await client.query('COMMIT');
    res.status(201).json(project);
  } catch (err) {
    await client.query('ROLLBACK');
    next(err);
  } finally { client.release(); }
};

const update = async (req, res, next) => {
  const client = await db.connect();
  try {
    await client.query('BEGIN');
    const { name, description, url, repo_url, thumbnail, start_date, end_date, featured, skill_ids } = req.body;
    const { rows } = await client.query(
      `UPDATE project SET name=$1,description=$2,url=$3,repo_url=$4,thumbnail=$5,
        start_date=$6,end_date=$7,featured=$8,updated_at=NOW()
       WHERE id=$9 AND profile_id=$10 RETURNING *`,
      [name, description, url, repo_url, thumbnail, start_date, end_date || null, featured, req.params.id, req.params.profileId]
    );
    if (!rows.length) { await client.query('ROLLBACK'); return res.status(404).json({ error: 'Project not found' }); }
    if (skill_ids !== undefined) {
      await client.query('DELETE FROM project_skill WHERE project_id=$1', [req.params.id]);
      if (skill_ids.length) {
        const values = skill_ids.map((sid, i) => `($1, $${i + 2})`).join(',');
        await client.query(`INSERT INTO project_skill (project_id, skill_id) VALUES ${values}`, [req.params.id, ...skill_ids]);
      }
    }
    await client.query('COMMIT');
    res.json(rows[0]);
  } catch (err) {
    await client.query('ROLLBACK');
    next(err);
  } finally { client.release(); }
};

const remove = async (req, res, next) => {
  try {
    const { rowCount } = await db.query(
      'DELETE FROM project WHERE id=$1 AND profile_id=$2', [req.params.id, req.params.profileId]
    );
    if (!rowCount) return res.status(404).json({ error: 'Project not found' });
    res.status(204).send();
  } catch (err) { next(err); }
};

module.exports = { getByProfile, getById, create, update, remove };
