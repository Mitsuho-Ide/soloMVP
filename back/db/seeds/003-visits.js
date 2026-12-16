/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  const oneDayOffset = 24 * 60 * 60 * 1000;
  const testVisitData = [
    {
      id: 1,
      user_id: 1,
      prefecture_id: 10,
      rating: 5,
      memo: "めっちゃ楽しかった",
      visited_at: new Date(new Date().getTime() - oneDayOffset * 10),
    },
    {
      id: 2,
      user_id: 1,
      prefecture_id: 20,
      rating: 3,
      memo: "思ったより普通だった",
      visited_at: new Date(new Date().getTime() - oneDayOffset * 20),
    },
    {
      id: 3,
      user_id: 1,
      prefecture_id: 30,
      rating: 5,
      memo: "つまらなかった",
      visited_at: new Date(new Date().getTime() - oneDayOffset * 30),
    },
  ];

  // Deletes ALL existing entries
  await knex("visits").del();
  await knex("visits").insert(testVisitData);
};
