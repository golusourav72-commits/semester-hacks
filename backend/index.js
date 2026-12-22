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

app.listen(process.env.PORT, () => {
  console.log("Server running on port " + process.env.PORT);
});
