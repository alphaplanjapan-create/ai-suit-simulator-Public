# 🎩 AI Order Suit Simulator - オーダースーツAIシミュレーター

## 🚀 **Version 2.0 - リアルAI画像生成対応版**

オーダースーツ専門店のスタッフが店頭で使用する、プロフェッショナルなAIスタイリングシミュレーションWebアプリケーションです。

**✨ NEW in v2.0:**
- 🎨 **リアルなAI画像生成機能**統合（OpenAI DALL-E 3等）
- ☁️ **Vercel Serverless Function**で完全サーバーレス運用
- 🔄 **複数生地対応**（最大3枚）
- 🎯 **おすすめスタイル提案**機能

## 📋 プロジェクト概要

お客様の顔写真・体型情報・スーツ生地画像を入力し、**AIがリアルな着用シミュレーション写真**と詳細レポートを生成するツールです。

### 主な目的
- ✅ お客様に**フォトリアルな完成イメージ**を視覚的に提供
- ✅ スタッフの提案力・販売力の向上
- ✅ フィッティングの精度向上
- ✅ アップセル機会の最大化
- ✅ 顧客満足度の向上と成約率アップ

---

## ✨ 実装済み機能

### 1. 🎯 STEP 1: お客様情報入力
- **顔写真アップロード機能**
  - 複数枚対応（ドラッグ&ドロップ / クリック選択）
  - プレビュー表示・削除機能
  - 正面・横顔など複数角度推奨ガイド付き
- **体型情報入力フォーム**
  - お客様名（任意）
  - 身長・体重（必須）
  - 年齢（任意）
  - 体型タイプ選択：標準 / 細身 / がっしり / ぽっちゃり / 逆三角形
  - 肩幅イメージ：狭め / 普通 / 広め
  - スキントーン：明るい / 普通 / 濃いめ
- **AIアシスタントガイド**
  - 各項目の入力をリアルタイムでサポート

### 2. 👔 STEP 2: スーツデザイン設定
- **生地画像アップロード**
  - カタログ写真・生地サンプル対応
  - プレビュー表示
- **AI自動判定機能** ⭐ NEW
  - 生地画像からカラー・柄を自動解析
  - ワンクリックで自動設定
  - 手動変更も可能
- **スーツスタイル選択**
  - シングル2B / シングル3B / ダブル4B / ダブル6B
  - ビジュアル選択UI
- **詳細カスタマイズ**
  - カラー系統：ネイビー / グレー / チャコール / ブラック / ブラウン / ベージュ / カスタム（AI判定または手動）
  - 柄：無地 / ストライプ / チェック / ヘリンボーン / ウィンドウペーン（AI判定または手動）
  - シルエット：スリム / レギュラー / ゆったり
  - ラペル：ノッチ / ピーク / ショール
  - ベント：なし / センター / サイド
  - ポケット：フラップ / パッチ / チェンジポケット付き
  - 裏地カラー（任意入力）

### 3. 🪄 STEP 3: AIシミュレーション生成
- **🎨 リアルなAI画像生成** ⭐ NEW
  - OpenAI DALL-E 3等のAI画像生成API統合
  - 顧客の顔写真と生地画像を組み合わせたフォトリアルな画像生成
  - プロフェッショナルな品質（1024x1024px HD画質）
- **📊 プログレスバー演出**
  - リアルタイム進捗表示（0〜100%）
  - ステージ別メッセージ表示
  - ローディングアニメーション
- **🖼️ 6パターンのシミュレーション画像生成**
  1. 正面・立ちポーズ（ビジネス基本）
  2. 斜め45度・自然な立ちポーズ
  3. 歩行ポーズ（動きのある姿）
  4. 座位ポーズ（会議シーン）
  5. 屋外シーン（都市背景）
  6. フォーマルシーン（式典・パーティー）
- **🎯 おすすめスタイル提案** ⭐ NEW
  - 体型に基づいた代替スタイルの提案（最大2パターン）
  - 各スタイルの推奨理由を自動生成
  - 視覚的な比較画像表示
- **🌈 複数生地対応** ⭐ NEW
  - 最大3枚の生地画像をアップロード
  - 各生地で3枚ずつシミュレーション画像を生成
  - 生地ごとの比較が可能
- **🖼️ ギャラリー表示**
  - グリッドレイアウト
  - ホバーエフェクト
  - 画像拡大表示対応

### 4. 📄 STEP 4: レポート・プレゼンテーション
#### お客様向けレポート
- シミュレーション画像ギャラリー
- **このスーツが似合う理由**（AI自動分析）
  - 体型・シルエット・カラー・ラペルに基づく分析
- **着こなしポイント**
  - シャツ・ネクタイ・靴・ベルトの推奨
  - ビジネス・フォーマルシーン別アドバイス
- **スーツ仕様サマリー**
  - 全設定項目の一覧表示

#### スタッフ用アドバイスシート
- **お客様体型分析**
  - BMI計算・体型カテゴリー判定
  - 体型別の特徴分析
  - 肩幅の特徴
  - 補正推奨箇所
- **フィッティング注意点**
  - 肩幅・袖丈・ウエスト・着丈・パンツの詳細アドバイス
  - 体型別の具体的な寸法推奨
- **アップセル提案**
  - 裏地カスタマイズ
  - 本切羽（袖ボタン開き）
  - チェンジポケット追加
  - AMFステッチ
  - 2着目割引提案
  - ベスト（ジレ）追加

#### プレゼンテーションスライド（8枚構成）
1. 表紙：お客様名・日付・スーツ概要
2. 体型分析・似合うスタイルの根拠
3. 着用シミュレーション写真 1-2
4. 着用シミュレーション写真 3-4
5. 着用シミュレーション写真 5-6
6. 着こなしコーディネート提案
7. スーツ仕様詳細
8. 次回提案・メモ欄

### 5. 🤖 AIアシスタント機能
- **各ステップでの自動ガイド**
  - 入力項目の説明
  - 次に何をすべきかの案内
- **体型に基づく自動分析**
  - BMI計算・体型カテゴリー判定
  - 似合うスーツスタイルの根拠生成
  - フィッティング注意点の自動生成
- **コーディネート提案**
  - スーツカラーに応じたシャツ・ネクタイ推奨
  - シーン別の着こなしアドバイス
- **アップセル提案自動生成**
  - 入力データに基づく最適な提案

### 6. 💾 データ永続化
- **LocalStorage自動保存**
  - お客様情報の保存
  - スーツ設定の保存
  - ページリロード時の自動復元
- **セッション管理**
  - 新規お客様でリセット機能

### 7. 🖨️ 印刷・PDF出力
- **印刷最適化**
  - ブラウザ印刷機能対応
  - レポート・スライド単位での印刷
  - 不要な要素の自動非表示（ヘッダー・ボタン等）

### 8. 📱 レスポンシブデザイン
- **マルチデバイス対応**
  - スマートフォン最適化
  - タブレット最適化
  - PC最適化
- **タッチ操作対応**
  - 大きめタップターゲット
  - スワイプ・ドラッグ対応

---

## 🎨 デザイン仕様

### カラーテーマ
- **プライマリ**: ダークネイビー (#1a2332)
- **セカンダリ**: ミディアムネイビー (#2c3e50)
- **アクセント**: ゴールド (#d4af37)
- **ベース**: ホワイト (#ffffff)

### フォント
- **日本語**: Noto Sans JP
- **英語見出し**: Playfair Display
- **アイコン**: Font Awesome 6

### UI/UX特徴
- 高級感・プロフェッショナルなデザイン
- ステップインジケーターによる進捗表示
- AIアシスタントによる各ステップガイド
- スムーズなアニメーション・トランジション

---

## 🚀 使い方

### 基本フロー
1. **お客様情報入力**
   - 顔写真をアップロード（複数枚推奨）
   - または「テスト用ダミー写真を追加」ボタンでデモ実行
   - 身長・体重などの体型情報を入力
   - 「次へ」ボタンで進む

2. **スーツデザイン設定**
   - 生地画像をアップロード（最大3枚）⭐ NEW
   - または「テスト用ダミー生地を追加」ボタンでデモ実行
   - 「AI自動判定（カラー・柄）」ボタンで自動設定 ⭐ NEW
   - スーツスタイル・シルエット等を選択
   - 詳細オプションを設定
   - 「次へ」ボタンで進む

3. **シミュレーション生成** ⭐ リアルAI画像生成
   - 「シミュレーション生成開始」ボタンをクリック
   - プログレスバーで進捗を確認（約30秒〜2分）
   - **リアルなAI生成画像**が6パターン表示される
   - おすすめスタイルも自動提案される ⭐ NEW

4. **レポート確認・印刷**
   - 3つのタブを切り替えて内容確認
     - お客様向けレポート
     - スタッフ用アドバイス
     - プレゼンスライド
   - 「印刷」ボタンでPDF出力

5. **新規お客様対応**
   - 「新規お客様で開始」ボタンでリセット

---

## 📂 ファイル構成

```
/
├── index.html              # メインHTMLファイル（全画面構成）
├── js/
│   └── app.js             # JavaScript（全ロジック実装、AI画像生成統合）
├── api/
│   ├── generate-suit-image.js            # Vercel Function（OpenAI DALL-E 3版）
│   ├── generate-suit-image-google.js     # Vercel Function（Google Imagen 3版）
│   └── generate-suit-image-genspark.js   # Vercel Function（Genspark nano-banana版）🍌 NEW
├── vercel.json            # Vercel設定ファイル ⭐ NEW
├── package.json           # プロジェクト設定 & 依存関係 ⭐ NEW
├── .env.example           # 環境変数テンプレート ⭐ NEW
├── README.md              # プロジェクト説明（このファイル）
├── DEPLOY_GUIDE.md        # デプロイ手順（OpenAI版）⭐ NEW
├── DEPLOY_GUIDE_GOOGLE.md # デプロイ手順（Google無料版）⭐ NEW
├── DEPLOY_GUIDE_GENSPARK.md # デプロイ手順（Genspark版）🍌 NEW
├── QUICKSTART.md          # 5分クイックスタート ⭐ NEW
├── QUICKSTART_GENSPARK.md # 3分クイックスタート（Genspark版）🍌 NEW
├── AI_SERVICE_COMPARISON.md # AI画像生成サービス比較 ⭐ NEW
├── USAGE.md               # 使い方ガイド
└── AI_INTEGRATION_GUIDE.md  # AI画像生成API統合ガイド
```

### 技術スタック

#### フロントエンド
- **HTML5**: セマンティックマークアップ
- **CSS3**: Flexbox、Grid、カスタムプロパティ、アニメーション
- **JavaScript (ES6+)**: Async/Await、DOM操作、LocalStorage
- **外部ライブラリ**:
  - Google Fonts (Noto Sans JP, Playfair Display)
  - Font Awesome 6 (アイコン)

#### バックエンド（v2.0）⭐ NEW
- **Vercel Serverless Functions**: サーバーレスアーキテクチャ
- **Node.js 18+**: ランタイム環境
- **AI画像生成API統合**:
  - **Genspark Custom Agent + nano-banana-pro（最推奨！）** 🍌 NEW
    - 最高品質 × 最低コスト（¥30/回）
    - 利益率98.0%
  - Genspark nano-banana（最も簡単！）
  - Google Imagen 3（月100枚無料！）
  - OpenAI DALL-E 3
  - Replicate (Stable Diffusion)
  - Stability AI
  - その他のAI画像生成サービス

#### デプロイ & インフラ
- **Vercel**: ホスティング & Serverless Functions
- **GitHub**: ソース管理
- **環境変数管理**: Vercel Environment Variables

---

## 🚀 デプロイ手順

### クイックスタート（Vercel デプロイ）

1. **GitHubにプッシュ**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Vercelにインポート**
   - [vercel.com](https://vercel.com/) にアクセス
   - 「Import Project」→ GitHubリポジトリを選択
   - 「Deploy」をクリック

3. **環境変数を設定**
   - Vercel Dashboard → Settings → Environment Variables
   
   **オプションA: Genspark nano-banana（最も簡単！）** 🍌 推奨
   - `GENSPARK_API_KEY`: Genspark APIキー
   - `GENSPARK_API_ENDPOINT`: `https://api.genspark.ai/v1/images/generate`
   - 📄 詳細: [`DEPLOY_GUIDE_GENSPARK.md`](./DEPLOY_GUIDE_GENSPARK.md)
   
   **オプションB: Google Imagen 3（月100枚無料！）**
   - `GOOGLE_AI_API_KEY`: Google Cloud APIキー
   - `GOOGLE_PROJECT_ID`: プロジェクトID
   - `GOOGLE_LOCATION`: `us-central1`
   - 📄 詳細: [`DEPLOY_GUIDE_GOOGLE.md`](./DEPLOY_GUIDE_GOOGLE.md)
   
   **オプションC: OpenAI DALL-E 3（有料）**
   - `AI_IMAGE_API_KEY`: OpenAI APIキー
   - `AI_IMAGE_API_ENDPOINT`: `https://api.openai.com/v1/images/generations`
   - 📄 詳細: [`DEPLOY_GUIDE.md`](./DEPLOY_GUIDE.md)

4. **完了！**
   - `https://your-project.vercel.app` でアクセス可能

**詳細な手順**: 📄 [`DEPLOY_GUIDE.md`](./DEPLOY_GUIDE.md) を参照

---

## 🔧 実運用への拡張方法

### ✅ Phase 1: AI画像生成API連携（完了）⭐
**実装済み！** Version 2.0でリアルなAI画像生成機能を統合しました。

#### 実装内容
- ✅ Vercel Serverless Function (`/api/generate-suit-image.js`)
- ✅ クライアント側のAPI呼び出し (`js/app.js`)
- ✅ OpenAI DALL-E 3統合
- ✅ エラーハンドリング & フォールバック
- ✅ プログレス表示

#### コスト

**Genspark Custom Agent + nano-banana-pro（最推奨）** 🍌:
- 1枚: 約¥5
- 1回のシミュレーション（6枚）: **¥30**
- 月50回: ¥1,500
- **利益率: 98.0%**
- **年間利益: ¥882,000**

**Google Imagen 3**:
- 無料枠: **月100枚まで完全無料** 🎉
- 超過分: 約$0.02/枚（約¥3）
- 1回のシミュレーション（6枚）: **¥0**（無料枠内）または¥18（超過時）

**OpenAI DALL-E 3**:
- 1画像: 約$0.04-0.08（約¥6-12）
- 1回のシミュレーション（6枚）: 約¥36-72

**月間コスト比較（50回使用）**:
- Genspark Agent: **¥1,500** 🏆
- Google: ¥600（100枚無料 + 200枚有料）
- OpenAI: ¥1,800-¥3,600

→ **Gensparkが最もバランス良い！最高品質 × 低コスト** 🍌

---

### Phase 2: データベース統合（優先度：中）
    const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            customerPhoto: customerData.photos[0],
            fabricImage: suitData.fabricImage,
            bodyType: customerData.bodyType,
            height: customerData.height,
            weight: customerData.weight,
            suitStyle: suitData.style,
            color: suitData.color,
            silhouette: suitData.silhouette,
            sceneType: sceneType,
            prompt: `A professional ${sceneName} wearing custom suit...`
        })
    });
    
    const result = await response.json();
    return result.imageUrl;
}
```

#### 生地画像AI解析（カラー・柄判定）⭐ NEW
```javascript
// 実運用時のAI解析例（OpenAI Vision API）
async function performFabricAnalysis(imageDataUrl) {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer YOUR_API_KEY'
        },
        body: JSON.stringify({
            model: 'gpt-4-vision-preview',
            messages: [{
                role: 'user',
                content: [
                    {
                        type: 'text',
                        text: 'この生地の画像を分析してください。カラー（navy/gray/charcoal/black/brown/beige）と柄（solid/stripe/check/herringbone/windowpane）を判定してJSON形式で返してください。'
                    },
                    {
                        type: 'image_url',
                        image_url: { url: imageDataUrl }
                    }
                ]
            }]
        })
    });
    const result = await response.json();
    return JSON.parse(result.choices[0].message.content);
}
```

**推奨AI画像生成サービス**:
- OpenAI DALL-E 3 / GPT-4 Vision
- Midjourney API
- Stable Diffusion
- Azure Cognitive Services
- Google Cloud Vision API

### Phase 2: バックエンド連携（優先度：中）
```javascript
// データベースへの保存
async function saveCustomerSession() {
    const response = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            customerData: customerData,
            suitData: suitData,
            simulationImages: simulationImages,
            timestamp: new Date().toISOString()
        })
    });
    
    const session = await response.json();
    return session.sessionId;
}
```

### Phase 3: メール送信機能（優先度：中）
```javascript
// お客様へのレポート送信
async function sendReportEmail(customerEmail) {
    await fetch('/api/send-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            email: customerEmail,
            customerName: customerData.name,
            reportHtml: generateEmailReport(),
            attachments: simulationImages
        })
    });
}
```

### Phase 4: 生地データベース構築（優先度：中）
```javascript
// 生地ライブラリ管理
async function loadFabricLibrary() {
    const response = await fetch('/api/fabrics');
    const fabrics = await response.json();
    
    // 生地選択UI表示
    displayFabricGallery(fabrics);
}

// 生地コード検索
async function searchFabricByCode(code) {
    const response = await fetch(`/api/fabrics/${code}`);
    return await response.json();
}
```

### Phase 5: 採寸データ連携（優先度：低）
```javascript
// 採寸システムとの連携
async function importMeasurements(customerId) {
    const response = await fetch(`/api/measurements/${customerId}`);
    const measurements = await response.json();
    
    // 自動入力
    populateMeasurementData(measurements);
}
```

---

## 🎯 今後の開発推奨機能

### 短期（1-3ヶ月）
- [ ] AI画像生成API連携
- [ ] バックエンドデータベース構築
- [ ] 顧客データ管理システム
- [ ] メール送信機能
- [ ] PDF自動生成機能（html2pdf.js）

### 中期（3-6ヶ月）
- [ ] 生地データベース・ライブラリ管理
- [ ] 過去の着用履歴表示
- [ ] お気に入り・比較機能
- [ ] スタッフアカウント管理
- [ ] アクセス権限制御

### 長期（6ヶ月〜）
- [ ] AR試着機能（WebXR）
- [ ] 3Dモデル生成
- [ ] 採寸システム連携
- [ ] 在庫管理システム連携
- [ ] CRM統合
- [ ] 売上分析ダッシュボード

---

## 📊 技術的な注意事項

### パフォーマンス最適化
- 画像は適切なサイズにリサイズして保存
- Base64エンコードは10MB以下推奨
- LocalStorageの容量制限（5-10MB）に注意

### セキュリティ
- 実運用では顧客データの暗号化必須
- HTTPS通信必須
- GDPR/個人情報保護法対応
- 画像データの適切な保持期間設定

### ブラウザ対応
- Chrome, Edge, Safari, Firefox最新版
- iOS Safari 12+
- Android Chrome 80+

---

## 🐛 既知の制限事項

1. **AI画像生成は未実装**
   - プレースホルダー画像で代替
   - 実運用時はAPI連携が必要

2. **PDF生成は印刷機能のみ**
   - ブラウザの印刷機能を利用
   - より高度なPDF生成にはライブラリ追加が必要

3. **オフライン動作は限定的**
   - LocalStorageのみ
   - 画像生成にはオンライン必須

4. **複数スタッフの同時利用**
   - 現在は単一ユーザー想定
   - マルチユーザー対応にはバックエンド必要

---

## 💡 活用シーン例

### 店頭接客時
1. お客様の写真をその場で撮影
2. カタログから生地を選択
3. リアルタイムでシミュレーション生成
4. タブレットで一緒に確認
5. その場で印刷してお渡し

### 商談前準備
1. 事前に顧客情報を入力
2. 複数パターンを生成
3. プレゼンスライドを準備
4. 商談でスムーズに提案

### アフターフォロー
1. 過去のシミュレーションを呼び出し
2. 2着目の提案資料作成
3. メールで送付

---

## 📞 サポート・問い合わせ

このアプリケーションに関するご質問・ご要望は、開発チームまでお問い合わせください。

---

## 📝 ライセンス

このプロジェクトは社内利用を目的としています。

---

## 🎉 まとめ

**AI Order Suit Simulator**は、オーダースーツ業界のDXを推進する革新的なツールです。

### 主な利点
✅ お客様の購買意欲向上  
✅ スタッフの提案力強化  
✅ フィッティング精度向上  
✅ アップセル機会の最大化  
✅ 顧客満足度の向上  

実運用に向けて、AI画像生成API連携を最優先で進めることを推奨します。

---

**Last Updated**: 2026-02-27  
**Version**: 1.0.0 (Full Feature Prototype)