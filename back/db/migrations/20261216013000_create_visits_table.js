/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  await knex.schema.createTable("visits", (table) => {
    table.increments("id").primary();
    table.integer("users_id").references("users.id").notNullable();
    table.integer("prefectures_id").references("prefectures.id").notNullable();
    table.integer("rating").notNullable();
    table.string("memo");
    table.date("visited_at");
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function (knex) {
  await knex.schema.dropTable("visits");
};
