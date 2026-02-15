# Dynamic Cycle Reminder (サイクル管理アプリ)

定期的なメンテナンスや掃除など、長期間のサイクルで繰り返すタスクを管理するためのアプリケーションです。
「最後に完了した日」に基づいて次回の予定日を動的に計算するのが特徴です。

## 主な機能
- **動的スケジューリング**: 完了日から次回の予定日を自動計算
- **実行履歴**: 過去の完了日をカレンダー上に可視化
- **カスタマイズ**: タスクごとの色設定、ラベル管理
- **レスポンシブ**: PC・スマホ両対応
- **ローカル保存**: データはお使いのブラウザ内(LocalStorage)にのみ保存されます

## 技術スタック
- Framework: Next.js 12 (Pages Router)
- Language: TypeScript
- Library: React 18, date-fns, lucide-react
- CSS: Vanilla CSS (CSS Variables)

## 開発環境のセットアップ

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev
```

ブラウザで `http://localhost:3000` にアクセスしてください。

## デプロイ方法 (Vercel)

このアプリは [Vercel](https://vercel.com/) に簡単にデプロイできます。

1. このプロジェクトをあなたの GitHub リポジトリにプッシュします。
2. Vercel にログインし、"Add New Project" をクリックします。
3. GitHub リポジトリを選択し、"Deploy" をクリックします。
   - build command, output directory 等の設定はデフォルトのままで動作します。
4. デプロイ完了後、発行されたURLにアクセスしてください。

### 注意点
データはブラウザごとに保存されます。異なる端末やブラウザ間でデータは同期されません。
