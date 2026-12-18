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
        "$argon2id$v=19$m=65536,t=3,p=4$z0mkg5nIbHK+xkXeKiRHpg$JZz+QVqT4NSJpZvOilmO9oLLN4mVCuHMYyWaRJQc5RE",
      created_at: new Date(),
    },
  ];

  await knex("users").del();
  await knex("users").insert(testUserData);
};
