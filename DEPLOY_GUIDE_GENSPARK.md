# 🍌 Genspark nano-banana デプロイガイド

**最も簡単！Gensparkの画像生成APIを使ってリアルなAI画像を生成**

---

## 🎉 Genspark nano-banana の利点

| 項目 | Genspark nano-banana | OpenAI DALL-E 3 | Google Imagen 3 |
|------|---------------------|-----------------|-----------------|
| **設定の簡単さ** | ✅ **超簡単** | 🟢 簡単 | 🟡 やや複雑 |
| **APIキー取得** | ✅ **Gensparkで即取得** | 要OpenAIアカウント | 要Google Cloudセットアップ |
| **地域制限** | ✅ **なし** | なし | あり（日本不可の場合あり） |
| **画質** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **複数画像参照** | ✅ 最大14枚 | ❌ 不可 | ❌ 不可 |
| **料金** | 従量課金 | 従量課金 | 月100枚無料 |

**結論**: **設定が最も簡単！Gensparkユーザーなら即使える！** 🚀

---

## 🚀 セットアップ手順（約3分）

### ステップ1: Genspark APIキーを取得（1分）

1. **Gensparkダッシュボードにアクセス**
   ```
   https://www.genspark.ai/dashboard
   ```

2. **「API Keys」または「Settings」に移動**

3. **新しいAPIキーを生成**
   - 「Create API Key」をクリック
   - 名前: `AI Suit Simulator`
   - 権限: `Image Generation` を有効化

4. **生成されたキーをコピー**
   ```
   gs_xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```
   ⚠️ **このキーを保存してください！**

---

### ステップ2: プロジェクトにGenspark版を適用（1分）

**ターミナルまたはコマンドプロンプトで実行**

```bash
# プロジェクトフォルダに移動
cd /path/to/ai-suit-simulator

# Genspark版をメインに設定
cp api/generate-suit-image-genspark.js api/generate-suit-image.js

# Gitにコミット
git add .
git commit -m "Use Genspark nano-banana API"
git push origin main
```

Vercelが自動的に再デプロイします（約30秒）。

---

### ステップ3: Vercelに環境変数を設定（1分）

1. **Vercel Dashboardを開く**
   ```
   https://vercel.com/dashboard
   ```

2. **プロジェクトを選択 → Settings → Environment Variables**

3. **以下の変数を追加**

#### 必須の環境変数

| 変数名 | 値 |
|--------|---|
| `GENSPARK_API_KEY` | `gs_xxxxxxxxxxxxxxxxxxxxxxxxxxxxx` |
| `GENSPARK_API_ENDPOINT` | `https://api.genspark.ai/v1/images/generate` |

4. **保存 → Redeploy**
   - 「Deployments」タブ
   - 最新デプロイの「...」→「Redeploy」

✅ **完了！** すぐに使えます！

---

## 🎯 動作確認（1分）

1. **デプロイされたURLにアクセス**
   ```
   https://your-project.vercel.app
   ```

2. **STEP 1-2をダミーデータで入力**

3. **STEP 3で「シミュレーション生成開始」をクリック**

4. **約20〜40秒後、リアルなAI画像が表示！** 🎉

---

## 💰 料金について

### Gensparkの料金体系

詳細は[Genspark Pricing](https://www.genspark.ai/pricing)を参照してください。

**一般的な料金例**:
- 画像生成: 従量課金
- 無料トライアルクレジットが提供される場合あり

**OpenAIやGoogleと比較して競争力のある価格設定**

---

## 🌟 Genspark nano-banana の特徴

### 1. **マルチ画像参照（最大14枚）**
```javascript
image_urls: [
    customerPhoto1,
    customerPhoto2, // 複数の顔写真
    fabricImage1,
    fabricImage2    // 複数の生地画像
]
```

### 2. **高解像度対応（最大4K）**
```javascript
image_size: '4k' // 0.5k, 1k, 2k, 4k
```

### 3. **アスペクト比の柔軟性**
```javascript
aspect_ratio: '3:4' // スーツ着用写真に最適
// 他: '1:1', '4:3', '16:9', '9:16', '2:3', '3:2', 'auto'
```

### 4. **モデル選択**
```javascript
model: 'nano-banana-pro' // 最高品質
// または
model: 'nano-banana-2'   // 高速・効率的
```

---

## 🎨 プロンプトのカスタマイズ

Genspark nano-bananaは**日本語プロンプトにも対応**していますが、英語プロンプトの方が高品質な結果が得られます。

### 現在のプロンプト例
```javascript
Professional studio photograph of a sophisticated Japanese businessman in his 30s,
wearing an impeccably tailored navy blue solid single-breasted two-button suit,
standing straight facing camera, professional pose, full body shot,
premium Italian wool fabric, crisp white dress shirt, silk tie,
high-end fashion photography lighting, photorealistic, 8K resolution
```

### カスタマイズ方法

`api/generate-suit-image-genspark.js` の `generatePrompt()` 関数を編集してください。

---

## 📊 他のサービスとの比較

| 項目 | Genspark | OpenAI | Google |
|------|----------|--------|--------|
| **設定時間** | **3分** | 5分 | 15分 |
| **地域制限** | **なし** | なし | あり |
| **複数画像入力** | **✅ 14枚** | ❌ | ❌ |
| **日本語UI** | ✅ | ✅ | ✅ |
| **無料枠** | クレジット制 | なし | 月100枚 |

---

## ❓ トラブルシューティング

### 画像が表示されない

**チェック1: 環境変数**
```
Vercel → Settings → Environment Variables
GENSPARK_API_KEY が正しく設定されているか確認
```

**チェック2: APIキーの権限**
```
Gensparkダッシュボード → API Keys
"Image Generation" 権限が有効か確認
```

**チェック3: ブラウザコンソール**
```
F12 → Console タブ
エラーメッセージを確認
```

**チェック4: Vercelログ**
```
Vercel Dashboard → Deployments → Function Logs
```

---

### 「API error」が表示される

**原因1: APIキーが無効**
```
解決方法:
Gensparkダッシュボードで新しいAPIキーを生成
Vercel環境変数を更新 → Redeploy
```

**原因2: クォータ超過**
```
解決方法:
Gensparkダッシュボードで使用量を確認
必要に応じてプランをアップグレード
```

---

### プレースホルダー画像しか表示されない

**原因: 環境変数が設定されていない**
```
解決方法:
1. Vercel → Settings → Environment Variables
2. GENSPARK_API_KEY を追加
3. Redeploy
```

---

## 🎯 nano-banana-pro vs nano-banana-2

### nano-banana-pro（推奨）
- ✅ **最高品質**
- ✅ マルチ画像融合
- ✅ キャラクター一貫性
- ✅ 最大2K/4K解像度
- ⚠️ やや時間がかかる（30-60秒）

### nano-banana-2
- ✅ **高速**（20-40秒）
- ✅ 効率的
- ✅ Gemini 3.1 Flash ベース
- ✅ Google検索グラウンディング
- ⚠️ 品質はproよりやや劣る

**推奨**: まず **nano-banana-pro** を試し、速度が必要なら **nano-banana-2** に切り替え。

---

## 📝 設定ファイル例

### .env.example に追加

```bash
# Genspark nano-banana API（推奨）
GENSPARK_API_KEY=gs_xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
GENSPARK_API_ENDPOINT=https://api.genspark.ai/v1/images/generate
```

---

## 🎉 まとめ

### ✅ Genspark nano-banana を選ぶべき理由

1. **超簡単セットアップ**（3分で完了）
2. **地域制限なし**
3. **複数画像参照可能**（顔+生地を同時に）
4. **高品質**（nano-banana-pro）
5. **Gensparkユーザーならすぐ使える**

### 🚀 次のステップ

1. ✅ Genspark APIキーを取得
2. ✅ Vercel環境変数を設定
3. ✅ デプロイ
4. ✅ テスト実行
5. ✅ 本番運用開始

---

## 💡 サポート

Gensparkの詳細ドキュメント:
- [Genspark API Documentation](https://www.genspark.ai/docs)
- [Image Generation Guide](https://www.genspark.ai/docs/image-generation)

**質問があればいつでもお知らせください！** 🍌✨

---

**Gensparkで最も簡単にリアルなAI画像生成を始めましょう！** 🚀
