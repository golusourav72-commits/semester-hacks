require("dotenv").config();
const express = require("express");
const { Pool} = require("pg"); 
const app=express();
const pool=new Pool({ connectionString: process.env.DATABASE_URL});

app.get("/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.status(200).json({ status: "ok" });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ status: "error" });
  }
});

app.get("/semesters/:number/subjects", async (req, res) => {
  const number = req.params.number;

  try {
    const result = await pool.query(
      `SELECT semesters.number, subjects.name
       FROM semesters
       JOIN subjects ON subjects.semester_id = semesters.id
       WHERE semesters.number = $1`,
      [number]
    );
    res.status(200).json(result.rows);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ status: "error" });
  }
});
app.listen(process.env.PORT, () => {
  console.log("Server running on port " + process.env.PORT);
});

