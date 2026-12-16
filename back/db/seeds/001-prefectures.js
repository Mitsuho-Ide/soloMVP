/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  // Deletes ALL existing entries
  const prefecturesData = [
    { id: 1, name: "hokkaido", japanese_name: "北海道", region: "hokkaido" },
    { id: 2, name: "aomori", japanese_name: "青森県", region: "tohoku" },
    { id: 3, name: "iwate", japanese_name: "岩手県", region: "tohoku" },
    { id: 4, name: "miyagi", japanese_name: "宮城県", region: "tohoku" },
    { id: 5, name: "akita", japanese_name: "秋田県", region: "tohoku" },
    { id: 6, name: "yamagata", japanese_name: "山形県", region: "tohoku" },
    { id: 7, name: "fukushima", japanese_name: "福島県", region: "tohoku" },
    { id: 8, name: "ibaraki", japanese_name: "茨城県", region: "kanto" },
    { id: 9, name: "tochigi", japanese_name: "栃木県", region: "kanto" },
    { id: 10, name: "gunma", japanese_name: "群馬県", region: "kanto" },
    { id: 11, name: "saitama", japanese_name: "埼玉県", region: "kanto" },
    { id: 12, name: "chiba", japanese_name: "千葉県", region: "kanto" },
    { id: 13, name: "tokyo", japanese_name: "東京都", region: "kanto" },
    { id: 14, name: "kanagawa", japanese_name: "神奈川県", region: "kanto" },
    { id: 15, name: "niigata", japanese_name: "新潟県", region: "chubu" },
    { id: 16, name: "toyama", japanese_name: "富山県", region: "chubu" },
    { id: 17, name: "ishikawa", japanese_name: "石川県", region: "chubu" },
    { id: 18, name: "fukui", japanese_name: "福井県", region: "chubu" },
    { id: 19, name: "yamanashi", japanese_name: "山梨県", region: "chubu" },
    { id: 20, name: "nagano", japanese_name: "長野県", region: "chubu" },
    { id: 21, name: "gifu", japanese_name: "岐阜県", region: "chubu" },
    { id: 22, name: "shizuoka", japanese_name: "静岡県", region: "chubu" },
    { id: 23, name: "aichi", japanese_name: "愛知県", region: "chubu" },
    { id: 24, name: "mie", japanese_name: "三重県", region: "kinki" },
    { id: 25, name: "shiga", japanese_name: "滋賀県", region: "kinki" },
    { id: 26, name: "kyoto", japanese_name: "京都府", region: "kinki" },
    { id: 27, name: "osaka", japanese_name: "大阪府", region: "kinki" },
    { id: 28, name: "hyogo", japanese_name: "兵庫県", region: "kinki" },
    { id: 29, name: "nara", japanese_name: "奈良県", region: "kinki" },
    { id: 30, name: "wakayama", japanese_name: "和歌山県", region: "kinki" },
    { id: 31, name: "tottori", japanese_name: "鳥取県", region: "chugoku" },
    { id: 32, name: "shimane", japanese_name: "島根県", region: "chugoku" },
    { id: 33, name: "okayama", japanese_name: "岡山県", region: "chugoku" },
    { id: 34, name: "hiroshima", japanese_name: "広島県", region: "chugoku" },
    { id: 35, name: "yamaguchi", japanese_name: "山口県", region: "chugoku" },
    { id: 36, name: "tokushima", japanese_name: "徳島県", region: "shikoku" },
    { id: 37, name: "kagawa", japanese_name: "香川県", region: "shikoku" },
    { id: 38, name: "ehime", japanese_name: "愛媛県", region: "shikoku" },
    { id: 39, name: "kochi", japanese_name: "高知県", region: "shikoku" },
    { id: 40, name: "fukuoka", japanese_name: "福岡県", region: "kyushu" },
    { id: 41, name: "saga", japanese_name: "佐賀県", region: "kyushu" },
    { id: 42, name: "nagasaki", japanese_name: "長崎県", region: "kyushu" },
    { id: 43, name: "kumamoto", japanese_name: "熊本県", region: "kyushu" },
    { id: 44, name: "oita", japanese_name: "大分県", region: "kyushu" },
    { id: 45, name: "miyazaki", japanese_name: "宮崎県", region: "kyushu" },
    { id: 46, name: "kagoshima", japanese_name: "鹿児島県", region: "kyushu" },
    { id: 47, name: "okinawa", japanese_name: "沖縄県", region: "kyushu" },
  ];

  await knex("prefectures").del();
  await knex("prefectures").insert(prefecturesData);
};
