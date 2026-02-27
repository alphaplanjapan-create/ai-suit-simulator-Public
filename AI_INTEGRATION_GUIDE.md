# 🎨 AI画像生成API連携ガイド

## 📋 実装方法

### オプション1: Node.js + Express（推奨）

#### サーバー側実装（server.js）

```javascript
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Genspark API設定
const GENSPARK_API_KEY = 'YOUR_API_KEY_HERE';
const GENSPARK_API_ENDPOINT = 'https://api.genspark.ai/v1/image-generation';

// 画像生成エンドポイント
app.post('/api/generate-suit-image', async (req, res) => {
    try {
        const { customerPhoto, fabricImage, suitStyle, color, pattern, silhouette, scene } = req.body;
        
        // プロンプト生成
        const prompt = `A professional Japanese man wearing a custom-tailored ${color} ${pattern} ${suitStyle} suit, ${silhouette} fit, ${scene}, photorealistic, high quality, studio lighting, sharp focus, 8K resolution`;
        
        // Genspark APIに画像生成リクエスト
        const response = await fetch(GENSPARK_API_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${GENSPARK_API_KEY}`
            },
            body: JSON.stringify({
                prompt: prompt,
                reference_images: [customerPhoto, fabricImage],
                width: 1024,
                height: 1024,
                num_inference_steps: 50,
                guidance_scale: 7.5,
                model: 'nano-banana-pro' // または他のモデル
            })
        });
        
        const result = await response.json();
        
        res.json({
            success: true,
            imageUrl: result.image_url,
            message: 'Image generated successfully'
        });
        
    } catch (error) {
        console.error('Error generating image:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
```

#### package.json
```json
{
  "name": "suit-simulator-server",
  "version": "1.0.0",
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "node-fetch": "^2.6.7"
  }
}
```

---

### オプション2: Python + Flask

```python
from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
import os

app = Flask(__name__)
CORS(app)

GENSPARK_API_KEY = 'YOUR_API_KEY_HERE'
GENSPARK_API_ENDPOINT = 'https://api.genspark.ai/v1/image-generation'

@app.route('/api/generate-suit-image', methods=['POST'])
def generate_suit_image():
    try:
        data = request.json
        
        # プロンプト生成
        prompt = f"A professional Japanese man wearing a custom-tailored {data['color']} {data['pattern']} {data['suitStyle']} suit, {data['silhouette']} fit, {data['scene']}, photorealistic, high quality, studio lighting, sharp focus, 8K resolution"
        
        # Genspark APIリクエスト
        response = requests.post(
            GENSPARK_API_ENDPOINT,
            headers={
                'Content-Type': 'application/json',
                'Authorization': f'Bearer {GENSPARK_API_KEY}'
            },
            json={
                'prompt': prompt,
                'reference_images': [data['customerPhoto'], data['fabricImage']],
                'width': 1024,
                'height': 1024,
                'num_inference_steps': 50,
                'guidance_scale': 7.5,
                'model': 'nano-banana-pro'
            }
        )
        
        result = response.json()
        
        return jsonify({
            'success': True,
            'imageUrl': result['image_url'],
            'message': 'Image generated successfully'
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=3000)
```

---

## 🔗 クライアント側実装（JavaScriptの修正）

### js/app.js に追加

```javascript
// API設定
const API_BASE_URL = 'http://localhost:3000'; // 本番環境では実際のURLに変更

// リアルなAI画像生成
async function generateRealSimulationImage(sceneName, sceneIndex, fabric, fabricIndex) {
    try {
        console.log(`Generating real AI image for: ${sceneName}`);
        
        const response = await fetch(`${API_BASE_URL}/api/generate-suit-image`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                customerPhoto: customerData.photos[0], // 最初の顔写真
                fabricImage: fabric.image,
                suitStyle: suitData.style,
                color: fabric.color,
                pattern: fabric.pattern,
                silhouette: suitData.silhouette,
                scene: getSceneDescription(sceneName)
            })
        });
        
        const result = await response.json();
        
        if (result.success) {
            console.log('AI image generated successfully:', result.imageUrl);
            return result.imageUrl;
        } else {
            console.error('Failed to generate image:', result.error);
            // フォールバック：プレースホルダー画像
            return generatePlaceholderImage(sceneName, sceneIndex, fabric, fabricIndex + 1);
        }
        
    } catch (error) {
        console.error('Error calling AI API:', error);
        // エラー時はプレースホルダー画像
        return generatePlaceholderImage(sceneName, sceneIndex, fabric, fabricIndex + 1);
    }
}

// シーン説明を取得
function getSceneDescription(sceneName) {
    const descriptions = {
        '正面ポーズ': 'standing straight facing camera, professional pose, full body shot',
        '斜め45度': '45 degree angle view, natural standing pose, three-quarter view',
        '歩行ポーズ': 'walking confidently, dynamic pose, motion captured',
        '座位ポーズ': 'sitting in office chair, business meeting pose, professional setting',
        '屋外シーン': 'outdoor urban setting, city background, natural lighting',
        'フォーマル': 'formal event setting, elegant background, sophisticated atmosphere'
    };
    return descriptions[sceneName] || 'professional business setting';
}

// generateSimulationImages関数を修正
async function generateSimulationImages() {
    const baseScenes = [
        { name: '正面ポーズ', icon: 'fa-user' },
        { name: '斜め45度', icon: 'fa-user-tie' },
        { name: '歩行ポーズ', icon: 'fa-walking' },
        { name: '座位ポーズ', icon: 'fa-chair' },
        { name: '屋外シーン', icon: 'fa-city' },
        { name: 'フォーマル', icon: 'fa-glass-cheers' }
    ];
    
    simulationImages = [];
    const fabricCount = suitData.fabrics.length;
    const scenesPerFabric = Math.ceil(6 / fabricCount);
    
    // 各生地でシミュレーション画像を生成
    for (let fabricIndex = 0; fabricIndex < suitData.fabrics.length; fabricIndex++) {
        const fabric = suitData.fabrics[fabricIndex];
        const scenesToGenerate = baseScenes.slice(0, scenesPerFabric);
        
        for (let sceneIndex = 0; sceneIndex < scenesToGenerate.length; sceneIndex++) {
            const scene = scenesToGenerate[sceneIndex];
            const globalIndex = fabricIndex * scenesPerFabric + sceneIndex;
            
            // リアルなAI画像を生成
            const imageData = await generateRealSimulationImage(
                scene.name,
                globalIndex,
                fabric,
                fabricIndex
            );
            
            simulationImages.push({
                id: globalIndex + 1,
                name: scene.name,
                icon: scene.icon,
                image: imageData,
                fabricIndex: fabricIndex,
                fabricColor: fabric.color,
                fabricPattern: fabric.pattern
            });
        }
    }
    
    // おすすめスタイルを生成
    generateRecommendedStyles();
    
    console.log('Total simulation images generated:', simulationImages.length);
    console.log('Recommended styles generated:', recommendedStyles.length);
    displaySimulationImages();
}
```

---

## 💰 コスト試算

### Genspark AI Image Generation 料金例
```
プラン例:
- ベーシック: 月$29 → 約4,300円（100枚まで）
- プロフェッショナル: 月$99 → 約14,500円（500枚まで）
- エンタープライズ: 月$299 → 約44,000円（無制限）

1回のシミュレーション = 6枚
→ ベーシックプランで約16回/月
→ プロフェッショナルで約83回/月
```

### 収益化モデル
```
クライアントに販売する場合:
- 1回のシミュレーション: 1,000円
- あなたのコスト: 約300円（6枚）
- あなたの利益: 約700円

月50回使用されると:
- 売上: 50,000円
- コスト: 15,000円
- 利益: 35,000円
```

---

## 🚀 デプロイ方法

### オプション1: Heroku（簡単）
```bash
# Herokuにデプロイ
heroku create your-app-name
git push heroku main
heroku config:set GENSPARK_API_KEY=your_key
```

### オプション2: Vercel + Serverless Functions（推奨）
```bash
# Vercelにデプロイ
npm install -g vercel
vercel --prod
```

### オプション3: AWS Lambda + API Gateway（本格的）
```
- スケーラブル
- 従量課金
- 大規模運用向け
```

---

## 📋 実装チェックリスト

- [ ] GensparkでAPIキーを取得
- [ ] サーバー側コードを実装（Node.js/Python）
- [ ] クライアント側コードを修正
- [ ] ローカルでテスト
- [ ] 本番環境にデプロイ
- [ ] APIキーを環境変数に設定
- [ ] エラーハンドリング確認
- [ ] コスト監視設定

---

## 🔒 セキュリティ注意事項

### 絶対にやってはいけないこと
```javascript
❌ クライアント側にAPIキーを直接書く
const API_KEY = 'sk-xxx...'; // 危険！

✅ 必ずサーバー側で管理
環境変数に設定 → process.env.GENSPARK_API_KEY
```

### 推奨設定
```
1. APIキーは環境変数
2. CORS設定で特定ドメインのみ許可
3. レート制限を設定
4. ログ監視
```

---

## 📞 次のステップ

1. **Genspark APIキーを取得**
   → ダッシュボードから申請

2. **サーバー実装を選択**
   → Node.js（推奨）or Python

3. **ローカルテスト**
   → まず動作確認

4. **本番デプロイ**
   → Vercel/Heroku等

---

## 💡 サポートが必要な場合

実装で困ったら教えてください！
- コードのデバッグ
- APIキー設定
- デプロイ方法
- エラー解決

すべてサポートします！🎩✨
