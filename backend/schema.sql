CREATE TABLE semesters(
    id SERIAL PRIMARY KEY,
    number INTEGER NOT NULL UNIQUE
);
CREATE TABLE subjects (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  semester_id INTEGER NOT NULL REFERENCES semesters(id)
);
