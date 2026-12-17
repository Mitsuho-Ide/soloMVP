# めぐログ

訪れた都道府県を選択して、訪問日/評価/コメントを記録するWebアプリです。

デモ：https://megulog.onrender.com \
※直接クリックしたらブロックされることがあるので、その際はURLをコピーして貼り付けてください。
![アプリイメージ](front/screenshots/meguLog_img.png)

## 主な機能

- 地図をクリックして都道府県を選び、訪問日/評価/コメントを記録
- 記入済の内容の編集/削除
- 全国と地方ごとの制覇率を円グラフで表示
- 訪問済みの県を色分け表示(実装中)
- 訪問済一覧の並び替え(訪問日/評価/地方順)(実装中)

## セットアップ手順

### データベースの作成

```bash
psql postgres
```

```psql
CREATE DATABASE map;
\q
```

### 初期設定

```bash
git clone git@github.com:Mitsuho-Ide/soloMVP.git
cd soloMVP
npm run setup:all
cp ./back/.env.example ./back/.env
```

### サーバー起動（開発環境）

```bash
npm run dev:front
npm run dev:back
```

## その他スクリプト

### テーブルのリセット

```bash
npm run reset
```

### フロントエンドのビルド(デプロイ前に実行)

```bash
npm run build
```

### バックエンドのセットアップ（本番環境）

```bash
npm run setup:back
```

### サーバー起動（本番環境）

```bash
npm run start
```

## 参考情報

初期状態でユーザーID「test」、パスワード「password」でログイン出来るように設定しています。

## リソース/クレジット

地図：geolnia/japanese-prefectures(GFDL)\
https://github.com/geolonia/japanese-prefectures
