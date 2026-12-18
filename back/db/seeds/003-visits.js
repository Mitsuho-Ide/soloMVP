/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  const oneDayOffset = 24 * 60 * 60 * 1000;

  const memos = [
    "めっちゃ楽しかった",
    "思ったより普通だった",
    "つまらなかった",
    "また行きたい！",
    "景色が最高だった",
    "ご飯が美味しかった",
    "期待以上に良かった",
    "ちょっと疲れた",
    "人が多すぎた",
    "最高の思い出になった",
    "天気が良くて気持ちよかった",
    "雨だったのが残念",
    "思ったより楽しめた",
    "写真をいっぱい撮った",
    "雰囲気が良かった",
    "正直イマイチだった",
    "時間が足りなかった",
    "のんびりできた",
    "予想以上に混んでた",
    "めちゃくちゃ感動した",
    "特に印象に残らなかった",
    "また友達と来たい",
    "お金を使いすぎた",
    "いいリフレッシュになった",
    "想像してたのと違った",
    "意外と穴場だった",
    "移動が大変だった",
    "一日中楽しめた",
    "もう一回行くほどではないかな",
    "忘れられない旅行になった",
  ];

  const createTestVisitData = () => {
    return {
      users_id: 1,
      prefectures_id: Math.ceil(Math.random() * 47),
      rating: Math.ceil(Math.random() * 5),
      memo: memos[Math.floor(Math.random() * memos.length)],
      visited_at: new Date(
        new Date().getTime() - oneDayOffset * Math.floor(Math.random() * 1000),
      ),
    };
  };

  const testVisitData = Array.from({ length: 30 }, () => createTestVisitData());

  // Deletes ALL existing entries
  await knex("visits").del();
  await knex("visits").insert(testVisitData);
};
