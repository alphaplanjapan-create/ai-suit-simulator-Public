# 🚀 クイックスタートガイド - リアルAI画像生成版

このガイドでは、**最短5分**でVercelにデプロイしてリアルなAI画像生成機能を有効化する方法を説明します。

---

## ⚡ 5分で完了！デプロイ手順

### 1️⃣ OpenAI APIキーを取得（2分）

1. [platform.openai.com](https://platform.openai.com/) にアクセス
2. アカウント作成（無料）
3. 「API Keys」→「Create new secret key」をクリック
4. 生成されたキーをコピー（例: `sk-proj-xxxxx...`）
5. 「Billing」でクレジットカード登録 & $5〜$20チャージ

---

### 2️⃣ GitHubにプッシュ（1分）

```bash
# プロジェクトフォルダで実行
git init
git add .
git commit -m "AI Suit Simulator v2.0 with real AI image generation"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ai-suit-simulator.git
git push -u origin main
```

---

### 3️⃣ Vercelにデプロイ（1分）

1. [vercel.com](https://vercel.com/) にアクセス
2. GitHubでサインイン
3. 「Add New...」→「Project」
4. GitHubリポジトリを選択
5. 「Deploy」をクリック
6. **完了！** `https://your-project.vercel.app` が自動生成されます

---

### 4️⃣ 環境変数を設定（1分）

1. Vercel Dashboard → プロジェクト選択 → 「Settings」
2. 「Environment Variables」タブ
3. 以下を追加:

| 変数名 | 値 |
|--------|---|
| `AI_IMAGE_API_KEY` | `sk-proj-xxxxx...`（OpenAI APIキー） |
| `AI_IMAGE_API_ENDPOINT` | `https://api.openai.com/v1/images/generations` |

4. 「Save」→「Deployments」→「Redeploy」

---

## ✅ 動作確認（30秒）

1. `https://your-project.vercel.app` にアクセス
2. **STEP 1**: 「テスト用ダミー写真を追加」→ 身長175、体重70、体型:標準 → 次へ
3. **STEP 2**: 「テスト用ダミー生地を追加」→ シングル2B、レギュラー → 次へ
4. **STEP 3**: 「シミュレーション生成開始」をクリック
5. **約30秒〜2分でリアルなAI画像が6枚表示されます！** 🎉

---

## 💰 コスト

### 画像生成料金（OpenAI DALL-E 3）
- **1枚**: 約¥6-12
- **1回のシミュレーション（6枚）**: 約¥36-72

### 月間コスト例
| 使用回数 | 月額料金 |
|---------|---------|
| 10回 | ¥360-¥720 |
| 50回 | ¥1,800-¥3,600 |
| 100回 | ¥3,600-¥7,200 |

### Vercelホスティング
- **無料プラン**: 月100GB転送、十分な実行時間
- **有料プラン**: $20/月（大規模運用時）

---

## 🎯 収益化シミュレーション

### ビジネスモデル例

**顧客販売価格**: ¥1,500/回

**月50回の場合:**
- 売上: 50回 × ¥1,500 = **¥75,000**
- コスト: 50回 × ¥54 = **¥2,700**
- **利益: ¥72,300/月** 🚀

---

## 📚 詳細ドキュメント

- 📄 [DEPLOY_GUIDE.md](./DEPLOY_GUIDE.md) - 詳細なデプロイ手順
- 📖 [README.md](./README.md) - プロジェクト全体の説明
- 🎓 [USAGE.md](./USAGE.md) - 使い方ガイド
- 🔧 [AI_INTEGRATION_GUIDE.md](./AI_INTEGRATION_GUIDE.md) - AI API統合の詳細

---

## 🆘 トラブルシューティング

### ❓ 画像が表示されない

**チェックリスト:**
1. ✅ Vercel環境変数で`AI_IMAGE_API_KEY`が設定されているか
2. ✅ OpenAIの残高が$5以上あるか
3. ✅ 再デプロイしたか（Settings → Redeploy）

**確認方法:**
- ブラウザ開発者ツール（F12）→ Console → エラーメッセージを確認
- Vercel Logs（`vercel logs --follow`）でサーバー側ログを確認

---

### ❓ プレースホルダー画像しか表示されない

**原因**: APIキーが設定されていないため、フォールバック動作

**解決方法:**
1. Vercel Dashboard → Settings → Environment Variables
2. `AI_IMAGE_API_KEY`を追加
3. Redeploy

---

### ❓ 「Rate limit exceeded」エラー

**原因**: OpenAI APIのレート制限

**解決方法:**
- 数分待ってから再試行
- OpenAI ダッシュボード → Rate limits を確認
- 必要に応じて有料プランにアップグレード

---

## 🎉 おめでとうございます！

これで**リアルなAI画像生成機能を搭載したオーダースーツシミュレーター**が完成しました！

### 次のステップ
1. ✅ 実際の顧客で試してみる
2. ✅ スタッフにトレーニング
3. ✅ フィードバックを収集
4. ✅ 必要に応じてプロンプトを最適化

---

## 💡 サポート

実装で困ったことがあれば、以下を確認してください:

1. 📄 [DEPLOY_GUIDE.md](./DEPLOY_GUIDE.md) - 詳細な手順
2. 🔧 [Vercel公式ドキュメント](https://vercel.com/docs)
3. 🤖 [OpenAI API ドキュメント](https://platform.openai.com/docs)

**それでも解決しない場合は、お気軽にお問い合わせください！** 🎩✨
