const path = require("path");
const express = require("express");
const db = require("./db");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "/public")));

app.get("/api/visits", async (req, res) => {
  const visits = await db.select().from("visits");
  res.send(visits);
});

app.get("/api/prefectures", async (req, res) => {
  const prefectures = await db.select().from("prefectures");
  res.send(prefectures);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
