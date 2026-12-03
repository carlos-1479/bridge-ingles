CREATE TABLE classes (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,          -- enlace de los alumnos
  teacher_hash TEXT NOT NULL UNIQUE,  -- enlace de la profesora (se cierra con la prueba)
  owner_hash TEXT NOT NULL UNIQUE,    -- enlace de Bridge, para la reunión final
  academia TEXT NOT NULL,
  grupo TEXT NOT NULL,
  color TEXT NOT NULL,
  accent TEXT NOT NULL,
  exam TEXT NOT NULL,
  start_at INTEGER NOT NULL,
  end_at INTEGER NOT NULL
);
CREATE TABLE students (
  id TEXT PRIMARY KEY,
  class_id TEXT NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  secret_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  report TEXT NOT NULL,
  removed INTEGER NOT NULL DEFAULT 0,
  last_at INTEGER NOT NULL
);
CREATE INDEX students_class ON students(class_id);
