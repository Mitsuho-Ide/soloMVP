# めぐログ

訪れた都道府県を選択して、訪問日/評価/コメントを記録するWebアプリです。

デモ：(後でURLを貼る)\
(最後に完成のスクリーンショットを貼る)

## 主な機能

- 地図をクリックして都道府県を選び、訪問日/評価/コメントを記録
- 記入済の内容の編集/削除
- 全国と地方ごとの制覇率を円グラフで表示
- 訪問済みの県を色分け表示(実装中)
- 訪問済一覧の並び替え(訪問日/評価/地方順)(実装中)

## セットアップ

### 手順

```bash
git clone git@github.com:Mitsuho-Ide/soloMVP.git
cd soloMVP
npm run build
psql postgres
```

```psql
CREATE DATABASE map;
\q
```

```bash
cp ./back/.env.example ./back/.env
npm run reset
npm run dev:front
npm run dev:back
```

## リソース/クレジット

地図：geolnia/japanese-prefectures(GFDL)\
https://github.com/geolonia/japanese-prefectures
