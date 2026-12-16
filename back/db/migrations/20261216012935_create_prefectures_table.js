/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  await knex.schema.createTable("prefectures", (table) => {
    table.increments("id").primary();
    table.string("name").notNullable;
    table.string("japanese_name").notNullable;
    table.string("region").notNullable;
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function (knex) {
  await knex.schema.dropTable("prefectures");
};
