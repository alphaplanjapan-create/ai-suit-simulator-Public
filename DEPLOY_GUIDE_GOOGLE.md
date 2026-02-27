# 🎨 Google AI（Gemini + Imagen 3）無料版デプロイガイド

**💰 無料で月100枚の画像生成が可能！**

このガイドでは、OpenAIの代わりに**Google AI（Imagen 3）**を使用して、**無料でリアルなAI画像生成**を実現する方法を説明します。

---

## 🎉 Google Imagen 3 の利点

| 項目 | Google Imagen 3 | OpenAI DALL-E 3 |
|------|----------------|-----------------|
| **無料枠** | ✅ **月100枚まで無料** | ❌ 最初から有料 |
| **画質** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **初期コスト** | ✅ **$0** | ❌ $5〜 |
| **超過料金** | $0.02/枚（約¥3） | $0.04-0.08/枚（約¥6-12） |
| **設定の難易度** | 🟡 やや複雑 | 🟢 簡単 |

**結論**: 月100回以下の使用なら**完全無料**で運用可能！🎉

---

## 🚀 セットアップ手順（約15分）

### ステップ1: Google Cloud プロジェクト作成（5分）

1. **Google Cloud Consoleにアクセス**
   - [console.cloud.google.com](https://console.cloud.google.com/)
   - Googleアカウントでサインイン

2. **新しいプロジェクトを作成**
   - 「プロジェクトを選択」→「新しいプロジェクト」
   - プロジェクト名: `ai-suit-simulator`
   - 「作成」をクリック

3. **Vertex AI APIを有効化**
   - 左側メニュー →「APIとサービス」→「ライブラリ」
   - 検索: `Vertex AI API`
   - 「有効にする」をクリック

4. **無料トライアルを有効化**
   - 初回は$300の無料クレジットが付与されます
   - クレジットカード登録が必要（自動課金なし）

---

### ステップ2: APIキーまたはサービスアカウント作成（5分）

#### オプションA: APIキー（簡単・推奨）

1. **APIキーを作成**
   - 左側メニュー →「APIとサービス」→「認証情報」
   - 「認証情報を作成」→「APIキー」
   - 生成されたキーをコピー（例: `AIzaSyXXXXXXXXXXXXXXXXXXXXX`）

2. **APIキーを制限（セキュリティ対策）**
   - 「APIキーを編集」
   - 「API の制限」→「キーを制限」
   - 「Vertex AI API」のみを選択
   - 保存

#### オプションB: サービスアカウント（より安全）

1. **サービスアカウント作成**
   - 「認証情報」→「認証情報を作成」→「サービスアカウント」
   - 名前: `suit-simulator-sa`
   - 役割: `Vertex AI ユーザー`
   - 完了

2. **JSONキーをダウンロード**
   - サービスアカウント一覧 → 作成したアカウントをクリック
   - 「キー」タブ →「鍵を追加」→「新しい鍵を作成」
   - JSON形式を選択 → ダウンロード

---

### ステップ3: Vercelに環境変数を設定（2分）

1. **Vercel Dashboardを開く**
   - プロジェクトを選択 → Settings → Environment Variables

2. **以下の変数を追加**

#### APIキー方式の場合:

| 変数名 | 値 |
|--------|---|
| `GOOGLE_AI_API_KEY` | `AIzaSyXXXXXXXXXXXXXXXXXXXXX` |
| `GOOGLE_PROJECT_ID` | `ai-suit-simulator` |
| `GOOGLE_LOCATION` | `us-central1` |

#### サービスアカウント方式の場合:

| 変数名 | 値 |
|--------|---|
| `GOOGLE_SERVICE_ACCOUNT_JSON` | （JSONファイルの内容全体をコピー&ペースト） |
| `GOOGLE_PROJECT_ID` | `ai-suit-simulator` |
| `GOOGLE_LOCATION` | `us-central1` |

3. **保存 → Redeploy**

---

### ステップ4: Serverless Functionを切り替え（1分）

#### api/generate-suit-image.js を削除または名前変更

```bash
# ローカルで実行
mv api/generate-suit-image.js api/generate-suit-image-openai.js.bak
```

#### Google版を有効化

```bash
# api/generate-suit-image-google.js をコピー
cp api/generate-suit-image-google.js api/generate-suit-image.js
```

#### GitHubにプッシュ

```bash
git add .
git commit -m "Switch to Google Imagen 3 API"
git push origin main
```

Vercelが自動的に再デプロイします。

---

## ✅ 動作確認

1. **デプロイされたURLにアクセス**
   - `https://your-project.vercel.app`

2. **STEP 1-3を実行**
   - ダミーデータで入力
   - 「シミュレーション生成開始」をクリック

3. **約30秒〜1分後、リアルなAI画像が表示されます！** 🎉

---

## 💰 コスト試算

### 無料枠（最初の100枚）

```
月100枚まで: 完全無料 💸
→ 約16回のシミュレーション（1回=6枚）
```

### 超過料金（101枚目以降）

```
1枚: $0.02（約¥3）
1回のシミュレーション（6枚）: $0.12（約¥18）
```

### 月間コスト例（無料枠超過後）

| 使用回数/月 | 無料分 | 有料分 | 月額料金 |
|------------|--------|--------|---------|
| 10回（60枚） | 完全無料 | - | **¥0** |
| 20回（120枚） | 100枚 | 20枚 | **¥60** |
| 50回（300枚） | 100枚 | 200枚 | **¥600** |
| 100回（600枚） | 100枚 | 500枚 | **¥1,500** |

**OpenAIと比較**:
- OpenAI: 10回 = ¥360-¥720
- Google: 10回 = **¥0** 🎉

---

## 🎯 収益化シミュレーション

### ビジネスモデル例

**顧客販売価格**: ¥1,500/回

#### 月20回使用の場合（無料枠+α）:
```
売上:   20回 × ¥1,500 = ¥30,000
コスト: 20回 × ¥3     = ¥60
----------------------------------------
利益:                 ¥29,940/月 🚀
```

#### 月50回使用の場合:
```
売上:   50回 × ¥1,500 = ¥75,000
コスト: 50回 × ¥12    = ¥600
----------------------------------------
利益:                 ¥74,400/月 🚀
```

**OpenAI（月50回）との比較**:
- OpenAI: 利益 ¥72,300/月
- Google: 利益 **¥74,400/月**（+¥2,100お得）

---

## 🔧 トラブルシューティング

### ❓ 画像が生成されない

**原因1: Vertex AI APIが有効化されていない**

```
解決方法:
1. Google Cloud Console
2. APIとサービス → ライブラリ
3. "Vertex AI API" を検索
4. 「有効にする」をクリック
```

**原因2: APIキーの権限不足**

```
解決方法:
1. 認証情報 → APIキーを編集
2. API制限で "Vertex AI API" が選択されているか確認
```

**原因3: プロジェクトIDが間違っている**

```
解決方法:
1. Google Cloud Console → プロジェクト情報
2. プロジェクトIDをコピー
3. Vercel環境変数 GOOGLE_PROJECT_ID を更新
```

---

### ❓ 「quota exceeded」エラー

**原因**: 無料枠100枚を超過

```
解決方法:
1. Google Cloud Console → 請求
2. 使用量を確認
3. 翌月まで待つ or 有料プランに移行
```

---

### ❓ 認証エラー

**原因**: APIキーまたはサービスアカウントの設定ミス

```
解決方法:
1. Vercel環境変数を再確認
2. APIキーを再生成
3. サービスアカウントJSONを再ダウンロード
```

---

## 📊 OpenAI vs Google 比較表

| 項目 | Google Imagen 3 | OpenAI DALL-E 3 |
|------|----------------|-----------------|
| **無料枠** | ✅ 月100枚 | ❌ なし |
| **初期コスト** | ✅ $0 | ❌ $5〜 |
| **画質** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **超過料金** | ¥3/枚 | ¥6-12/枚 |
| **設定難易度** | 🟡 やや複雑 | 🟢 簡単 |
| **推奨利用者** | 月100回以下 | 月100回以上 |

---

## 🎉 まとめ

### ✅ Google Imagen 3 を選ぶべき人

- 月100回（600枚）以下の使用
- 初期コストを抑えたい
- Google Cloudを使い慣れている

### ✅ OpenAI DALL-E 3 を選ぶべき人

- 月100回以上の大量使用
- シンプルな設定を好む
- OpenAIエコシステムを使用中

---

## 📚 関連ドキュメント

- [Google Vertex AI ドキュメント](https://cloud.google.com/vertex-ai/docs)
- [Imagen API リファレンス](https://cloud.google.com/vertex-ai/docs/generative-ai/image/overview)
- [料金ページ](https://cloud.google.com/vertex-ai/pricing)

---

## 💡 次のステップ

1. ✅ Google Cloud プロジェクト作成
2. ✅ Vertex AI API有効化
3. ✅ APIキー取得
4. ✅ Vercel環境変数設定
5. ✅ デプロイ & テスト

**完全無料で月100回のAI画像生成が可能になります！** 🎉

---

**質問や追加サポートが必要な場合は、いつでもお知らせください！** 🚀✨
