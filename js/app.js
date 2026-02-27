// グローバル変数
let currentStep = 1;
let customerData = {
    photos: [],
    name: '',
    height: '',
    weight: '',
    age: '',
    bodyType: '',
    shoulderWidth: 'normal',
    skinTone: 'normal'
};

let suitData = {
    fabrics: [], // 複数生地対応（最大3枚）
    style: '',
    color: '',
    pattern: '',
    silhouette: '',
    lapel: 'notch',
    vent: 'center',
    pocket: 'flap',
    lining: ''
};

let simulationImages = [];
let recommendedStyles = []; // おすすめスタイル

// API設定（本番環境では実際のURLに変更してください）
// Vercelデプロイ後は自動的に '/api/generate-suit-image' にアクセスされます
const API_BASE_URL = window.location.origin; // 自動的に現在のドメインを使用

// AI画像生成の有効/無効（開発時はfalse、Vercelデプロイ後はtrue）
const USE_REAL_AI = true; // true にするとリアルなAI画像を生成（APIキー設定時）

// 🍌 Genspark専用モード（Genspark内で実行時のみtrue）
const USE_GENSPARK_NATIVE = true; // Gensparkの画像生成ツールを直接使用

// ページ読み込み時の初期化
document.addEventListener('DOMContentLoaded', function() {
    initializePhotoUpload();
    initializeFabricUpload();
    loadFromLocalStorage();
});

// 写真アップロード機能
function initializePhotoUpload() {
    const photoInput = document.getElementById('photoInput');
    const uploadArea = document.querySelector('.photo-upload-area');
    
    photoInput.addEventListener('change', handlePhotoUpload);
    
    // ドラッグ&ドロップ対応
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--gold)';
    });
    
    uploadArea.addEventListener('dragleave', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--border-gray)';
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--border-gray)';
        const files = e.dataTransfer.files;
        handlePhotoFiles(files);
    });
}

function handlePhotoUpload(event) {
    console.log('Photo upload triggered');
    const files = event.target.files;
    console.log('Files selected:', files.length);
    handlePhotoFiles(files);
}

function handlePhotoFiles(files) {
    console.log('handlePhotoFiles called with', files.length, 'files');
    const previewContainer = document.getElementById('photoPreviewContainer');
    
    if (!previewContainer) {
        console.error('photoPreviewContainer not found!');
        return;
    }
    
    Array.from(files).forEach((file, index) => {
        console.log(`Processing file ${index + 1}:`, file.name, file.type, file.size, 'bytes');
        
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            
            reader.onload = function(e) {
                console.log(`File ${index + 1} loaded successfully`);
                const photoData = e.target.result;
                customerData.photos.push(photoData);
                
                const previewDiv = document.createElement('div');
                previewDiv.className = 'photo-preview';
                previewDiv.innerHTML = `
                    <img src="${photoData}" alt="Customer Photo">
                    <button class="remove-photo" onclick="removePhoto(${customerData.photos.length - 1})">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                previewContainer.appendChild(previewDiv);
                console.log(`Photo ${index + 1} added to preview, total photos:`, customerData.photos.length);
                
                saveToLocalStorage();
            };
            
            reader.onerror = function(error) {
                console.error(`Error reading file ${index + 1}:`, error);
            };
            
            reader.readAsDataURL(file);
        } else {
            console.warn(`File ${index + 1} is not an image:`, file.type);
        }
    });
}

function removePhoto(index) {
    customerData.photos.splice(index, 1);
    updatePhotoPreview();
    saveToLocalStorage();
}

// テスト用：ダミー写真を追加
function addDummyPhoto() {
    console.log('Adding dummy photo');
    
    // シンプルなSVG顔写真を生成
    const dummyPhotoSvg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="300" height="400" viewBox="0 0 300 400">
            <!-- 背景 -->
            <rect width="300" height="400" fill="#e0e0e0"/>
            
            <!-- 顔 -->
            <circle cx="150" cy="150" r="80" fill="#ffdbac"/>
            
            <!-- 目 -->
            <circle cx="130" cy="140" r="8" fill="#333"/>
            <circle cx="170" cy="140" r="8" fill="#333"/>
            
            <!-- 鼻 -->
            <line x1="150" y1="150" x2="150" y2="170" stroke="#333" stroke-width="2"/>
            
            <!-- 口 -->
            <path d="M 130 180 Q 150 190 170 180" stroke="#333" stroke-width="2" fill="none"/>
            
            <!-- 体 -->
            <rect x="100" y="230" width="100" height="150" fill="#4a5568"/>
            
            <!-- テキスト -->
            <text x="150" y="350" font-family="Arial" font-size="14" fill="#666" text-anchor="middle">
                Test Customer Photo
            </text>
        </svg>
    `;
    
    const dummyPhotoDataUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(dummyPhotoSvg);
    
    customerData.photos.push(dummyPhotoDataUrl);
    console.log('Dummy photo added, total photos:', customerData.photos.length);
    
    updatePhotoPreview();
    saveToLocalStorage();
    
    alert('テスト用のダミー写真を追加しました！\n実際の運用では、お客様の写真をアップロードしてください。');
}

function updatePhotoPreview() {
    const previewContainer = document.getElementById('photoPreviewContainer');
    previewContainer.innerHTML = '';
    
    customerData.photos.forEach((photo, index) => {
        const previewDiv = document.createElement('div');
        previewDiv.className = 'photo-preview';
        previewDiv.innerHTML = `
            <img src="${photo}" alt="Customer Photo">
            <button class="remove-photo" onclick="removePhoto(${index})">
                <i class="fas fa-times"></i>
            </button>
        `;
        previewContainer.appendChild(previewDiv);
    });
}

// 生地画像アップロード
function initializeFabricUpload() {
    const fabricInput = document.getElementById('fabricInput');
    fabricInput.addEventListener('change', handleFabricUpload);
}

function handleFabricUpload(event) {
    const files = Array.from(event.target.files);
    
    if (suitData.fabrics.length + files.length > 3) {
        alert('生地画像は最大3枚までアップロードできます。');
        return;
    }
    
    files.forEach(file => {
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            
            reader.onload = function(e) {
                const fabricData = {
                    id: Date.now() + Math.random(),
                    image: e.target.result,
                    color: '',
                    pattern: '',
                    analyzed: false
                };
                
                suitData.fabrics.push(fabricData);
                updateFabricPreview();
                
                // AI自動判定ボタンを表示
                if (suitData.fabrics.length > 0) {
                    document.getElementById('aiAnalysisButton').style.display = 'block';
                }
                
                saveToLocalStorage();
            };
            
            reader.readAsDataURL(file);
        }
    });
}

function updateFabricPreview() {
    const previewGrid = document.getElementById('fabricPreviewGrid');
    previewGrid.innerHTML = '';
    
    suitData.fabrics.forEach((fabric, index) => {
        const fabricCard = document.createElement('div');
        fabricCard.style.cssText = 'position: relative; border: 2px solid var(--border-gray); border-radius: 8px; overflow: hidden; box-shadow: var(--shadow);';
        
        fabricCard.innerHTML = `
            <img src="${fabric.image}" alt="Fabric ${index + 1}" style="width: 100%; height: 200px; object-fit: cover;">
            <div style="padding: 10px; background: var(--light-gray);">
                <strong style="color: var(--primary-navy);">生地 ${index + 1}</strong>
                ${fabric.analyzed ? `
                    <div style="font-size: 0.85rem; color: var(--success); margin-top: 5px;">
                        <i class="fas fa-check-circle"></i> AI解析済み
                    </div>
                ` : ''}
            </div>
            <button onclick="removeFabric(${index})" style="position: absolute; top: 5px; right: 5px; background: rgba(220, 53, 69, 0.9); color: white; border: none; width: 28px; height: 28px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center;">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        previewGrid.appendChild(fabricCard);
    });
}

function removeFabric(index) {
    suitData.fabrics.splice(index, 1);
    updateFabricPreview();
    
    if (suitData.fabrics.length === 0) {
        document.getElementById('aiAnalysisButton').style.display = 'none';
        document.getElementById('aiAnalysisResult').style.display = 'none';
    }
    
    saveToLocalStorage();
}

// テスト用：ダミー生地を追加
function addDummyFabric() {
    console.log('Adding dummy fabric');
    
    if (suitData.fabrics.length >= 3) {
        alert('生地は最大3枚までです。');
        return;
    }
    
    const colors = ['#1a2850', '#6b7280', '#374151', '#1f2937'];
    const patterns = ['solid', 'stripe', 'check'];
    const colorNames = ['navy', 'gray', 'charcoal', 'black'];
    
    const randomColorIndex = Math.floor(Math.random() * colors.length);
    const randomPattern = patterns[Math.floor(Math.random() * patterns.length)];
    
    // パターンに応じたSVGを生成
    let patternSvg = '';
    if (randomPattern === 'stripe') {
        patternSvg = `
            <defs>
                <pattern id="stripe${Date.now()}" patternUnits="userSpaceOnUse" width="20" height="20">
                    <line x1="0" y1="0" x2="0" y2="20" stroke="rgba(255,255,255,0.3)" stroke-width="2"/>
                </pattern>
            </defs>
            <rect width="300" height="400" fill="url(#stripe${Date.now()})"/>
        `;
    } else if (randomPattern === 'check') {
        patternSvg = `
            <defs>
                <pattern id="check${Date.now()}" patternUnits="userSpaceOnUse" width="40" height="40">
                    <line x1="0" y1="0" x2="0" y2="40" stroke="rgba(255,255,255,0.3)" stroke-width="2"/>
                    <line x1="0" y1="0" x2="40" y2="0" stroke="rgba(255,255,255,0.3)" stroke-width="2"/>
                </pattern>
            </defs>
            <rect width="300" height="400" fill="url(#check${Date.now()})"/>
        `;
    }
    
    const dummyFabricSvg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="300" height="400" viewBox="0 0 300 400">
            <!-- 背景 -->
            <rect width="300" height="400" fill="${colors[randomColorIndex]}"/>
            ${patternSvg}
            
            <!-- テキスト -->
            <text x="150" y="190" font-family="Arial" font-size="16" font-weight="bold" fill="white" text-anchor="middle">
                TEST FABRIC
            </text>
            <text x="150" y="210" font-family="Arial" font-size="14" fill="rgba(255,255,255,0.8)" text-anchor="middle">
                ${getColorName(colorNames[randomColorIndex])} / ${getPatternName(randomPattern)}
            </text>
        </svg>
    `;
    
    const dummyFabricDataUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(dummyFabricSvg);
    
    const fabricData = {
        id: Date.now() + Math.random(),
        image: dummyFabricDataUrl,
        color: colorNames[randomColorIndex],
        pattern: randomPattern,
        analyzed: true
    };
    
    suitData.fabrics.push(fabricData);
    console.log('Dummy fabric added, total fabrics:', suitData.fabrics.length);
    
    updateFabricPreview();
    
    // AI自動判定ボタンを表示
    if (suitData.fabrics.length > 0) {
        document.getElementById('aiAnalysisButton').style.display = 'block';
    }
    
    saveToLocalStorage();
    
    alert(`テスト用のダミー生地を追加しました！\n（${getColorName(colorNames[randomColorIndex])} / ${getPatternName(randomPattern)}）\n\n実際の運用では、生地の写真をアップロードしてください。`);
}

// スタイルオプション選択
function selectOption(category, value, element) {
    const container = element.parentElement;
    const options = container.querySelectorAll('.style-option');
    options.forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');
    
    suitData[category] = value;
    saveToLocalStorage();
}

// 生地画像AI解析（簡易版）
function analyzeFabricImage() {
    if (suitData.fabrics.length === 0) {
        alert('生地画像をアップロードしてください。');
        return;
    }
    
    // ローディング表示
    const resultDiv = document.getElementById('aiAnalysisResult');
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `
        <div style="text-align: center; padding: 20px; background: var(--light-gray); border-radius: 8px;">
            <div class="loader" style="width: 40px; height: 40px; margin: 0 auto 15px;"></div>
            <p style="color: var(--medium-gray);">AI解析中... (${suitData.fabrics.length}枚の生地を分析)</p>
        </div>
    `;
    
    // 画像解析シミュレーション（各生地を個別に解析）
    setTimeout(() => {
        const analyses = suitData.fabrics.map((fabric, index) => {
            const analysis = performFabricAnalysis(fabric.image);
            suitData.fabrics[index].color = analysis.color;
            suitData.fabrics[index].pattern = analysis.pattern;
            suitData.fabrics[index].analyzed = true;
            return analysis;
        });
        
        // 結果を表示
        resultDiv.innerHTML = `
            <div style="background: linear-gradient(135deg, #d4f4dd 0%, #e8f9ed 100%); border-left: 4px solid var(--success); border-radius: 8px; padding: 20px;">
                <h4 style="color: var(--primary-navy); margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
                    <i class="fas fa-check-circle" style="color: var(--success);"></i>
                    AI解析完了（${suitData.fabrics.length}枚）
                </h4>
                <div style="display: grid; gap: 15px;">
                    ${analyses.map((analysis, index) => `
                        <div style="padding: 12px; background: white; border-radius: 6px; border: 1px solid rgba(0,0,0,0.1);">
                            <strong style="color: var(--primary-navy);">生地${index + 1}:</strong>
                            <span style="color: var(--medium-gray);"> ${getColorName(analysis.color)} / ${getPatternName(analysis.pattern)}</span>
                        </div>
                    `).join('')}
                    <div style="margin-top: 10px; padding-top: 10px; border-top: 1px solid rgba(0,0,0,0.1);">
                        <small style="color: var(--medium-gray);">
                            <i class="fas fa-info-circle"></i> 
                            ${suitData.fabrics.length > 1 ? 
                                `複数の生地でシミュレーションを生成します（各生地につき${Math.ceil(6 / suitData.fabrics.length)}パターン）` : 
                                '生地1枚で6パターンのシミュレーションを生成します'
                            }
                        </small>
                    </div>
                </div>
            </div>
        `;
        
        // 最初の生地の情報をデフォルト値として設定（互換性のため）
        if (suitData.fabrics.length > 0) {
            suitData.color = suitData.fabrics[0].color;
            suitData.pattern = suitData.fabrics[0].pattern;
            document.getElementById('color').value = suitData.color;
            document.getElementById('pattern').value = suitData.pattern;
        }
        
        updateFabricPreview();
        saveToLocalStorage();
        
    }, 2000);
}

// 簡易的な画像解析（色の判定）
function performFabricAnalysis(imageDataUrl) {
    // ======================================================
    // 【実運用時のAI API連携例】
    // ======================================================
    // 
    // Option 1: OpenAI Vision API
    // --------------------------------
    // const response = await fetch('https://api.openai.com/v1/chat/completions', {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json',
    //         'Authorization': 'Bearer YOUR_API_KEY'
    //     },
    //     body: JSON.stringify({
    //         model: 'gpt-4-vision-preview',
    //         messages: [{
    //             role: 'user',
    //             content: [
    //                 {
    //                     type: 'text',
    //                     text: 'この生地の画像を分析してください。カラー（navy/gray/charcoal/black/brown/beige）と柄（solid/stripe/check/herringbone/windowpane）を判定してJSON形式で返してください。'
    //                 },
    //                 {
    //                     type: 'image_url',
    //                     image_url: { url: imageDataUrl }
    //                 }
    //             ]
    //         }]
    //     })
    // });
    // const result = await response.json();
    // return JSON.parse(result.choices[0].message.content);
    //
    // Option 2: Google Cloud Vision API
    // --------------------------------
    // const response = await fetch('https://vision.googleapis.com/v1/images:annotate?key=YOUR_API_KEY', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({
    //         requests: [{
    //             image: { content: imageDataUrl.split(',')[1] },
    //             features: [
    //                 { type: 'LABEL_DETECTION', maxResults: 10 },
    //                 { type: 'IMAGE_PROPERTIES', maxResults: 5 }
    //             ]
    //         }]
    //     })
    // });
    // const result = await response.json();
    // return analyzeVisionResult(result);
    //
    // Option 3: Canvas API（クライアント側で色抽出）
    // --------------------------------
    // const img = new Image();
    // img.src = imageDataUrl;
    // await img.decode();
    // const canvas = document.createElement('canvas');
    // const ctx = canvas.getContext('2d');
    // canvas.width = img.width;
    // canvas.height = img.height;
    // ctx.drawImage(img, 0, 0);
    // const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    // return extractDominantColorAndPattern(imageData);
    //
    // ======================================================
    
    // 現在はデモ用のランダム判定
    const colors = ['navy', 'gray', 'charcoal', 'black'];
    const patterns = ['solid', 'stripe', 'check'];
    
    // ランダム選択（デモ用）
    const selectedColor = colors[Math.floor(Math.random() * colors.length)];
    const selectedPattern = patterns[Math.floor(Math.random() * patterns.length)];
    
    return {
        color: selectedColor,
        pattern: selectedPattern
    };
}

function getColorName(value) {
    const names = {
        'navy': 'ネイビー',
        'gray': 'グレー',
        'charcoal': 'チャコール',
        'black': 'ブラック',
        'brown': 'ブラウン',
        'beige': 'ベージュ',
        'custom': 'カスタム'
    };
    return names[value] || value;
}

function getPatternName(value) {
    const names = {
        'solid': '無地',
        'stripe': 'ストライプ',
        'check': 'チェック',
        'herringbone': 'ヘリンボーン',
        'windowpane': 'ウィンドウペーン'
    };
    return names[value] || value;
}

// ステップ移動
function goToStep(step) {
    // 入力検証
    if (step > currentStep) {
        if (!validateCurrentStep()) {
            return;
        }
    }
    
    // データ保存
    saveFormData();
    
    // ステップ変更
    const steps = document.querySelectorAll('.step');
    const contents = document.querySelectorAll('.step-content');
    
    steps.forEach(s => {
        s.classList.remove('active');
        if (parseInt(s.dataset.step) < step) {
            s.classList.add('completed');
        } else {
            s.classList.remove('completed');
        }
    });
    
    contents.forEach(c => c.classList.remove('active'));
    
    steps[step - 1].classList.add('active');
    document.getElementById(`step${step}`).classList.add('active');
    
    currentStep = step;
    updateProgressLine();
    
    // ステップ4に到達したらレポート生成
    if (step === 4) {
        generateReports();
    }
    
    // スクロールをトップに
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateProgressLine() {
    const progressLine = document.getElementById('progressLine');
    const percentage = ((currentStep - 1) / 3) * 100;
    progressLine.style.width = percentage + '%';
}

// バリデーション
function validateCurrentStep() {
    if (currentStep === 1) {
        if (customerData.photos.length === 0) {
            alert('お客様の顔写真を最低1枚アップロードしてください。');
            return false;
        }
        
        const height = document.getElementById('height').value;
        const weight = document.getElementById('weight').value;
        const bodyType = document.getElementById('bodyType').value;
        
        if (!height || !weight || !bodyType) {
            alert('必須項目（身長・体重・体型タイプ）を入力してください。');
            return false;
        }
    }
    
    if (currentStep === 2) {
        // まずフォームデータを保存
        saveFormData();
        
        if (suitData.fabrics.length === 0) {
            alert('生地画像を最低1枚アップロードしてください。');
            return false;
        }
        
        if (!suitData.style) {
            alert('スーツスタイルを選択してください。');
            return false;
        }
        
        // カラーと柄が未設定の場合は警告（必須ではない）
        if (!suitData.color || !suitData.pattern) {
            const proceed = confirm('カラーまたは柄が未設定です。\n\n「AI自動判定」ボタンで生地画像から自動判定できます。\n\nこのまま進みますか？（デフォルト値が使用されます）');
            if (!proceed) {
                return false;
            }
            // デフォルト値を設定
            if (!suitData.color) {
                suitData.color = 'navy';
                document.getElementById('color').value = 'navy';
            }
            if (!suitData.pattern) {
                suitData.pattern = 'solid';
                document.getElementById('pattern').value = 'solid';
            }
        }
        
        if (!suitData.silhouette) {
            alert('シルエットを選択してください。');
            return false;
        }
    }
    
    return true;
}

// フォームデータ保存
function saveFormData() {
    if (currentStep === 1) {
        customerData.name = document.getElementById('customerName').value;
        customerData.height = document.getElementById('height').value;
        customerData.weight = document.getElementById('weight').value;
        customerData.age = document.getElementById('age').value;
        customerData.bodyType = document.getElementById('bodyType').value;
        customerData.shoulderWidth = document.getElementById('shoulderWidth').value;
        customerData.skinTone = document.getElementById('skinTone').value;
    }
    
    if (currentStep === 2) {
        suitData.color = document.getElementById('color').value;
        suitData.pattern = document.getElementById('pattern').value;
        suitData.silhouette = document.getElementById('silhouette').value;
        suitData.lapel = document.getElementById('lapel').value;
        suitData.vent = document.getElementById('vent').value;
        suitData.pocket = document.getElementById('pocket').value;
        suitData.lining = document.getElementById('lining').value;
    }
    
    saveToLocalStorage();
}

// シミュレーション生成
async function startSimulation() {
    document.getElementById('simulationReady').style.display = 'none';
    document.getElementById('simulationInProgress').style.display = 'block';
    document.getElementById('step3BackButton').style.display = 'none';
    
    const progressBar = document.getElementById('progressBar');
    const progressMessage = document.getElementById('progressMessage');
    
    // 初期プログレス
    progressBar.style.width = '10%';
    progressBar.textContent = '10%';
    progressMessage.textContent = 'AI画像生成を開始しています...';
    
    // AI画像生成を実行
    await generateSimulationImages();
    
    // 完了
    progressBar.style.width = '100%';
    progressBar.textContent = '100%';
    progressMessage.textContent = 'シミュレーション完成！';
    
    setTimeout(() => {
        document.getElementById('simulationInProgress').style.display = 'none';
        document.getElementById('simulationResults').style.display = 'block';
    }, 500);
}

// プログレス更新用のヘルパー関数
function updateSimulationProgress(current, total, message) {
    const progressBar = document.getElementById('progressBar');
    const progressMessage = document.getElementById('progressMessage');
    
    const percentage = Math.floor((current / total) * 90) + 10; // 10%から100%
    progressBar.style.width = percentage + '%';
    progressBar.textContent = percentage + '%';
    progressMessage.textContent = message;
}

async function generateSimulationImages() {
    const baseScenes = [
        { name: '正面・立ちポーズ', icon: 'fa-user', sceneDesc: 'standing straight facing camera, professional pose, full body shot' },
        { name: '斜め45度', icon: 'fa-user-tie', sceneDesc: '45 degree angle view, natural standing pose, three-quarter view' },
        { name: '歩行ポーズ', icon: 'fa-walking', sceneDesc: 'walking confidently, dynamic pose, motion captured' },
        { name: '座位ポーズ', icon: 'fa-chair', sceneDesc: 'sitting in office chair, business meeting pose, professional setting' },
        { name: '屋外シーン', icon: 'fa-city', sceneDesc: 'outdoor urban setting, city background, natural lighting' },
        { name: 'フォーマル', icon: 'fa-glass-cheers', sceneDesc: 'formal event setting, elegant background, sophisticated atmosphere' }
    ];
    
    simulationImages = [];
    const fabricCount = suitData.fabrics.length;
    const scenesPerFabric = Math.ceil(6 / fabricCount);
    
    console.log(`🎨 Starting AI image generation: ${fabricCount} fabric(s), ${scenesPerFabric} scenes each`);
    
    // 各生地でシミュレーション画像を生成
    for (let fabricIndex = 0; fabricIndex < suitData.fabrics.length; fabricIndex++) {
        const fabric = suitData.fabrics[fabricIndex];
        const scenesToGenerate = baseScenes.slice(0, scenesPerFabric);
        
        for (let sceneIndex = 0; sceneIndex < scenesToGenerate.length; sceneIndex++) {
            const scene = scenesToGenerate[sceneIndex];
            const globalIndex = fabricIndex * scenesPerFabric + sceneIndex;
            
            // プログレスバーを更新
            updateSimulationProgress(
                globalIndex + 1,
                fabricCount * scenesPerFabric,
                `生成中: ${fabric.color} ${fabric.pattern} - ${scene.name}`
            );
            
            let imageData;
            
            // リアルAI画像生成またはプレースホルダー
            if (USE_REAL_AI) {
                imageData = await generateRealSimulationImage(
                    scene.name,
                    scene.sceneDesc,
                    globalIndex,
                    fabric,
                    fabricIndex
                );
            } else {
                imageData = generatePlaceholderImage(
                    scene.name,
                    globalIndex,
                    fabric,
                    fabricIndex + 1
                );
            }
            
            console.log(`✅ Generated image ${globalIndex + 1}: Fabric ${fabricIndex + 1} - ${scene.name}`);
            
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
    await generateRecommendedStyles();
    
    console.log('✅ Total simulation images generated:', simulationImages.length);
    console.log('✅ Recommended styles generated:', recommendedStyles.length);
    displaySimulationImages();
}

// おすすめスタイル生成
async function generateRecommendedStyles() {
    recommendedStyles = [];
    const bodyType = customerData.bodyType;
    const currentStyle = suitData.style;
    
    // 体型に基づくおすすめスタイル
    const recommendations = {
        'slim': [
            { style: 'single3b', reason: '3つボタンで縦のラインを強調し、スリムな体型を より引き立てます', priority: 'high' },
            { style: 'double6b', reason: 'ダブル6Bで胸元にボリュームを出し、バランスの取れたシルエットに', priority: 'medium' }
        ],
        'muscular': [
            { style: 'single2b', reason: '2つボタンでVゾーンを広く取り、がっしりした上半身を美しく見せます', priority: 'high' },
            { style: 'double4b', reason: 'ダブル4Bで重厚感と風格を演出', priority: 'medium' }
        ],
        'heavy': [
            { style: 'single2b', reason: '2つボタンで視線を上に集め、スマートな印象に', priority: 'high' },
            { style: 'single3b', reason: '3つボタンで縦ラインを強調し、すっきりとした印象を作ります', priority: 'medium' }
        ],
        'inverted': [
            { style: 'single2b', reason: '逆三角形の理想的な体型を最大限に活かすクラシックスタイル', priority: 'high' },
            { style: 'double6b', reason: 'フォーマル感を高め、存在感のあるスタイルに', priority: 'medium' }
        ],
        'standard': [
            { style: 'single2b', reason: 'バランスの取れた体型に最も汎用性の高いスタイル', priority: 'high' },
            { style: 'double4b', reason: 'フォーマル感を高めたい時におすすめ', priority: 'medium' }
        ]
    };
    
    const typeRecommendations = recommendations[bodyType] || recommendations['standard'];
    
    for (const rec of typeRecommendations) {
        // 現在選択中のスタイルは除外
        if (rec.style !== currentStyle) {
            let imageData;
            
            // リアルAI画像生成またはプレースホルダー
            if (USE_REAL_AI) {
                imageData = await generateRealSimulationImage(
                    'おすすめスタイル',
                    'professional business portrait, full body standing pose, front view',
                    99,
                    suitData.fabrics[0],
                    0
                );
            } else {
                imageData = generatePlaceholderImage(
                    'おすすめスタイル',
                    99,
                    suitData.fabrics[0],
                    0,
                    rec.style
                );
            }
            
            recommendedStyles.push({
                style: rec.style,
                styleName: getStyleName(rec.style),
                reason: rec.reason,
                priority: rec.priority,
                image: imageData
            });
        }
    }
}

function getStyleName(styleCode) {
    const names = {
        'single2b': 'シングル2ボタン',
        'single3b': 'シングル3ボタン',
        'double4b': 'ダブル4ボタン',
        'double6b': 'ダブル6ボタン'
    };
    return names[styleCode] || styleCode;
}

// シーン説明を取得（AI画像生成用）
function getSceneDescription(sceneName) {
    const descriptions = {
        '正面ポーズ': 'standing straight facing camera, professional business pose, full body shot, formal setting',
        '斜め45度': '45 degree angle view, natural confident standing pose, three-quarter view, professional environment',
        '歩行ポーズ': 'walking confidently forward, dynamic professional pose, motion captured, business setting',
        '座位ポーズ': 'sitting professionally in modern office chair, business meeting pose, executive setting',
        '屋外シーン': 'standing outdoors in urban city environment, modern buildings background, natural daylight',
        'フォーマル': 'formal event setting, elegant luxurious background, sophisticated formal atmosphere'
    };
    return descriptions[sceneName] || 'professional business setting, high-end photography';
}

// 🍌 Genspark Native画像生成（Genspark内専用）
async function generateGensparkNativeImage(sceneName, sceneDescription, sceneIndex, fabric, fabricIndex) {
    try {
        console.log(`🍌 Generating Genspark Native AI image for: ${sceneName}, Fabric ${fabricIndex + 1}`);
        
        // プロンプト生成
        const prompt = generateAIPrompt({
            sceneName,
            sceneDescription,
            fabric,
            suitStyle: suitData.style,
            silhouette: suitData.silhouette,
            lapel: suitData.lapel,
            bodyType: customerData.bodyType,
            height: customerData.height,
            weight: customerData.weight
        });
        
        console.log(`📝 Genspark prompt: ${prompt}`);
        
        // Gensparkエージェントコネクターが存在するか確認
        if (window.gensparkAgent) {
            // エージェントに接続（初回のみ）
            if (!window.gensparkAgent.isConnected) {
                const connected = await window.gensparkAgent.connect();
                if (!connected) {
                    console.warn('⚠️ Failed to connect to agent, using placeholder');
                    return generatePlaceholderImage(sceneName, sceneIndex, fabric, fabricIndex + 1);
                }
            }
            
            // 画像生成リクエスト
            const result = await window.gensparkAgent.generateImage({
                prompt: prompt,
                customerPhoto: customerData.photos[0],
                fabricImage: fabric.image,
                suitStyle: suitData.style,
                color: fabric.color,
                pattern: fabric.pattern,
                silhouette: suitData.silhouette,
                scene: sceneDescription,
                bodyType: customerData.bodyType
            });
            
            if (result.success && result.imageUrl) {
                console.log('✅ Genspark Agent image generated successfully');
                return result.imageUrl;
            } else {
                console.warn('⚠️ Agent generation failed:', result.error);
                return generatePlaceholderImage(sceneName, sceneIndex, fabric, fabricIndex + 1);
            }
        }
        
        // エージェントコネクターがない場合
        console.warn('⚠️ Genspark Agent Connector not found');
        return generatePlaceholderImage(sceneName, sceneIndex, fabric, fabricIndex + 1);
        
    } catch (error) {
        console.error('❌ Error calling Genspark Native API:', error);
        return generatePlaceholderImage(sceneName, sceneIndex, fabric, fabricIndex + 1);
    }
}

// AI画像生成用のプロンプト生成関数
function generateAIPrompt({ sceneName, sceneDescription, fabric, suitStyle, silhouette, lapel, bodyType, height, weight }) {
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
    const colorName = colorNames[fabric.color] || fabric.color;
    const patternName = patternNames[fabric.pattern] || fabric.pattern;
    const silhouetteName = silhouetteNames[silhouette] || silhouette;
    const bodyDesc = bodyTypeDesc[bodyType] || 'professional build';
    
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

// リアルなAI画像生成（本番用）
async function generateRealSimulationImage(sceneName, sceneDescription, sceneIndex, fabric, fabricIndex) {
    // 🍌 Genspark Native モードの場合
    if (USE_GENSPARK_NATIVE) {
        return await generateGensparkNativeImage(sceneName, sceneDescription, sceneIndex, fabric, fabricIndex);
    }
    
    // 通常のAPI呼び出し
    try {
        console.log(`🎨 Generating REAL AI image for: ${sceneName}, Fabric ${fabricIndex + 1}`);
        console.log(`📝 Scene description: ${sceneDescription}`);
        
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
                lapel: suitData.lapel,
                scene: sceneDescription,
                height: customerData.height,
                weight: customerData.weight,
                bodyType: customerData.bodyType
            })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result.success && result.imageUrl) {
            console.log(`✅ AI image generated successfully (Placeholder: ${result.isPlaceholder || false})`);
            return result.imageUrl;
        } else {
            console.warn('⚠️ API returned no image, using fallback');
            // フォールバック：プレースホルダー画像
            return generatePlaceholderImage(sceneName, sceneIndex, fabric, fabricIndex + 1);
        }
        
    } catch (error) {
        console.error('❌ Error calling AI API:', error);
        console.log('📦 Falling back to placeholder image');
        // エラー時はプレースホルダー画像
        return generatePlaceholderImage(sceneName, sceneIndex, fabric, fabricIndex + 1);
    }
}

function generatePlaceholderImage(sceneName, index, fabric = null, fabricNumber = 0, styleOverride = null) {
    // より確実なSVGベースの画像生成
    const colors = ['#1a2332', '#2c3e50', '#34495e', '#7f8c8d', '#95a5a6', '#bdc3c7'];
    const bgColor = colors[index % colors.length];
    
    // シーン名を日本語で表示
    let sceneNameJa = sceneName;
    const sceneMap = {
        '正面ポーズ': '正面・立ちポーズ',
        '斜め45度': '斜め45度・自然な立ちポーズ',
        '歩行ポーズ': '歩行ポーズ（動きのある姿）',
        '座位ポーズ': '座位ポーズ（会議シーン）',
        '屋外シーン': '屋外シーン（都市背景）',
        'フォーマル': 'フォーマルシーン（式典）'
    };
    sceneNameJa = sceneMap[sceneName] || sceneName;
    
    // 生地情報のテキスト
    let fabricInfoJa = '';
    if (fabric && fabricNumber > 0 && fabric.color && fabric.pattern) {
        const colorJa = getColorName(fabric.color);
        const patternJa = getPatternName(fabric.pattern);
        fabricInfoJa = `
            <text x="200" y="465" font-family="'Noto Sans JP', Arial, sans-serif" font-size="14" fill="#d4af37" text-anchor="middle">
                生地${fabricNumber}：${colorJa}・${patternJa}
            </text>
        `;
    }
    
    // スタイル情報（おすすめの場合）
    let styleInfoJa = '';
    if (styleOverride) {
        styleInfoJa = `
            <text x="200" y="485" font-family="'Noto Sans JP', Arial, sans-serif" font-size="16" font-weight="bold" fill="#ffc107" text-anchor="middle">
                ★ おすすめスタイル ★
            </text>
            <text x="200" y="510" font-family="'Noto Sans JP', Arial, sans-serif" font-size="15" fill="white" text-anchor="middle">
                ${getStyleName(styleOverride)}
            </text>
        `;
    } else {
        styleInfoJa = `
            <text x="200" y="495" font-family="'Noto Sans JP', Arial, sans-serif" font-size="12" fill="#95a5a6" text-anchor="middle">
                実運用時にAI画像生成APIで生成
            </text>
        `;
    }
    
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="400" height="600" viewBox="0 0 400 600">
            <!-- 背景グラデーション -->
            <defs>
                <linearGradient id="bgGrad${index}" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style="stop-color:${bgColor};stop-opacity:1" />
                    <stop offset="100%" style="stop-color:${bgColor};stop-opacity:0.7" />
                </linearGradient>
            </defs>
            <rect width="400" height="600" fill="url(#bgGrad${index})"/>
            
            <!-- 人型シルエット（スーツ風） -->
            <!-- 頭 -->
            <circle cx="200" cy="150" r="45" fill="rgba(255, 255, 255, 0.35)"/>
            
            <!-- 首 -->
            <rect x="185" y="190" width="30" height="20" fill="rgba(255, 255, 255, 0.35)"/>
            
            <!-- ジャケット本体 -->
            <path d="M 140 210 L 160 210 L 170 250 L 165 370 L 185 375 L 185 390 L 165 385 L 150 390 L 150 250 Z" 
                  fill="rgba(255, 255, 255, 0.35)"/>
            <path d="M 260 210 L 240 210 L 230 250 L 235 370 L 215 375 L 215 390 L 235 385 L 250 390 L 250 250 Z" 
                  fill="rgba(255, 255, 255, 0.35)"/>
            
            <!-- 体（シャツ部分） -->
            <path d="M 160 210 L 200 205 L 240 210 L 235 370 L 200 375 L 165 370 Z" 
                  fill="rgba(255, 255, 255, 0.4)"/>
            
            <!-- ネクタイ -->
            <path d="M 195 210 L 200 205 L 205 210 L 203 280 L 200 285 L 197 280 Z" 
                  fill="rgba(212, 175, 55, 0.6)"/>
            
            <!-- ラペル -->
            <path d="M 160 210 L 180 210 L 200 240 L 190 210 Z" 
                  fill="rgba(255, 255, 255, 0.2)"/>
            <path d="M 240 210 L 220 210 L 200 240 L 210 210 Z" 
                  fill="rgba(255, 255, 255, 0.2)"/>
            
            <!-- 袖 -->
            <ellipse cx="135" cy="290" rx="25" ry="85" fill="rgba(255, 255, 255, 0.35)"/>
            <ellipse cx="265" cy="290" rx="25" ry="85" fill="rgba(255, 255, 255, 0.35)"/>
            
            <!-- パンツ -->
            <rect x="165" y="375" width="30" height="100" rx="5" fill="rgba(255, 255, 255, 0.35)"/>
            <rect x="205" y="375" width="30" height="100" rx="5" fill="rgba(255, 255, 255, 0.35)"/>
            
            <!-- テキスト（日本語対応） -->
            <text x="200" y="425" font-family="'Noto Sans JP', Arial, sans-serif" font-size="18" font-weight="bold" fill="white" text-anchor="middle">
                AIシミュレーション画像
            </text>
            
            <text x="200" y="448" font-family="'Noto Sans JP', Arial, sans-serif" font-size="15" font-weight="bold" fill="#d4af37" text-anchor="middle">
                ${sceneNameJa}
            </text>
            
            ${fabricInfoJa}
            ${styleInfoJa}
            
            <!-- 枠線（二重線） -->
            <rect x="8" y="8" width="384" height="584" fill="none" stroke="#d4af37" stroke-width="2"/>
            <rect x="12" y="12" width="376" height="576" fill="none" stroke="#d4af37" stroke-width="1"/>
        </svg>
    `;
    
    // SVGをData URLに変換
    const svgDataUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    
    console.log(`Generated SVG image (Japanese) for: ${sceneName}, fabric: ${fabricNumber}`);
    return svgDataUrl;
}

function displaySimulationImages() {
    const gallery = document.getElementById('simulationGallery');
    
    if (!gallery) {
        console.error('Gallery element not found!');
        return;
    }
    
    gallery.innerHTML = '';
    console.log('Displaying simulation images...', simulationImages.length, 'images');
    
    // 生地ごとにグループ化して表示
    if (suitData.fabrics.length > 1) {
        const groupedByFabric = {};
        simulationImages.forEach(img => {
            if (!groupedByFabric[img.fabricIndex]) {
                groupedByFabric[img.fabricIndex] = [];
            }
            groupedByFabric[img.fabricIndex].push(img);
        });
        
        Object.keys(groupedByFabric).forEach(fabricIndex => {
            // 生地セクションヘッダー
            const header = document.createElement('div');
            header.style.cssText = 'grid-column: 1 / -1; margin: 20px 0 10px; padding: 15px; background: linear-gradient(135deg, var(--light-gold) 0%, #fff9e6 100%); border-left: 4px solid var(--gold); border-radius: 8px;';
            const fabric = suitData.fabrics[fabricIndex];
            header.innerHTML = `
                <h3 style="color: var(--primary-navy); margin: 0 0 5px 0; display: flex; align-items: center; gap: 10px;">
                    <i class="fas fa-swatchbook" style="color: var(--gold);"></i>
                    生地${parseInt(fabricIndex) + 1}のシミュレーション
                </h3>
                <p style="color: var(--medium-gray); margin: 0; font-size: 0.9rem;">
                    ${getColorName(fabric.color)} / ${getPatternName(fabric.pattern)}
                </p>
            `;
            gallery.appendChild(header);
            
            // 画像カード
            groupedByFabric[fabricIndex].forEach((img, index) => {
                const card = document.createElement('div');
                card.className = 'simulation-card';
                card.innerHTML = `
                    <img src="${img.image}" alt="${img.name}" onerror="console.error('Image failed to load')">
                    <div class="simulation-card-label">
                        <i class="fas ${img.icon}"></i> ${img.name}
                    </div>
                `;
                gallery.appendChild(card);
                console.log(`Added card for fabric ${fabricIndex}, scene ${index + 1}`);
            });
        });
    } else {
        // 生地が1枚の場合は通常表示
        simulationImages.forEach((img, index) => {
            const card = document.createElement('div');
            card.className = 'simulation-card';
            card.innerHTML = `
                <img src="${img.image}" alt="${img.name}" onerror="console.error('Image ${index + 1} failed to load')">
                <div class="simulation-card-label">
                    <i class="fas ${img.icon}"></i> ${img.name}
                </div>
            `;
            gallery.appendChild(card);
            console.log(`Added card ${index + 1} to gallery`);
        });
    }
    
    // おすすめスタイルセクション
    if (recommendedStyles.length > 0) {
        const recommendHeader = document.createElement('div');
        recommendHeader.style.cssText = 'grid-column: 1 / -1; margin: 30px 0 10px; padding: 20px; background: linear-gradient(135deg, #fff3cd 0%, #fff9e6 100%); border-left: 4px solid #ffc107; border-radius: 8px;';
        recommendHeader.innerHTML = `
            <h3 style="color: var(--primary-navy); margin: 0 0 8px 0; display: flex; align-items: center; gap: 10px;">
                <i class="fas fa-star" style="color: #ffc107;"></i>
                こういうタイプもおすすめ
            </h3>
            <p style="color: var(--medium-gray); margin: 0; font-size: 0.9rem;">
                お客様の体型に合わせた別スタイルのご提案
            </p>
        `;
        gallery.appendChild(recommendHeader);
        
        recommendedStyles.forEach((rec, index) => {
            const card = document.createElement('div');
            card.className = 'simulation-card';
            card.style.border = '3px solid #ffc107';
            card.innerHTML = `
                <img src="${rec.image}" alt="${rec.styleName}">
                <div class="simulation-card-label" style="background: linear-gradient(135deg, #ffc107 0%, #ffb300 100%); color: var(--primary-navy);">
                    <i class="fas fa-star"></i> ${rec.styleName}
                </div>
                <div style="padding: 15px; background: var(--light-gray); font-size: 0.9rem; line-height: 1.5;">
                    <strong style="color: var(--primary-navy);">おすすめ理由:</strong><br>
                    <span style="color: var(--medium-gray);">${rec.reason}</span>
                </div>
            `;
            gallery.appendChild(card);
            console.log(`Added recommended style ${index + 1}: ${rec.styleName}`);
        });
    }
    
    console.log('Gallery updated with', gallery.children.length, 'elements');
}

// レポート生成
function generateReports() {
    generateCustomerReport();
    generateStaffReport();
    generatePresentationSlides();
}

function generateCustomerReport() {
    // シミュレーション画像表示
    const customerGallery = document.getElementById('customerGallery');
    customerGallery.innerHTML = '';
    
    simulationImages.forEach(img => {
        const card = document.createElement('div');
        card.className = 'simulation-card';
        card.innerHTML = `
            <img src="${img.image}" alt="${img.name}">
            <div class="simulation-card-label">
                <i class="fas ${img.icon}"></i> ${img.name}
            </div>
        `;
        customerGallery.appendChild(card);
    });
    
    // 似合う理由
    const reasons = document.getElementById('suitReasons');
    const reasonsData = generateSuitReasons();
    reasons.innerHTML = `
        <div class="report-grid">
            ${reasonsData.map(reason => `
                <div class="report-item">
                    <i class="fas fa-check-circle"></i>
                    <div class="report-item-content">
                        <strong>${reason.title}</strong>
                        <p>${reason.description}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    // 着こなしポイント
    const tips = document.getElementById('stylingTips');
    const tipsData = generateStylingTips();
    tips.innerHTML = `
        <div class="report-grid">
            ${tipsData.map(tip => `
                <div class="report-item">
                    <i class="fas ${tip.icon}"></i>
                    <div class="report-item-content">
                        <strong>${tip.category}</strong>
                        <p>${tip.suggestion}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    // スーツ仕様
    const specs = document.getElementById('suitSpecs');
    const specsData = generateSuitSpecs();
    specs.innerHTML = specsData.map(spec => `
        <div class="report-item">
            <i class="fas fa-info-circle"></i>
            <div class="report-item-content">
                <strong>${spec.label}</strong>
                <p>${spec.value}</p>
            </div>
        </div>
    `).join('');
}

function generateStaffReport() {
    // 体型分析
    const bodyAnalysis = document.getElementById('bodyAnalysis');
    const analysisData = generateBodyAnalysis();
    bodyAnalysis.innerHTML = `
        <div class="report-grid">
            ${analysisData.map(item => `
                <div class="report-item">
                    <i class="fas fa-user-check"></i>
                    <div class="report-item-content">
                        <strong>${item.title}</strong>
                        <p>${item.description}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    // フィッティング注意点
    const fittingNotes = document.getElementById('fittingNotes');
    const fittingData = generateFittingNotes();
    fittingNotes.innerHTML = `
        <div class="report-grid">
            ${fittingData.map(note => `
                <div class="report-item">
                    <i class="fas fa-ruler"></i>
                    <div class="report-item-content">
                        <strong>${note.part}</strong>
                        <p>${note.advice}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    // アップセル提案
    const upsell = document.getElementById('upsellSuggestions');
    const upsellData = generateUpsellSuggestions();
    upsell.innerHTML = `
        <div class="report-grid">
            ${upsellData.map(suggestion => `
                <div class="report-item">
                    <i class="fas fa-chart-line"></i>
                    <div class="report-item-content">
                        <strong>${suggestion.item}</strong>
                        <p>${suggestion.reason}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function generatePresentationSlides() {
    const slidesContainer = document.getElementById('slidesContainer');
    const slides = createPresentationSlides();
    
    slidesContainer.innerHTML = slides.map((slide, index) => `
        <div class="slide">
            <div class="slide-number">${index + 1}</div>
            ${slide}
        </div>
    `).join('');
}

// AIアシスタント機能 - 似合う理由生成
function generateSuitReasons() {
    const reasons = [];
    const bodyType = customerData.bodyType;
    const silhouette = suitData.silhouette;
    const color = suitData.color;
    const lapel = suitData.lapel;
    
    // 体型に基づく理由
    if (bodyType === 'slim') {
        reasons.push({
            title: 'スリムな体型を活かす',
            description: '細身の体型を美しく見せるシルエット設定で、洗練された印象を演出します。'
        });
    } else if (bodyType === 'muscular') {
        reasons.push({
            title: '肩幅を活かした堂々とした印象',
            description: 'がっしりした体型を活かし、力強く信頼感のある印象を与えます。'
        });
    } else if (bodyType === 'inverted') {
        reasons.push({
            title: '逆三角形の理想的な体型',
            description: '肩幅を強調するデザインで、アスリート的な美しいプロポーションを演出します。'
        });
    } else {
        reasons.push({
            title: 'バランスの取れた体型',
            description: '標準的な体型に最適化されたシルエットで、どんなシーンでも好印象を与えます。'
        });
    }
    
    // シルエットに基づく理由
    if (silhouette === 'slim') {
        reasons.push({
            title: 'モダンなスリムシルエット',
            description: '現代的で洗練されたスリムフィットが、スタイリッシュな印象を強調します。'
        });
    } else if (silhouette === 'regular') {
        reasons.push({
            title: 'クラシックなレギュラーフィット',
            description: '時代を超えた定番のフィット感で、あらゆるビジネスシーンに対応します。'
        });
    }
    
    // カラーに基づく理由
    const colorReasons = {
        'navy': {
            title: 'ネイビーが顔色を明るく',
            description: 'ネイビーは肌の色を明るく見せ、知的で誠実な印象を与える万能カラーです。'
        },
        'gray': {
            title: 'グレーの洗練された印象',
            description: 'グレーは都会的で洗練された印象を与え、ビジネスシーンで信頼感を演出します。'
        },
        'charcoal': {
            title: 'チャコールの重厚感',
            description: 'チャコールグレーは重厚感と風格を演出し、フォーマルな場面でも活躍します。'
        },
        'black': {
            title: 'ブラックのフォーマル感',
            description: 'ブラックは最も格式高い印象を与え、重要なシーンでの存在感を高めます。'
        }
    };
    
    if (colorReasons[color]) {
        reasons.push(colorReasons[color]);
    }
    
    // ラペルに基づく理由
    if (lapel === 'peak') {
        reasons.push({
            title: 'ピークラペルの華やかさ',
            description: 'ピークラペルは肩のラインを強調し、華やかで格式高い印象を与えます。'
        });
    } else if (lapel === 'notch') {
        reasons.push({
            title: 'ノッチラペルの汎用性',
            description: 'ノッチラペルは最も汎用性が高く、ビジネスからカジュアルまで幅広く対応します。'
        });
    }
    
    return reasons.slice(0, 4); // 最大4つまで
}

// 着こなしポイント生成
function generateStylingTips() {
    const tips = [];
    const color = suitData.color;
    const pattern = suitData.pattern;
    
    // シャツの推奨
    const shirtSuggestions = {
        'navy': 'ホワイト、サックスブルー、ライトピンク',
        'gray': 'ホワイト、ライトブルー、ラベンダー',
        'charcoal': 'ホワイト、アイスブルー、シルバーグレー',
        'black': 'ホワイト、シャンパンゴールド'
    };
    
    tips.push({
        icon: 'fa-shirt',
        category: 'シャツの選び方',
        suggestion: `${shirtSuggestions[color] || 'ホワイト、淡いブルー系'}がよく合います。清潔感と爽やかさを演出できます。`
    });
    
    // ネクタイの推奨
    const tieSuggestions = {
        'navy': 'シルバーグレー、ワインレッド、イエロー系',
        'gray': 'ネイビー、ボルドー、パープル系',
        'charcoal': 'シルバー、ブルー系、深いレッド',
        'black': 'シルバー、ホワイト、ゴールド系'
    };
    
    tips.push({
        icon: 'fa-ribbon',
        category: 'ネクタイの選び方',
        suggestion: `${tieSuggestions[color] || 'ネイビー、グレー系'}のネクタイで統一感を。柄物も映えるベースカラーです。`
    });
    
    // 靴の推奨
    tips.push({
        icon: 'fa-shoe-prints',
        category: '靴の選び方',
        suggestion: 'ブラックのキャップトゥまたはストレートチップが最適。ビジネスシーンでの定番です。'
    });
    
    // ベルトの推奨
    tips.push({
        icon: 'fa-belt',
        category: 'ベルト・小物',
        suggestion: '靴と同色のレザーベルトを選びましょう。統一感が全体の印象を引き締めます。'
    });
    
    // シーン別アドバイス
    tips.push({
        icon: 'fa-briefcase',
        category: 'ビジネスシーン',
        suggestion: '重要な商談では無地のネクタイ、通常業務では控えめな柄物もOKです。'
    });
    
    tips.push({
        icon: 'fa-glass-cheers',
        category: 'フォーマルシーン',
        suggestion: 'パーティーやレセプションでは、ポケットチーフを追加すると華やかさが増します。'
    });
    
    return tips;
}

// スーツ仕様生成
function generateSuitSpecs() {
    const styleNames = {
        'single2b': 'シングル2ボタン',
        'single3b': 'シングル3ボタン',
        'double4b': 'ダブル4ボタン',
        'double6b': 'ダブル6ボタン'
    };
    
    const colorNames = {
        'navy': 'ネイビー',
        'gray': 'グレー',
        'charcoal': 'チャコール',
        'black': 'ブラック',
        'brown': 'ブラウン',
        'beige': 'ベージュ',
        'custom': 'カスタム'
    };
    
    const patternNames = {
        'solid': '無地',
        'stripe': 'ストライプ',
        'check': 'チェック',
        'herringbone': 'ヘリンボーン',
        'windowpane': 'ウィンドウペーン'
    };
    
    const silhouetteNames = {
        'slim': 'スリム',
        'regular': 'レギュラー',
        'relaxed': 'ゆったり'
    };
    
    const lapelNames = {
        'notch': 'ノッチ',
        'peak': 'ピーク',
        'shawl': 'ショール'
    };
    
    const ventNames = {
        'none': 'なし',
        'center': 'センター',
        'side': 'サイド'
    };
    
    const pocketNames = {
        'flap': 'フラップ',
        'patch': 'パッチ',
        'change': 'チェンジポケット付き'
    };
    
    return [
        { label: 'スーツスタイル', value: styleNames[suitData.style] || '-' },
        { label: 'カラー', value: colorNames[suitData.color] || '-' },
        { label: '柄', value: patternNames[suitData.pattern] || '-' },
        { label: 'シルエット', value: silhouetteNames[suitData.silhouette] || '-' },
        { label: 'ラペル', value: lapelNames[suitData.lapel] || '-' },
        { label: 'ベント', value: ventNames[suitData.vent] || '-' },
        { label: 'ポケット', value: pocketNames[suitData.pocket] || '-' },
        { label: '裏地', value: suitData.lining || '標準' }
    ];
}

// 体型分析生成
function generateBodyAnalysis() {
    const analysis = [];
    const height = parseInt(customerData.height);
    const weight = parseInt(customerData.weight);
    const bmi = weight / ((height / 100) ** 2);
    const bodyType = customerData.bodyType;
    
    // BMI分析
    let bmiCategory = '';
    if (bmi < 18.5) {
        bmiCategory = '痩せ型';
    } else if (bmi < 25) {
        bmiCategory = '標準';
    } else if (bmi < 30) {
        bmiCategory = 'やや肥満';
    } else {
        bmiCategory = '肥満';
    }
    
    analysis.push({
        title: '体型タイプ',
        description: `${getBodyTypeName(bodyType)} / BMI: ${bmi.toFixed(1)} (${bmiCategory})`
    });
    
    // 体型別アドバイス
    const bodyTypeAdvice = {
        'slim': '細身の体型なので、スリムフィットが最も映えます。肩パッドで肩幅を若干補強するとバランスが良くなります。',
        'muscular': 'がっしりした体型なので、ゆとりのあるシルエットを選びつつ、肩のラインを活かすことが重要です。',
        'heavy': 'ぽっちゃり体型には、縦のラインを強調するストライプや、やや長めの着丈が効果的です。',
        'inverted': '逆三角形の理想的な体型です。肩幅を活かし、ウエストを絞ることでより引き締まった印象になります。',
        'standard': 'バランスの取れた体型なので、どのシルエットも似合います。用途に応じて選択しましょう。'
    };
    
    analysis.push({
        title: '体型の特徴',
        description: bodyTypeAdvice[bodyType] || 'バランスの取れた体型です。'
    });
    
    // 肩幅分析
    const shoulderAdvice = {
        'narrow': '肩幅が狭めなので、パッド入りでボリュームを出すか、ピークラペルで視覚的に広く見せる工夫が効果的です。',
        'normal': '標準的な肩幅です。どのスタイルも問題なく着こなせます。',
        'wide': '肩幅が広めなので、ラグランスリーブやナチュラルショルダーで柔らかい印象にするのも良いでしょう。'
    };
    
    analysis.push({
        title: '肩幅の特徴',
        description: shoulderAdvice[customerData.shoulderWidth]
    });
    
    // 推奨補正
    if (bodyType === 'slim') {
        analysis.push({
            title: '補正推奨箇所',
            description: '肩パッド：+0.5cm、ウエスト：やや絞り控えめ'
        });
    } else if (bodyType === 'muscular') {
        analysis.push({
            title: '補正推奨箇所',
            description: '肩幅：実寸+1cm、袖幅：ゆとりあり、ウエスト：絞りすぎない'
        });
    } else if (bodyType === 'heavy') {
        analysis.push({
            title: '補正推奨箇所',
            description: '着丈：やや長め、ウエスト：適度なゆとり、裾幅：広めで安定感'
        });
    } else {
        analysis.push({
            title: '補正推奨箇所',
            description: '標準的な補正で問題ありません'
        });
    }
    
    return analysis;
}

function getBodyTypeName(type) {
    const names = {
        'standard': '標準',
        'slim': '細身',
        'muscular': 'がっしり',
        'heavy': 'ぽっちゃり',
        'inverted': '逆三角形'
    };
    return names[type] || '標準';
}

// フィッティング注意点生成
function generateFittingNotes() {
    const notes = [];
    const bodyType = customerData.bodyType;
    const silhouette = suitData.silhouette;
    
    // 肩幅
    if (bodyType === 'muscular') {
        notes.push({
            part: '肩幅',
            advice: '実寸+1cm推奨。窮屈に感じないよう、動作確認を十分に。'
        });
    } else if (bodyType === 'slim') {
        notes.push({
            part: '肩幅',
            advice: '実寸+0.5cm推奨。肩パッドで補強してバランスを取る。'
        });
    } else {
        notes.push({
            part: '肩幅',
            advice: '実寸通りで問題なし。自然な肩のラインを活かす。'
        });
    }
    
    // 袖丈
    notes.push({
        part: '袖丈',
        advice: 'シャツの袖が1.5cm見える長さに調整。手首の骨の位置を基準に。'
    });
    
    // ウエスト
    if (silhouette === 'slim') {
        notes.push({
            part: 'ウエスト',
            advice: '絞り強めでOK。ただし、座位時の窮屈感をチェック。'
        });
    } else if (silhouette === 'relaxed') {
        notes.push({
            part: 'ウエスト',
            advice: 'ゆとりを持たせる。拳1つ分のスペースを確保。'
        });
    } else {
        notes.push({
            part: 'ウエスト',
            advice: '適度な絞りで、体のラインを綺麗に見せる。'
        });
    }
    
    // 着丈
    if (bodyType === 'heavy') {
        notes.push({
            part: '着丈',
            advice: 'やや長め設定推奨。お尻が半分隠れる程度がバランス良い。'
        });
    } else if (bodyType === 'slim') {
        notes.push({
            part: '着丈',
            advice: '標準〜やや短めで、スタイリッシュな印象に。'
        });
    } else {
        notes.push({
            part: '着丈',
            advice: 'お尻が半分隠れる程度が標準。体型に応じて微調整。'
        });
    }
    
    // パンツ
    notes.push({
        part: 'パンツ丈',
        advice: '靴に軽く触れる程度（ハーフクッション）が基本。ノークッションも選択可。'
    });
    
    notes.push({
        part: 'パンツウエスト',
        advice: 'ベルトなしで落ちない程度の締め付け。座位時の確認を忘れずに。'
    });
    
    return notes;
}

// アップセル提案生成
function generateUpsellSuggestions() {
    const suggestions = [];
    const silhouette = suitData.silhouette;
    const pattern = suitData.pattern;
    
    // 裏地カスタム
    if (!suitData.lining || suitData.lining === '') {
        suggestions.push({
            item: '裏地カスタマイズ',
            reason: 'オリジナルの裏地で個性を演出。脱いだ時の印象が格段にアップします。人気オプションです。'
        });
    }
    
    // 本切羽
    suggestions.push({
        item: '本切羽（袖ボタン開き）',
        reason: 'こだわりの証である本切羽。袖をまくる際のスタイリッシュさが違います。'
    });
    
    // チェンジポケット
    if (suitData.pocket !== 'change') {
        suggestions.push({
            item: 'チェンジポケット追加',
            reason: 'クラシックで洗練された印象を与えるチェンジポケット。英国調スタイルの定番です。'
        });
    }
    
    // ステッチ
    if (silhouette === 'slim') {
        suggestions.push({
            item: 'AMFステッチ',
            reason: 'スリムシルエットと相性抜群。手縫い風のステッチがクラフトマンシップを演出します。'
        });
    }
    
    // 2着目提案
    if (pattern === 'solid') {
        suggestions.push({
            item: '2着目割引対象',
            reason: '無地をベースにご検討中なので、2着目にストライプやチェックを組み合わせると着回しが格段に広がります。'
        });
    } else {
        suggestions.push({
            item: '2着目割引対象',
            reason: '柄物をご検討中なので、2着目に無地のネイビーやグレーを追加すると、週5日の着回しが完璧です。'
        });
    }
    
    // ベスト
    suggestions.push({
        item: 'ベスト（ジレ）追加',
        reason: '3ピースにするとフォーマル度が増し、重要な商談やイベントでの存在感が高まります。'
    });
    
    return suggestions;
}

// プレゼンテーションスライド作成
function createPresentationSlides() {
    const slides = [];
    const customerName = customerData.name || 'お客様';
    const today = new Date().toLocaleDateString('ja-JP');
    
    // スライド1: 表紙
    slides.push(`
        <div class="slide-title" style="margin-top: 80px;">YOUR STYLE SIMULATION</div>
        <div style="text-align: center; margin-top: 40px;">
            <h2 style="font-size: 2rem; color: var(--gold); margin-bottom: 20px;">${customerName} 様</h2>
            <p style="font-size: 1.2rem; color: var(--medium-gray); margin-bottom: 40px;">${today}</p>
            <div style="background: var(--light-gray); padding: 30px; border-radius: 12px; margin-top: 60px;">
                <h3 style="color: var(--primary-navy); margin-bottom: 15px;">スーツ概要</h3>
                <p style="color: var(--medium-gray); line-height: 1.8;">
                    ${getSuitSummary()}
                </p>
            </div>
        </div>
    `);
    
    // スライド2: 体型分析
    const bodyAnalysis = generateBodyAnalysis();
    slides.push(`
        <div class="slide-title">体型分析・似合うスタイルの根拠</div>
        <div class="slide-content" style="text-align: left;">
            ${bodyAnalysis.map(item => `
                <div style="background: var(--light-gray); padding: 25px; border-radius: 12px; margin-bottom: 20px;">
                    <h3 style="color: var(--primary-navy); margin-bottom: 12px; display: flex; align-items: center; gap: 10px;">
                        <i class="fas fa-check-circle" style="color: var(--gold);"></i>
                        ${item.title}
                    </h3>
                    <p style="color: var(--medium-gray); line-height: 1.6;">${item.description}</p>
                </div>
            `).join('')}
        </div>
    `);
    
    // スライド3-5: シミュレーション写真（2枚ずつ）
    for (let i = 0; i < 6; i += 2) {
        const img1 = simulationImages[i];
        const img2 = simulationImages[i + 1];
        
        slides.push(`
            <div class="slide-title">着用シミュレーション ${Math.floor(i / 2) + 1}</div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 30px;">
                <div style="text-align: center;">
                    <img src="${img1.image}" alt="${img1.name}" style="width: 100%; border-radius: 12px; box-shadow: var(--shadow-lg);">
                    <p style="margin-top: 15px; font-weight: 600; color: var(--primary-navy);">
                        <i class="fas ${img1.icon}"></i> ${img1.name}
                    </p>
                </div>
                ${img2 ? `
                    <div style="text-align: center;">
                        <img src="${img2.image}" alt="${img2.name}" style="width: 100%; border-radius: 12px; box-shadow: var(--shadow-lg);">
                        <p style="margin-top: 15px; font-weight: 600; color: var(--primary-navy);">
                            <i class="fas ${img2.icon}"></i> ${img2.name}
                        </p>
                    </div>
                ` : ''}
            </div>
        `);
    }
    
    // スライド6: 着こなしコーディネート提案
    const tips = generateStylingTips();
    slides.push(`
        <div class="slide-title">着こなしコーディネート提案</div>
        <div style="text-align: left; margin-top: 30px;">
            ${tips.map(tip => `
                <div style="background: var(--light-gray); padding: 20px; border-radius: 12px; margin-bottom: 15px;">
                    <h3 style="color: var(--primary-navy); margin-bottom: 10px; display: flex; align-items: center; gap: 10px;">
                        <i class="fas ${tip.icon}" style="color: var(--gold);"></i>
                        ${tip.category}
                    </h3>
                    <p style="color: var(--medium-gray); line-height: 1.6;">${tip.suggestion}</p>
                </div>
            `).join('')}
        </div>
    `);
    
    // スライド7: スーツ仕様詳細
    const specs = generateSuitSpecs();
    slides.push(`
        <div class="slide-title">スーツ仕様詳細</div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 30px;">
            ${specs.map(spec => `
                <div style="background: var(--light-gray); padding: 20px; border-radius: 12px;">
                    <h4 style="color: var(--gold); margin-bottom: 8px; font-size: 0.9rem;">${spec.label}</h4>
                    <p style="color: var(--primary-navy); font-size: 1.2rem; font-weight: 600;">${spec.value}</p>
                </div>
            `).join('')}
        </div>
    `);
    
    // スライド8: 次回提案・メモ欄
    slides.push(`
        <div class="slide-title">次回提案・メモ</div>
        <div style="margin-top: 30px;">
            <div style="background: var(--light-gray); padding: 30px; border-radius: 12px; min-height: 200px; margin-bottom: 20px;">
                <h3 style="color: var(--primary-navy); margin-bottom: 15px;">
                    <i class="fas fa-clipboard"></i> スタッフメモ
                </h3>
                <div style="border-top: 2px dashed var(--border-gray); margin-top: 15px; padding-top: 15px;">
                    <p style="color: var(--medium-gray); line-height: 2; min-height: 100px;">
                        （お客様との会話や特記事項をこちらにメモしてください）
                    </p>
                </div>
            </div>
            <div style="background: var(--light-gold); padding: 25px; border-radius: 12px; border-left: 4px solid var(--gold);">
                <h3 style="color: var(--primary-navy); margin-bottom: 12px;">
                    <i class="fas fa-star"></i> 推奨オプション
                </h3>
                <ul style="color: var(--primary-navy); line-height: 1.8; padding-left: 20px;">
                    <li>裏地カスタマイズ</li>
                    <li>本切羽（袖ボタン開き）</li>
                    <li>2着目割引対象</li>
                </ul>
            </div>
        </div>
    `);
    
    return slides;
}

function getSuitSummary() {
    const styleNames = {
        'single2b': 'シングル2ボタン',
        'single3b': 'シングル3ボタン',
        'double4b': 'ダブル4ボタン',
        'double6b': 'ダブル6ボタン'
    };
    
    const colorNames = {
        'navy': 'ネイビー',
        'gray': 'グレー',
        'charcoal': 'チャコール',
        'black': 'ブラック',
        'brown': 'ブラウン',
        'beige': 'ベージュ'
    };
    
    const patternNames = {
        'solid': '無地',
        'stripe': 'ストライプ',
        'check': 'チェック',
        'herringbone': 'ヘリンボーン',
        'windowpane': 'ウィンドウペーン'
    };
    
    const silhouetteNames = {
        'slim': 'スリムフィット',
        'regular': 'レギュラーフィット',
        'relaxed': 'リラックスフィット'
    };
    
    return `${colorNames[suitData.color] || ''} ${patternNames[suitData.pattern] || ''} / ${styleNames[suitData.style] || ''} / ${silhouetteNames[suitData.silhouette] || ''}`;
}

// レポート表示切り替え
function showReport(reportType) {
    const tabs = document.querySelectorAll('.report-tab');
    const contents = document.querySelectorAll('.report-content');
    
    tabs.forEach(tab => tab.classList.remove('active'));
    contents.forEach(content => content.classList.remove('active'));
    
    event.target.classList.add('active');
    
    if (reportType === 'customer') {
        document.getElementById('customerReport').classList.add('active');
    } else if (reportType === 'staff') {
        document.getElementById('staffReport').classList.add('active');
    } else if (reportType === 'presentation') {
        document.getElementById('presentationReport').classList.add('active');
    }
}

// ローカルストレージ保存
function saveToLocalStorage() {
    localStorage.setItem('suitSimulator_customerData', JSON.stringify(customerData));
    localStorage.setItem('suitSimulator_suitData', JSON.stringify(suitData));
}

function loadFromLocalStorage() {
    const savedCustomerData = localStorage.getItem('suitSimulator_customerData');
    const savedSuitData = localStorage.getItem('suitSimulator_suitData');
    
    if (savedCustomerData) {
        customerData = JSON.parse(savedCustomerData);
        updatePhotoPreview();
        
        // フォームに値を復元
        document.getElementById('customerName').value = customerData.name || '';
        document.getElementById('height').value = customerData.height || '';
        document.getElementById('weight').value = customerData.weight || '';
        document.getElementById('age').value = customerData.age || '';
        document.getElementById('bodyType').value = customerData.bodyType || '';
        document.getElementById('shoulderWidth').value = customerData.shoulderWidth || 'normal';
        document.getElementById('skinTone').value = customerData.skinTone || 'normal';
    }
    
    if (savedSuitData) {
        suitData = JSON.parse(savedSuitData);
        
        // 旧形式との互換性（fabricImage → fabrics配列）
        if (suitData.fabricImage && (!suitData.fabrics || suitData.fabrics.length === 0)) {
            suitData.fabrics = [{
                id: Date.now(),
                image: suitData.fabricImage,
                color: suitData.color || '',
                pattern: suitData.pattern || '',
                analyzed: false
            }];
            delete suitData.fabricImage; // 旧形式を削除
        }
        
        // 生地プレビューを復元
        if (suitData.fabrics && suitData.fabrics.length > 0) {
            updateFabricPreview();
            // AI自動判定ボタンを表示
            document.getElementById('aiAnalysisButton').style.display = 'block';
        }
        
        // スーツスタイルの選択状態を復元
        if (suitData.style) {
            const styleOption = document.querySelector(`.style-option[data-value="${suitData.style}"]`);
            if (styleOption) {
                styleOption.classList.add('selected');
            }
        }
        
        // フォームに値を復元
        document.getElementById('color').value = suitData.color || '';
        document.getElementById('pattern').value = suitData.pattern || '';
        document.getElementById('silhouette').value = suitData.silhouette || '';
        document.getElementById('lapel').value = suitData.lapel || 'notch';
        document.getElementById('vent').value = suitData.vent || 'center';
        document.getElementById('pocket').value = suitData.pocket || 'flap';
        document.getElementById('lining').value = suitData.lining || '';
    }
}

// リセット
function resetApp() {
    if (confirm('すべてのデータをリセットして、新しいお客様の情報を入力しますか？')) {
        localStorage.removeItem('suitSimulator_customerData');
        localStorage.removeItem('suitSimulator_suitData');
        location.reload();
    }
}