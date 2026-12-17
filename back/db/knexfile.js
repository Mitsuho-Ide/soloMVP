// Update with your config settings.

/**
 * @type { Object.<string, import("knex").Knex.Config> }
 */
module.exports = {
  development: {
    client: "pg",
    connection: {
      database: process.env.DB_NAME || "map",
      user: process.env.DB_USER || "user",
      password: process.env.DB_PASSWORD,
    },
  },

  production: {
    client: "postgresql",
    connection: {
      database: process.env.DB_NAME || "map",
      user: process.env.DB_USER || "user",
      password: process.env.DB_PASSWORD,
    },
    // migrations: {
    //   directory: "./data/migrations",
    // },
    // seeds: { directory: "./data/seeds" },
  },
};
