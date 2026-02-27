# 🍌 Genspark Native版 使い方ガイド

**Genspark内で直接AI画像生成！デプロイ不要！**

---

## 🎯 Genspark Native版とは？

**Genspark内のプレビュー機能を使って、直接AI画像生成を行う方法です。**

### ✅ メリット

- ✅ **デプロイ不要**（Vercel不要）
- ✅ **APIキー不要**
- ✅ **コスト0円**
- ✅ **設定0秒**
- ✅ **今すぐ使える**

### ⚠️ デメリット

- ⚠️ Genspark内でしか動かない
- ⚠️ 外部URLでは使えない
- ⚠️ GensparkがPublic APIを提供するまでプレースホルダー表示

---

## 🚀 使い方（0秒で完了）

### 現在の設定

`js/app.js` の設定:

```javascript
// 🍌 Genspark専用モード（Genspark内で実行時のみtrue）
const USE_GENSPARK_NATIVE = true; // すでにON！
```

✅ **設定済み！何もする必要はありません！**

---

## 📍 現在の動作

### Genspark内（このプレビュー画面）

1. **STEP 1-2**: ダミーデータで入力
2. **STEP 3**: 「シミュレーション生成開始」をクリック
3. **結果**: プレースホルダー画像が表示される

**理由**: GensparkがPublic APIをまだ提供していないため

---

## 🔮 将来の動作（Genspark API公開後）

Gensparkが画像生成APIを公開したら、以下のコードが自動的に動作します：

```javascript
// Genspark提供の画像生成関数
const imageUrl = await window.generateAIImage({
    prompt: prompt,
    aspect_ratio: '3:4',
    image_size: '2k',
    model: 'nano-banana-pro',
    reference_images: [customerPhoto, fabricImage]
});
```

**その時点で、自動的にリアルなAI画像が生成されます！** 🎉

---

## 💡 今すぐリアルなAI画像を生成したい場合

### オプション1: OpenAI DALL-E 3（推奨）

`js/app.js` の設定を変更:

```javascript
// 🍌 Genspark専用モード
const USE_GENSPARK_NATIVE = false; // OFFに変更

// AI画像生成の有効/無効
const USE_REAL_AI = true; // ONのまま
```

**その後**:
1. Vercelにデプロイ
2. OpenAI APIキーを設定
3. リアルなAI画像生成が動作

📄 詳細: [`DEPLOY_GUIDE.md`](./DEPLOY_GUIDE.md)

---

### オプション2: このまま使う（デモ版）

**現状のまま、プレースホルダー画像で使用**

- ✅ UI/UX確認
- ✅ フロー確認
- ✅ デモ・プレゼン
- ✅ スタッフトレーニング

**実際の画像生成は後回しにする**

---

## 🎯 推奨フロー

### フェーズ1: Genspark内でデモ（現在）

```
✅ UI/UXを確認
✅ フローを確認
✅ スタッフに見せてフィードバック収集
```

### フェーズ2: OpenAIで本番運用（次）

```
1. Vercelにデプロイ
2. OpenAI APIキー設定
3. リアルなAI画像生成
4. 顧客に提供開始
```

---

## 📊 比較表

| 項目 | Genspark Native | OpenAI DALL-E 3 |
|------|----------------|-----------------|
| **デプロイ** | 不要 | 必要 |
| **APIキー** | 不要 | 必要 |
| **コスト** | ¥0 | ¥36-72/回 |
| **画像** | プレースホルダー | リアル |
| **使用環境** | Genspark内のみ | どこでも |

---

## 🎉 まとめ

### 現在の状況

- ✅ Genspark Native版を実装済み
- ⚠️ GensparkのPublic APIがまだないため、プレースホルダー表示
- ✅ UI/UXは完全に動作

### 次のステップ

**選択肢A**: このままデモとして使用  
**選択肢B**: OpenAI版でリアル画像生成開始

**どちらを選びますか？** 🤔

---

**質問があればいつでもお知らせください！** 🍌✨
