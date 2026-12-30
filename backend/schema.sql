CREATE TABLE semesters(
    id SERIAL PRIMARY KEY,
    number INTEGER NOT NULL UNIQUE
);
CREATE TABLE subjects (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  semester_id INTEGER NOT NULL REFERENCES semesters(id)
);
CREATE TABLE units (
    id SERIAL PRIMARY KEY,
    unit_number INTEGER NOT NULL,
    unit_name VARCHAR(255) NOT NULL,
    subject_id INTEGER NOT NULL REFERENCES subjects(id)
);
