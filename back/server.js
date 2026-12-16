const path = require("path");
const express = require("express");
const db = require("./db");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "/public")));

app.get("/api/visits", async (req, res) => {
  const visits = await db
    .select()
    .from("visits")
    .join("prefectures", "prefectures_id", "prefectures.id");
  res.send(visits);
});

app.post("/api/visits", async (req, res) => {
  const visits = await db("visits")
    .insert({
      users_id: req.users_id,
      prefectures_id: req.prefectures_id,
      rating: req.rating,
      memo: req.memo,
      visited_at: req.visited_at,
    })
    .returning();
  res.status(201).send(visits);
});

app.put("/api/visits", async (req, res) => {
  const visits = await db("visits")
    .update({
      users_id: req.users_id,
      prefectures_id: req.prefectures_id,
      rating: req.rating,
      memo: req.memo,
      visited_at: req.visited_at,
    })
    .where("id", req.id)
    .returning();
  res.status(201).send(visits);
});

app.delete("/api/visits", async (req, res) => {
  const visits = await db("visits").delete().where("id", req.id).returning();
  res.status(200).send(visits);
});

app.get("/api/prefectures", async (req, res) => {
  const prefectures = await db.select().from("prefectures");
  res.send(prefectures);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
