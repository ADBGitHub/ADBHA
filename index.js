const express = require("express");
const app = express();
const port = 3000; // Or any other desired port
const fs = require('fs');
const path = require('path');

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
