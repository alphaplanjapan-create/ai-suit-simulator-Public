# 🚀 Vercelデプロイガイド - AI画像生成統合版

このガイドでは、オーダースーツAIスタイリングシミュレーターを**Vercelにデプロイ**して、**リアルなAI画像生成機能**を有効化する手順を説明します。

---

## 📋 目次

1. [前提条件](#前提条件)
2. [Vercelへのデプロイ手順](#vercelへのデプロイ手順)
3. [AI画像生成APIの設定](#ai画像生成apiの設定)
4. [動作確認](#動作確認)
5. [トラブルシューティング](#トラブルシューティング)
6. [コスト試算](#コスト試算)

---

## 前提条件

### 必要なもの

- ✅ **GitHubアカウント** - プロジェクトをGitHubにホスト
- ✅ **Vercelアカウント** - 無料プランで開始可能（[vercel.com](https://vercel.com/)）
- ✅ **AI画像生成APIキー** - OpenAI DALL-E 3など（後述）

### 推奨するAI画像生成サービス

| サービス | 画像単価 | 品質 | 推奨度 |
|---------|---------|------|--------|
| **OpenAI DALL-E 3** | ~$0.04-0.08/枚 | ★★★★★ | ⭐⭐⭐⭐⭐ |
| **Midjourney API** | ~$0.05-0.10/枚 | ★★★★★ | ⭐⭐⭐⭐ |
| **Replicate (Stable Diffusion)** | ~$0.005-0.02/枚 | ★★★★ | ⭐⭐⭐⭐ |
| **Stability AI** | ~$0.01-0.03/枚 | ★★★★ | ⭐⭐⭐⭐ |

**おすすめ**: OpenAI DALL-E 3（品質が高く、簡単に統合可能）

---

## Vercelへのデプロイ手順

### ステップ1: プロジェクトをGitHubにプッシュ

1. **GitHubで新規リポジトリを作成**
   - リポジトリ名: `ai-suit-simulator` など
   - 公開/非公開: お好みで選択

2. **ローカルプロジェクトをGitにコミット**

```bash
# プロジェクトフォルダで実行
git init
git add .
git commit -m "Initial commit: AI Suit Simulator with Vercel Functions"
```

3. **GitHubリポジトリにプッシュ**

```bash
git remote add origin https://github.com/YOUR_USERNAME/ai-suit-simulator.git
git branch -M main
git push -u origin main
```

---

### ステップ2: Vercelにインポート

1. **Vercelにログイン**
   - [vercel.com](https://vercel.com/) にアクセス
   - GitHubアカウントでサインイン

2. **新しいプロジェクトをインポート**
   - 「Add New...」→「Project」をクリック
   - 「Import Git Repository」から先ほど作成したリポジトリを選択

3. **プロジェクト設定**
   - **Framework Preset**: Other（静的サイト）
   - **Root Directory**: `.`（デフォルト）
   - **Build Command**: (空欄でOK)
   - **Output Directory**: `.`（デフォルト）

4. **デプロイ開始**
   - 「Deploy」ボタンをクリック
   - 約30秒〜1分でデプロイ完了

5. **デプロイ完了**
   - `https://your-project-name.vercel.app` が自動生成されます

---

## AI画像生成APIの設定

### ステップ3: OpenAI APIキーを取得

1. **OpenAIアカウント作成**
   - [platform.openai.com](https://platform.openai.com/) にアクセス
   - アカウントを作成（無料）

2. **APIキーを生成**
   - ダッシュボード → 「API Keys」→「Create new secret key」
   - 生成されたキーをコピー（例: `sk-proj-xxxxxxxxxxxxx`）
   - ⚠️ **重要**: このキーは一度しか表示されないので、必ず保存

3. **料金設定**
   - 「Billing」→「Payment methods」でクレジットカード登録
   - 初回$5〜$20をチャージ推奨（1枚約$0.04-0.08）

---

### ステップ4: Vercelに環境変数を設定

1. **Vercelプロジェクト設定を開く**
   - Vercelダッシュボード → プロジェクト選択 → 「Settings」

2. **環境変数を追加**
   - 「Environment Variables」タブを選択
   - 以下の変数を追加:

#### 必須の環境変数

| 変数名 | 値 | 説明 |
|--------|---|------|
| `AI_IMAGE_API_KEY` | `sk-proj-xxxxxxxxxxxxx` | OpenAI APIキー |
| `AI_IMAGE_API_ENDPOINT` | `https://api.openai.com/v1/images/generations` | OpenAI DALL-E 3エンドポイント |

#### 追加（オプション）

| 変数名 | 値 | 説明 |
|--------|---|------|
| `NODE_ENV` | `production` | 本番環境フラグ |

3. **保存して再デプロイ**
   - 「Save」をクリック
   - 「Deployments」タブ → 「Redeploy」（最新のコミットを再デプロイ）

---

### ステップ5: `api/generate-suit-image.js` の確認

Vercelは自動的に `/api/` フォルダ内のファイルをServerless Functionとして認識します。

#### 確認ポイント

```javascript
// api/generate-suit-image.js の重要部分

// 環境変数からAPIキーを取得
const API_KEY = process.env.AI_IMAGE_API_KEY;
const API_ENDPOINT = process.env.AI_IMAGE_API_ENDPOINT || 'https://api.openai.com/v1/images/generations';

// OpenAI DALL-E 3 API呼び出し
const aiResponse = await fetch(API_ENDPOINT, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
    },
    body: JSON.stringify({
        model: 'dall-e-3',
        prompt: prompt,
        n: 1,
        size: '1024x1024',
        quality: 'hd',
        style: 'vivid'
    })
});
```

✅ **このコードはすでに実装済みです！**

---

## 動作確認

### ステップ6: デプロイされたアプリをテスト

1. **デプロイされたURLにアクセス**
   - `https://your-project-name.vercel.app`

2. **STEP 1: 顧客情報入力**
   - 「テスト用ダミー写真を追加」をクリック
   - 身長: 175cm、体重: 70kg、体型: 標準を入力
   - 「次へ：スーツデザイン設定」をクリック

3. **STEP 2: スーツデザイン設定**
   - 「テスト用ダミー生地を追加」をクリック
   - スーツスタイル: シングル2B
   - シルエット: レギュラー
   - 「次へ：シミュレーション生成」をクリック

4. **STEP 3: AI画像生成**
   - 「シミュレーション生成開始」をクリック
   - プログレスバーが表示され、AI画像生成が開始されます
   - ⏱️ **所要時間**: 約30秒〜2分（画像6枚分）

5. **STEP 4: 結果確認**
   - リアルなAI生成スーツ着用画像が6枚表示されます
   - 「顧客向けレポート」「スタッフ用アドバイス」「プレゼンスライド」を確認

---

## トラブルシューティング

### ❓ 画像が表示されない

**原因1: APIキーが設定されていない**

```
✅ 解決方法:
1. Vercel → Settings → Environment Variables
2. AI_IMAGE_API_KEY が正しく設定されているか確認
3. 再デプロイ（Deployments → Redeploy）
```

**原因2: APIクォータ不足**

```
✅ 解決方法:
1. OpenAI ダッシュボード → Billing
2. 残高を確認（最低$5チャージ推奨）
```

**原因3: CORS エラー**

```
✅ 解決方法:
1. ブラウザのコンソールを確認（F12 → Console）
2. api/generate-suit-image.js のCORSヘッダーが正しいか確認
3. 既に実装済みなので、通常は問題なし
```

---

### ❓ プレースホルダー画像が表示される

**原因: APIキーが設定されていないためフォールバック動作**

```
✅ 解決方法:
1. Vercel環境変数を確認
2. AI_IMAGE_API_KEY を設定
3. 再デプロイ
```

**デモモードの場合**

```javascript
// js/app.js の設定確認
const USE_REAL_AI = true; // true になっているか確認
```

---

### ❓ 「API error」が表示される

**原因: OpenAI APIのレート制限またはエラー**

**確認方法:**

```bash
# Vercelのログを確認
vercel logs --follow
```

**よくあるエラー:**

1. **Rate limit exceeded**
   - 短時間に大量リクエスト → 数分待ってから再試行

2. **Insufficient quota**
   - 残高不足 → OpenAI Billingでチャージ

3. **Invalid API key**
   - APIキーが間違っている → 再取得して設定

---

## コスト試算

### OpenAI DALL-E 3 料金

```
画像1枚: 約$0.04〜$0.08（約6〜12円）
1回のシミュレーション: 6枚 = 約$0.24〜$0.48（約36〜72円）
```

### 月間コスト例

| 使用回数/月 | 画像枚数 | 料金（USD） | 料金（JPY） |
|------------|----------|-------------|-------------|
| 10回 | 60枚 | $2.40〜$4.80 | ¥360〜¥720 |
| 50回 | 300枚 | $12〜$24 | ¥1,800〜¥3,600 |
| 100回 | 600枚 | $24〜$48 | ¥3,600〜¥7,200 |
| 500回 | 3,000枚 | $120〜$240 | ¥18,000〜¥36,000 |

### Vercelホスティング料金

- **無料プラン（Hobby）**: 
  - 帯域幅: 100GB/月
  - Serverless Function実行: 100GB-Hours/月
  - **ほとんどの場合、これで十分**

- **有料プラン（Pro）**: $20/月
  - より高い帯域幅と実行時間
  - チーム機能

---

## 収益化シミュレーション

### ビジネスモデル例

**顧客への販売価格**

- 1回のシミュレーション: **¥1,000〜¥2,000**
- あなたのコスト: **¥36〜¥72**
- **利益**: **¥928〜¥1,928**

**月間収益例（50回使用）**

```
売上: 50回 × ¥1,500 = ¥75,000
コスト: 50回 × ¥54 = ¥2,700
利益: ¥72,300/月
```

---

## 📞 次のステップ

### 実装完了後

1. ✅ デプロイ成功
2. ✅ AI画像生成動作確認
3. ⏳ スタッフへのトレーニング
4. ⏳ 店頭でのテスト運用
5. ⏳ 顧客フィードバック収集

### さらなる改善案

- 🎨 **画像品質の向上** - プロンプトチューニング
- 🗄️ **データベース統合** - 顧客情報の永続化
- 📧 **メール送信機能** - レポート自動送信
- 🌐 **多言語対応** - 英語・中国語等
- 📊 **アナリティクス** - Google Analyticsで使用状況追跡

---

## 💡 サポート

実装で困ったことがあればお気軽にお知らせください！

- APIキーの設定方法
- デプロイエラーの解決
- プロンプトの最適化
- コスト削減方法

すべてサポートします！🎩✨

---

## 📚 関連ドキュメント

- [Vercel公式ドキュメント](https://vercel.com/docs)
- [OpenAI API ドキュメント](https://platform.openai.com/docs)
- [DALL-E 3 ガイド](https://platform.openai.com/docs/guides/images)
- [Serverless Functions](https://vercel.com/docs/functions/serverless-functions)

---

**おめでとうございます！🎉**

これでリアルなAI画像生成機能を搭載したオーダースーツシミュレーターが完成しました！

デプロイして、素晴らしい顧客体験を提供しましょう！
