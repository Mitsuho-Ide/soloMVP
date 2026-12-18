const path = require("path");
const express = require("express");
const session = require("express-session");
const argon2 = require("argon2");
const connectPgSimple = require("connect-pg-simple");
const pg = require("pg");
const db = require("./db");
require("dotenv/config");

const app = express();
const PORT = process.env.PORT || 3000;
const { Pool } = pg;
const pool =
  process.env.NODE_ENV === "production"
    ? new Pool({
        connectionString: process.env.DATABASE_URL,
      })
    : new Pool({
        database: process.env.DB_NAME || "map",
        user: process.env.DB_USER || "user",
        password: process.env.DB_PASSWORD,
      });
const PgSession = connectPgSimple(session);

const requireAuth = (req, res, next) => {
  if (!req.session.userId) {
    return res.status(401).json({
      message: "ログインが必要です",
    });
  }
  next();
};

app.set("trust proxy", process.env.NODE_ENV === "production" ? 1 : false);

app.use(express.json());
app.use(express.static(path.join(__dirname, "/public")));

app.use(
  session({
    store: new PgSession({
      pool,
      createTableIfMissing: true,
    }),

    name: "sid",

    secret: process.env.SESSION_SECRET,

    resave: false,
    saveUninitialized: false,

    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24,
    },
  }),
);

//登録
app.post("/api/users/register", async (req, res) => {
  const plainPassword = req.body.password;
  const hashedPassword = await argon2.hash(plainPassword);

  const users = await db("users").select("name");
  if (users.findIndex((user) => user.name === req.body.name) !== -1) {
    return res.status(409).send({ error: "すでに存在するIDです。" });
  }
  const insertedUser = await db("users")
    .insert({
      name: req.body.name,
      password_hash: hashedPassword,
      created_at: new Date(),
    })
    .returning("*");

  // 登録成功時にセッションIDを生成
  req.session.regenerate((err) => {
    if (err) {
      return res.status(500).json({
        message: "セッションの作成に失敗しました",
      });
    }

    req.session.userId = insertedUser[0].id;

    req.session.save((err) => {
      if (err) {
        return res.status(500).json({
          message: "セッションの保存に失敗しました",
        });
      }
    });

    res.status(201).json({
      message: "ログイン成功",
      id: insertedUser[0].id,
    });
  });
});

//ログイン
app.post("/api/users/login", async (req, res) => {
  const password = req.body.password;
  const name = req.body.name;

  const user = await db("users").select().where("name", name).first();

  if (!user) {
    return res.status(401).json({
      message: "ユーザーIDかパスワードが間違っています。",
    });
  }

  const isMatch = await argon2.verify(user.password_hash, password);

  if (!isMatch) {
    return res.status(401).json({
      message: "ユーザーIDかパスワードが間違っています。",
    });
  }

  // ログイン成功時にセッションIDを再生成
  req.session.regenerate((err) => {
    if (err) {
      return res.status(500).json({
        message: "セッションの作成に失敗しました",
      });
    }

    req.session.userId = user.id;
    req.session.save((err) => {
      if (err) {
        return res.status(500).json({
          message: "セッションの保存に失敗しました",
        });
      }

      res.json({
        message: "ログイン成功",
        id: user.id,
      });
    });
  });
});

//ログイン状態確認
app.get("/api/users/me", (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({
      message: "未ログイン",
    });
  }

  res.json({
    id: req.session.userId,
  });
});

app.post("/api/users/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({
        message: "ログアウトに失敗しました。",
      });
    }

    res.clearCookie("sid", {
      path: "/",
    });

    return res.status(200).json({
      message: "ログアウト成功",
    });
  });
});

app.get("/api/visits/:id", requireAuth, async (req, res) => {
  const id = Number(req.params.id);
  if (id !== req.session.userId) {
    return res.status(401).json({
      message: "不正なアクセスです。",
    });
  }
  const visits = await db
    .select(
      "visits.*",
      "prefectures.name",
      "prefectures.japanese_name",
      "prefectures.region",
    )
    .from("visits")
    .join("prefectures", "prefectures_id", "prefectures.id")
    .where("users_id", id);
  res.send(visits);
});

app.post("/api/visits", requireAuth, async (req, res) => {
  if (req.body.users_id !== req.session.userId) {
    return res.status(401).json({
      message: "不正なアクセスです。",
    });
  }
  const visits = await db("visits")
    .insert({
      users_id: req.body.users_id,
      prefectures_id: req.body.prefectures_id,
      rating: req.body.rating,
      memo: req.body.memo,
      visited_at: req.body.visited_at,
    })
    .returning();
  res.status(201).send(visits);
});

app.put("/api/visits", requireAuth, async (req, res) => {
  if (req.body.users_id !== req.session.userId) {
    return res.status(401).json({
      message: "不正なアクセスです。",
    });
  }
  const visits = await db("visits")
    .update({
      users_id: req.body.users_id,
      prefectures_id: req.body.prefectures_id,
      rating: req.body.rating,
      memo: req.body.memo,
      visited_at: req.body.visited_at,
    })
    .where("id", req.body.id)
    .returning();
  res.status(201).send(visits);
});

app.delete("/api/visits", requireAuth, async (req, res) => {
  if (req.body.users_id !== req.session.userId) {
    return res.status(401).json({
      message: "不正なアクセスです。",
    });
  }
  const visits = await db("visits")
    .delete()
    .where("id", req.body.id)
    .returning();
  res.status(200).send(visits);
});

app.get("/api/prefectures", requireAuth, async (req, res) => {
  const prefectures = await db.select().from("prefectures");
  res.send(prefectures);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
