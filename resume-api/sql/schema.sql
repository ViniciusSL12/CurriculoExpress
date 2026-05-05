
CREATE TABLE IF NOT EXISTS profile (
  id          SERIAL PRIMARY KEY,
  full_name   VARCHAR(150) NOT NULL,
  title       VARCHAR(150),         
  email       VARCHAR(150) UNIQUE NOT NULL,
  phone       VARCHAR(30),
  location    VARCHAR(150),
  website     VARCHAR(255),
  linkedin    VARCHAR(255),
  github      VARCHAR(255),
  bio         TEXT,
  avatar_url  VARCHAR(255),
  created_at  TIMESTAMP DEFAULT NOW(),
  updated_at  TIMESTAMP DEFAULT NOW()
);


CREATE TABLE IF NOT EXISTS experience (
  id           SERIAL PRIMARY KEY,
  profile_id   INT NOT NULL REFERENCES profile(id) ON DELETE CASCADE,
  company      VARCHAR(150) NOT NULL,
  role         VARCHAR(150) NOT NULL,
  location     VARCHAR(150),
  start_date   DATE NOT NULL,
  end_date     DATE,                   -- NULL = emprego atual
  is_current   BOOLEAN DEFAULT FALSE,
  description  TEXT,
  created_at   TIMESTAMP DEFAULT NOW(),
  updated_at   TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS education (
  id           SERIAL PRIMARY KEY,
  profile_id   INT NOT NULL REFERENCES profile(id) ON DELETE CASCADE,
  institution  VARCHAR(150) NOT NULL,
  degree       VARCHAR(150) NOT NULL,   
  field        VARCHAR(150),            
  start_date   DATE NOT NULL,
  end_date     DATE,
  is_current   BOOLEAN DEFAULT FALSE,
  description  TEXT,
  created_at   TIMESTAMP DEFAULT NOW(),
  updated_at   TIMESTAMP DEFAULT NOW()
);


CREATE TABLE IF NOT EXISTS skill_category (
  id         SERIAL PRIMARY KEY,
  profile_id INT NOT NULL REFERENCES profile(id) ON DELETE CASCADE,
  name       VARCHAR(100) NOT NULL,    -- Ex: "Frontend", "Backend"
  created_at TIMESTAMP DEFAULT NOW()
);


CREATE TABLE IF NOT EXISTS skill (
  id           SERIAL PRIMARY KEY,
  profile_id   INT NOT NULL REFERENCES profile(id) ON DELETE CASCADE,
  category_id  INT REFERENCES skill_category(id) ON DELETE SET NULL,
  name         VARCHAR(100) NOT NULL,
  level        SMALLINT CHECK (level BETWEEN 1 AND 5),  -- 1=básico 5=expert
  created_at   TIMESTAMP DEFAULT NOW()
);


CREATE TABLE IF NOT EXISTS project (
  id           SERIAL PRIMARY KEY,
  profile_id   INT NOT NULL REFERENCES profile(id) ON DELETE CASCADE,
  name         VARCHAR(150) NOT NULL,
  description  TEXT,
  url          VARCHAR(255),
  repo_url     VARCHAR(255),
  thumbnail    VARCHAR(255),
  start_date   DATE,
  end_date     DATE,
  featured     BOOLEAN DEFAULT FALSE,
  created_at   TIMESTAMP DEFAULT NOW(),
  updated_at   TIMESTAMP DEFAULT NOW()
);


CREATE TABLE IF NOT EXISTS project_skill (
  project_id INT NOT NULL REFERENCES project(id) ON DELETE CASCADE,
  skill_id   INT NOT NULL REFERENCES skill(id)   ON DELETE CASCADE,
  PRIMARY KEY (project_id, skill_id)
);


CREATE TABLE IF NOT EXISTS certificate (
  id           SERIAL PRIMARY KEY,
  profile_id   INT NOT NULL REFERENCES profile(id) ON DELETE CASCADE,
  name         VARCHAR(150) NOT NULL,
  issuer       VARCHAR(150) NOT NULL,
  issue_date   DATE NOT NULL,
  expiry_date  DATE,
  credential_id VARCHAR(100),
  credential_url VARCHAR(255),
  created_at   TIMESTAMP DEFAULT NOW()
);


CREATE TABLE IF NOT EXISTS language (
  id           SERIAL PRIMARY KEY,
  profile_id   INT NOT NULL REFERENCES profile(id) ON DELETE CASCADE,
  name         VARCHAR(80) NOT NULL,
  proficiency  VARCHAR(50) CHECK (
    proficiency IN ('básico','intermediário','avançado','fluente','nativo')
  ),
  created_at   TIMESTAMP DEFAULT NOW()
);


CREATE TABLE IF NOT EXISTS contact_message (
  id         SERIAL PRIMARY KEY,
  profile_id INT NOT NULL REFERENCES profile(id) ON DELETE CASCADE,
  sender_name  VARCHAR(150) NOT NULL,
  sender_email VARCHAR(150) NOT NULL,
  subject    VARCHAR(255),
  body       TEXT NOT NULL,
  read       BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);


CREATE INDEX IF NOT EXISTS idx_experience_profile ON experience(profile_id);
CREATE INDEX IF NOT EXISTS idx_education_profile  ON education(profile_id);
CREATE INDEX IF NOT EXISTS idx_skill_profile      ON skill(profile_id);
CREATE INDEX IF NOT EXISTS idx_project_profile    ON project(profile_id);
CREATE INDEX IF NOT EXISTS idx_cert_profile       ON certificate(profile_id);
CREATE INDEX IF NOT EXISTS idx_lang_profile       ON language(profile_id);
