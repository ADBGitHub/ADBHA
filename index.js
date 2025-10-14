import pkg from 'pg';
import express from "express";
import fs from "fs";
import path from "path";
import dotenv from 'dotenv';

dotenv.config();

// Database connection setup

// const pool = new Pool({
//   user: process.env.DB_USER,
//   host: process.env.DB_HOST,
//   database: process.env.DB_NAME,
//   password: process.env.DB_PASSWORD,
//   port: process.env.DB_PORT,
// });


const app = express();
const port = 3000; // Or any other desired port
const { Pool } = pkg;

// Use Render connection string
const pool = new Pool({
  connectionString: process.env.DATABASE_URL, // we'll use environment variable
  ssl: { rejectUnauthorized: false }, // Render requires SSL
});


app.use(express.static("public")); // Serve static files from 'public' directory
app.use(express.json());

let adbHomeData = JSON.parse(fs.readFileSync('homeData.json', 'utf8'));

app.get('/data/adbHome', (req, res) => {
  res.json(adbHomeData);
});

app.post('/adbHome/toggle', (req, res) => {
  const { roomId, applianceId } = req.body;

  const room = adbHomeData.home.rooms.find(r => r.id === roomId);
  if (!room) return res.status(404).send('Room not found');

  const appliance = room.appliances.find(a => a.id === applianceId);
  if (!appliance) return res.status(404).send('Appliance not found');

  appliance.state = !appliance.state;

  fs.writeFileSync('homeData.json', JSON.stringify(adbHomeData, null, 2)); // save state
  res.json({ success: true, newState: appliance.state });
});


app.get("/Hii", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Express app listening at http://localhost:${port}`);
});

async function testDB() {
  const res = await pool.query('SELECT NOW()');
  console.log('Database time:', res.rows[0]);
}

testDB().catch(console.error);
