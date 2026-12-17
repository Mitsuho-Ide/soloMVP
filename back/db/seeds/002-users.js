/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  // Deletes ALL existing entries

  const testUserData = [
    {
      name: "test",
      password_hash:
        "$2b$12$nES3RrNH5dKJNGEUssfEkeZb1j37uwZGfbne6kvp6Y6ajVUbASgAi",
      created_at: new Date(),
    },
  ];

  await knex("users").del();
  await knex("users").insert(testUserData);
};
