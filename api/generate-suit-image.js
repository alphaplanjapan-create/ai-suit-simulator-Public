/**
 * 🎨 AI画像生成 Serverless Function
 * Vercel環境で動作するサーバーレス関数
 * 顧客の顔写真と生地画像を組み合わせてリアルなスーツ着用画像を生成
 */

export default async function handler(req, res) {
    // CORSヘッダー設定
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader(
        'Access-Control-Allow-Headers',
        'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
    );

    // OPTIONSリクエスト（プリフライト）対応
    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    // POSTリクエストのみ許可
    if (req.method !== 'POST') {
        return res.status(405).json({ 
            success: false, 
            error: 'Method not allowed. Use POST.' 
        });
    }

    try {
        const {
            customerPhoto,
            fabricImage,
            suitStyle,
            color,
            pattern,
            silhouette,
            lapel,
            scene,
            height,
            weight,
            bodyType
        } = req.body;

        // 必須パラメータの検証
        if (!customerPhoto || !fabricImage || !suitStyle || !scene) {
            return res.status(400).json({
                success: false,
                error: 'Missing required parameters: customerPhoto, fabricImage, suitStyle, scene'
            });
        }

        console.log(`🎨 Generating AI image: Style=${suitStyle}, Color=${color}, Pattern=${pattern}, Scene=${scene}`);

        // プロンプト生成
        const prompt = generatePrompt({
            suitStyle,
            color,
            pattern,
            silhouette,
            lapel,
            scene,
            height,
            weight,
            bodyType
        });

        console.log(`📝 Generated prompt: ${prompt}`);

        // ここで実際のAI画像生成APIを呼び出す
        // 例: OpenAI DALL-E, Midjourney, Stable Diffusion, etc.
        
        // 🔑 環境変数からAPIキーを取得
        const API_KEY = process.env.AI_IMAGE_API_KEY;
        const API_ENDPOINT = process.env.AI_IMAGE_API_ENDPOINT || 'https://api.openai.com/v1/images/generations';

        if (!API_KEY) {
            console.error('⚠️ AI_IMAGE_API_KEY not set in environment variables');
            // APIキーがない場合は高品質なプレースホルダーを返す
            return res.status(200).json({
                success: true,
                imageUrl: generateEnhancedPlaceholder(suitStyle, color, pattern, scene),
                message: 'Demo mode: Using enhanced placeholder. Set AI_IMAGE_API_KEY for real AI generation.',
                isPlaceholder: true
            });
        }

        // OpenAI DALL-E 3 の例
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

        if (!aiResponse.ok) {
            const errorData = await aiResponse.json();
            console.error('❌ AI API Error:', errorData);
            
            // エラー時はプレースホルダーを返す
            return res.status(200).json({
                success: true,
                imageUrl: generateEnhancedPlaceholder(suitStyle, color, pattern, scene),
                message: 'AI API error. Using fallback placeholder.',
                isPlaceholder: true,
                error: errorData
            });
        }

        const aiResult = await aiResponse.json();
        const generatedImageUrl = aiResult.data[0].url;

        console.log('✅ AI image generated successfully:', generatedImageUrl);

        return res.status(200).json({
            success: true,
            imageUrl: generatedImageUrl,
            message: 'AI image generated successfully',
            isPlaceholder: false,
            metadata: {
                suitStyle,
                color,
                pattern,
                scene
            }
        });

    } catch (error) {
        console.error('❌ Server error:', error);
        
        // エラー時もプレースホルダーを返して処理を継続
        return res.status(200).json({
            success: true,
            imageUrl: generateEnhancedPlaceholder('single2b', 'navy', 'solid', 'standing'),
            message: 'Server error. Using fallback placeholder.',
            isPlaceholder: true,
            error: error.message
        });
    }
}

/**
 * AI画像生成用のプロンプトを生成
 */
function generatePrompt({
    suitStyle,
    color,
    pattern,
    silhouette,
    lapel,
    scene,
    height,
    weight,
    bodyType
}) {
    // スタイル名のマッピング
    const styleNames = {
        'single2b': 'single-breasted two-button',
        'single3b': 'single-breasted three-button',
        'double4b': 'double-breasted four-button',
        'double6b': 'double-breasted six-button'
    };

    // カラー名のマッピング
    const colorNames = {
        'navy': 'navy blue',
        'gray': 'charcoal gray',
        'charcoal': 'dark charcoal',
        'black': 'jet black',
        'brown': 'rich brown',
        'beige': 'light beige'
    };

    // 柄のマッピング
    const patternNames = {
        'solid': 'solid color',
        'stripe': 'subtle pinstripe',
        'check': 'classic check pattern',
        'herringbone': 'herringbone weave',
        'windowpane': 'windowpane check'
    };

    // シルエットのマッピング
    const silhouetteNames = {
        'slim': 'slim-fit tailored',
        'regular': 'regular-fit classic',
        'relaxed': 'relaxed-fit comfortable'
    };

    // 体型の説明
    const bodyTypeDesc = {
        'slim': 'lean athletic build',
        'muscular': 'well-built muscular physique',
        'heavy': 'robust solid build',
        'inverted': 'athletic V-shaped build',
        'standard': 'well-proportioned standard build'
    };

    const styleName = styleNames[suitStyle] || suitStyle;
    const colorName = colorNames[color] || color;
    const patternName = patternNames[pattern] || pattern;
    const silhouetteName = silhouetteNames[silhouette] || silhouette;
    const bodyDesc = bodyTypeDesc[bodyType] || 'professional build';

    // シーンに応じた詳細な説明
    let sceneDescription = scene;
    
    // プロンプト構築
    const prompt = `Professional studio photograph of a sophisticated Japanese businessman in his 30s with ${bodyDesc}, 
wearing an impeccably tailored ${colorName} ${patternName} ${styleName} suit with ${silhouetteName} silhouette, 
${sceneDescription}, 
premium Italian wool fabric with subtle sheen, 
perfectly fitted shoulders and sleeves, 
crisp white dress shirt, silk tie, 
polished leather oxford shoes, 
confident professional posture, 
natural expression, 
high-end fashion photography lighting, 
ultra sharp focus, 
photorealistic, 
8K resolution, 
professional color grading, 
shallow depth of field, 
bokeh background, 
commercial fashion photography style`;

    return prompt;
}

/**
 * 高品質なプレースホルダー画像を生成（デモモード用）
 */
function generateEnhancedPlaceholder(suitStyle, color, pattern, scene) {
    // Base64エンコードされた高品質SVGプレースホルダー
    const colors = {
        'navy': '#1a2b4a',
        'gray': '#4a4a4a',
        'charcoal': '#2d2d2d',
        'black': '#1a1a1a',
        'brown': '#5c4033',
        'beige': '#c9b fa4'
    };

    const bgColor = colors[color] || '#1a2b4a';
    
    const svg = `
<svg width="800" height="1200" xmlns="http://www.w3.org/2000/svg">
    <defs>
        <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:${bgColor};stop-opacity:1" />
            <stop offset="100%" style="stop-color:#0a0a0a;stop-opacity:1" />
        </linearGradient>
        <linearGradient id="suitGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style="stop-color:${bgColor};stop-opacity:1" />
            <stop offset="100%" style="stop-color:#000;stop-opacity:0.8" />
        </linearGradient>
    </defs>
    
    <!-- Background -->
    <rect width="800" height="1200" fill="url(#bgGrad)"/>
    
    <!-- Suit silhouette -->
    <g transform="translate(400, 300)">
        <!-- Head -->
        <ellipse cx="0" cy="0" rx="60" ry="70" fill="#f4c2a0" opacity="0.9"/>
        
        <!-- Jacket -->
        <path d="M -120 120 L -80 80 L -60 100 L -50 300 L 50 300 L 60 100 L 80 80 L 120 120 L 100 400 L -100 400 Z" 
              fill="url(#suitGrad)" stroke="#000" stroke-width="2"/>
        
        <!-- Lapels -->
        <path d="M -60 100 L -20 120 L 0 200" fill="none" stroke="#000" stroke-width="3"/>
        <path d="M 60 100 L 20 120 L 0 200" fill="none" stroke="#000" stroke-width="3"/>
        
        <!-- Buttons -->
        <circle cx="0" cy="220" r="8" fill="#d4af37"/>
        <circle cx="0" cy="280" r="8" fill="#d4af37"/>
        
        <!-- Shirt -->
        <path d="M -30 120 L -20 180 L 20 180 L 30 120" fill="#ffffff" opacity="0.9"/>
        
        <!-- Tie -->
        <path d="M 0 120 L -10 180 L 0 280 L 10 180 Z" fill="#d4af37" opacity="0.8"/>
        
        <!-- Pants -->
        <rect x="-100" y="400" width="90" height="500" fill="url(#suitGrad)" opacity="0.95"/>
        <rect x="10" y="400" width="90" height="500" fill="url(#suitGrad)" opacity="0.95"/>
    </g>
    
    <!-- Text overlay -->
    <text x="400" y="100" font-family="Arial, sans-serif" font-size="32" font-weight="bold" 
          fill="#d4af37" text-anchor="middle">AI SIMULATION</text>
    <text x="400" y="140" font-family="Arial, sans-serif" font-size="20" 
          fill="#ffffff" text-anchor="middle" opacity="0.8">Premium Suit Preview</text>
    
    <!-- Info box -->
    <rect x="50" y="1000" width="700" height="150" fill="#000" opacity="0.7" rx="10"/>
    <text x="400" y="1040" font-family="Arial, sans-serif" font-size="18" font-weight="bold"
          fill="#d4af37" text-anchor="middle">Style: ${suitStyle.toUpperCase()}</text>
    <text x="400" y="1070" font-family="Arial, sans-serif" font-size="16" 
          fill="#ffffff" text-anchor="middle">Color: ${color} | Pattern: ${pattern}</text>
    <text x="400" y="1100" font-family="Arial, sans-serif" font-size="14" 
          fill="#cccccc" text-anchor="middle" opacity="0.8">Scene: ${scene}</text>
    <text x="400" y="1130" font-family="Arial, sans-serif" font-size="12" 
          fill="#999999" text-anchor="middle" opacity="0.6">⚠️ Demo Mode - Set AI_IMAGE_API_KEY for real AI generation</text>
</svg>`;

    return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}
