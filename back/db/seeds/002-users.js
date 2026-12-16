/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  // Deletes ALL existing entries

  const testUserData = [{ id: 1, name: "test", created_at: new Date() }];

  await knex("users").del();
  await knex("users").insert(testUserData);
};
