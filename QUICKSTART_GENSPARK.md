# 🍌 Genspark版 3分クイックスタート

**最も簡単な方法！Gensparkの画像生成APIを使う**

---

## ⚡ 3分で完了！

### ステップ1: Genspark APIキーを取得（1分）

1. **Gensparkにアクセス**
   ```
   https://www.genspark.ai/dashboard
   ```

2. **API Keysセクションに移動**

3. **「Create API Key」をクリック**
   - 名前: `AI Suit Simulator`
   - 権限: `Image Generation`

4. **キーをコピー**
   ```
   gs_xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```

---

### ステップ2: デプロイ（1分）

**ターミナルで実行**

```bash
# Genspark版を使用
cp api/generate-suit-image-genspark.js api/generate-suit-image.js

# Git push
git add .
git commit -m "Use Genspark nano-banana"
git push origin main
```

---

### ステップ3: Vercel環境変数（1分）

1. **Vercel Dashboard → Settings → Environment Variables**

2. **追加**

| 変数名 | 値 |
|--------|---|
| `GENSPARK_API_KEY` | `gs_xxxxx...` |
| `GENSPARK_API_ENDPOINT` | `https://api.genspark.ai/v1/images/generate` |

3. **Redeploy**

---

## ✅ 完了！

デプロイされたURLでテストしてみてください！

**詳細**: 📄 [`DEPLOY_GUIDE_GENSPARK.md`](./DEPLOY_GUIDE_GENSPARK.md)
