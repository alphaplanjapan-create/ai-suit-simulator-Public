/**
 * 🎨 AI画像生成 Serverless Function
 * Genspark nano-banana 版
 * Gensparkの画像生成APIを使用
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

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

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

        console.log(`🍌 Generating AI image with Genspark nano-banana: Style=${suitStyle}, Color=${color}, Pattern=${pattern}`);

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

        // 🔑 環境変数からAPIキーを取得
        const GENSPARK_API_KEY = process.env.GENSPARK_API_KEY;
        const GENSPARK_API_ENDPOINT = process.env.GENSPARK_API_ENDPOINT || 'https://api.genspark.ai/v1/images/generate';

        if (!GENSPARK_API_KEY) {
            console.warn('⚠️ GENSPARK_API_KEY not set, using placeholder');
            return res.status(200).json({
                success: true,
                imageUrl: generateEnhancedPlaceholder(suitStyle, color, pattern, scene),
                message: 'Demo mode: Using enhanced placeholder. Set GENSPARK_API_KEY for real AI generation.',
                isPlaceholder: true
            });
        }

        // Genspark nano-banana API呼び出し
        const requestBody = {
            model: 'nano-banana-pro', // または 'nano-banana-2'
            prompt: prompt,
            aspect_ratio: '3:4', // スーツ着用写真に最適
            image_size: '2k', // 高解像度
            num_images: 1,
            // 参照画像（顧客の顔写真と生地画像）
            image_urls: [customerPhoto, fabricImage].filter(Boolean)
        };

        const aiResponse = await fetch(GENSPARK_API_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${GENSPARK_API_KEY}`
            },
            body: JSON.stringify(requestBody)
        });

        if (!aiResponse.ok) {
            const errorData = await aiResponse.json().catch(() => ({}));
            console.error('❌ Genspark API Error:', errorData);
            
            return res.status(200).json({
                success: true,
                imageUrl: generateEnhancedPlaceholder(suitStyle, color, pattern, scene),
                message: 'AI API error. Using fallback placeholder.',
                isPlaceholder: true,
                error: errorData
            });
        }

        const aiResult = await aiResponse.json();
        
        // Genspark APIのレスポンス形式に応じて調整
        const generatedImageUrl = aiResult.data?.[0]?.url || aiResult.image_url || aiResult.url;

        if (!generatedImageUrl) {
            throw new Error('No image URL in response');
        }

        console.log('✅ Genspark nano-banana image generated successfully');

        return res.status(200).json({
            success: true,
            imageUrl: generatedImageUrl,
            message: 'AI image generated successfully with Genspark nano-banana',
            isPlaceholder: false,
            metadata: {
                suitStyle,
                color,
                pattern,
                scene,
                provider: 'Genspark nano-banana'
            }
        });

    } catch (error) {
        console.error('❌ Server error:', error);
        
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
    const styleNames = {
        'single2b': 'single-breasted two-button',
        'single3b': 'single-breasted three-button',
        'double4b': 'double-breasted four-button',
        'double6b': 'double-breasted six-button'
    };

    const colorNames = {
        'navy': 'navy blue',
        'gray': 'charcoal gray',
        'charcoal': 'dark charcoal',
        'black': 'jet black',
        'brown': 'rich brown',
        'beige': 'light beige'
    };

    const patternNames = {
        'solid': 'solid color',
        'stripe': 'subtle pinstripe',
        'check': 'classic check pattern',
        'herringbone': 'herringbone weave',
        'windowpane': 'windowpane check'
    };

    const silhouetteNames = {
        'slim': 'slim-fit tailored',
        'regular': 'regular-fit classic',
        'relaxed': 'relaxed-fit comfortable'
    };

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

    const prompt = `Professional studio photograph of a sophisticated Japanese businessman in his 30s with ${bodyDesc}, 
wearing an impeccably tailored ${colorName} ${patternName} ${styleName} suit with ${silhouetteName} silhouette, 
${scene}, 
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
    const colors = {
        'navy': '#1a2b4a',
        'gray': '#4a4a4a',
        'charcoal': '#2d2d2d',
        'black': '#1a1a1a',
        'brown': '#5c4033',
        'beige': '#c9bfa4'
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
    
    <rect width="800" height="1200" fill="url(#bgGrad)"/>
    
    <g transform="translate(400, 300)">
        <ellipse cx="0" cy="0" rx="60" ry="70" fill="#f4c2a0" opacity="0.9"/>
        <path d="M -120 120 L -80 80 L -60 100 L -50 300 L 50 300 L 60 100 L 80 80 L 120 120 L 100 400 L -100 400 Z" 
              fill="url(#suitGrad)" stroke="#000" stroke-width="2"/>
        <path d="M -60 100 L -20 120 L 0 200" fill="none" stroke="#000" stroke-width="3"/>
        <path d="M 60 100 L 20 120 L 0 200" fill="none" stroke="#000" stroke-width="3"/>
        <circle cx="0" cy="220" r="8" fill="#d4af37"/>
        <circle cx="0" cy="280" r="8" fill="#d4af37"/>
        <path d="M -30 120 L -20 180 L 20 180 L 30 120" fill="#ffffff" opacity="0.9"/>
        <path d="M 0 120 L -10 180 L 0 280 L 10 180 Z" fill="#d4af37" opacity="0.8"/>
        <rect x="-100" y="400" width="90" height="500" fill="url(#suitGrad)" opacity="0.95"/>
        <rect x="10" y="400" width="90" height="500" fill="url(#suitGrad)" opacity="0.95"/>
    </g>
    
    <text x="400" y="100" font-family="Arial, sans-serif" font-size="32" font-weight="bold" 
          fill="#d4af37" text-anchor="middle">🍌 GENSPARK NANO-BANANA</text>
    <text x="400" y="140" font-family="Arial, sans-serif" font-size="20" 
          fill="#ffffff" text-anchor="middle" opacity="0.8">AI Simulation Preview</text>
    
    <rect x="50" y="1000" width="700" height="150" fill="#000" opacity="0.7" rx="10"/>
    <text x="400" y="1040" font-family="Arial, sans-serif" font-size="18" font-weight="bold"
          fill="#d4af37" text-anchor="middle">Style: ${suitStyle.toUpperCase()}</text>
    <text x="400" y="1070" font-family="Arial, sans-serif" font-size="16" 
          fill="#ffffff" text-anchor="middle">Color: ${color} | Pattern: ${pattern}</text>
    <text x="400" y="1100" font-family="Arial, sans-serif" font-size="14" 
          fill="#cccccc" text-anchor="middle" opacity="0.8">Scene: ${scene}</text>
    <text x="400" y="1130" font-family="Arial, sans-serif" font-size="12" 
          fill="#999999" text-anchor="middle" opacity="0.6">⚠️ Demo Mode - Set GENSPARK_API_KEY for real AI generation</text>
</svg>`;

    return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}
