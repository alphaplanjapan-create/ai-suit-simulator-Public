/**
 * 🍌 Genspark Custom Agent 連携モジュール
 * nano-banana-pro を使用してリアルなAI画像生成
 */

class GensparkAgentConnector {
    constructor() {
        this.agentId = null;
        this.sessionId = null;
        this.isConnected = false;
        this.messageQueue = [];
    }

    /**
     * エージェントに接続
     */
    async connect() {
        try {
            console.log('🍌 Connecting to Genspark Agent...');
            
            // Gensparkエージェントとのハンドシェイク
            this.sessionId = this.generateSessionId();
            
            // メッセージリスナーを設定
            window.addEventListener('message', this.handleAgentMessage.bind(this));
            
            // 接続確認メッセージを送信
            this.sendMessage({
                type: 'agent_connect',
                sessionId: this.sessionId,
                timestamp: Date.now()
            });
            
            // 接続確認を待つ（最大5秒）
            const connected = await this.waitForConnection(5000);
            
            if (connected) {
                this.isConnected = true;
                console.log('✅ Connected to Genspark Agent');
                return true;
            } else {
                console.warn('⚠️ Agent connection timeout');
                return false;
            }
            
        } catch (error) {
            console.error('❌ Failed to connect to agent:', error);
            return false;
        }
    }

    /**
     * 画像生成リクエスト
     */
    async generateImage({
        prompt,
        customerPhoto,
        fabricImage,
        suitStyle,
        color,
        pattern,
        silhouette,
        scene,
        bodyType
    }) {
        try {
            console.log('🎨 Requesting image generation from agent...');
            
            const requestId = this.generateRequestId();
            
            const message = {
                type: 'image_generation_request',
                requestId: requestId,
                sessionId: this.sessionId,
                data: {
                    tool: 'image_generation',
                    parameters: {
                        model: 'nano-banana-pro',
                        prompt: prompt,
                        aspect_ratio: '3:4',
                        image_size: '2k',
                        image_urls: [customerPhoto, fabricImage].filter(Boolean),
                        task_summary: `Generate ${suitStyle} suit wearing simulation: ${color} ${pattern}, ${scene}`
                    },
                    metadata: {
                        suitStyle,
                        color,
                        pattern,
                        silhouette,
                        scene,
                        bodyType
                    }
                },
                timestamp: Date.now()
            };
            
            // リクエストを送信
            this.sendMessage(message);
            
            // レスポンスを待つ（最大60秒）
            const response = await this.waitForResponse(requestId, 60000);
            
            if (response && response.success && response.imageUrl) {
                console.log('✅ Image generated successfully:', response.imageUrl);
                return {
                    success: true,
                    imageUrl: response.imageUrl,
                    metadata: response.metadata
                };
            } else {
                console.warn('⚠️ Image generation failed or timeout');
                return {
                    success: false,
                    error: response?.error || 'Generation timeout'
                };
            }
            
        } catch (error) {
            console.error('❌ Error during image generation:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    /**
     * エージェントからのメッセージを処理
     */
    handleAgentMessage(event) {
        // セキュリティチェック（必要に応じて origin を確認）
        // if (event.origin !== 'https://www.genspark.ai') return;
        
        const message = event.data;
        
        if (!message || !message.type) return;
        
        console.log('📨 Received message from agent:', message.type);
        
        switch (message.type) {
            case 'agent_connected':
                this.agentId = message.agentId;
                this.isConnected = true;
                break;
                
            case 'image_generation_response':
                this.messageQueue.push(message);
                break;
                
            case 'agent_error':
                console.error('Agent error:', message.error);
                this.messageQueue.push(message);
                break;
                
            default:
                console.log('Unknown message type:', message.type);
        }
    }

    /**
     * メッセージを送信
     */
    sendMessage(message) {
        if (window.parent && window.parent !== window) {
            // iFrame内で実行されている場合
            window.parent.postMessage(message, '*');
        } else if (window.opener) {
            // 新しいウィンドウで開かれている場合
            window.opener.postMessage(message, '*');
        } else {
            // Genspark環境を検出
            console.log('📤 Sending message:', message);
            // 実際の実装はGenspark環境に依存
        }
    }

    /**
     * 接続確認を待つ
     */
    waitForConnection(timeout) {
        return new Promise((resolve) => {
            const startTime = Date.now();
            
            const checkConnection = setInterval(() => {
                if (this.isConnected) {
                    clearInterval(checkConnection);
                    resolve(true);
                } else if (Date.now() - startTime > timeout) {
                    clearInterval(checkConnection);
                    resolve(false);
                }
            }, 100);
        });
    }

    /**
     * レスポンスを待つ
     */
    waitForResponse(requestId, timeout) {
        return new Promise((resolve) => {
            const startTime = Date.now();
            
            const checkResponse = setInterval(() => {
                // メッセージキューから該当するレスポンスを探す
                const response = this.messageQueue.find(
                    msg => msg.requestId === requestId
                );
                
                if (response) {
                    clearInterval(checkResponse);
                    // キューから削除
                    this.messageQueue = this.messageQueue.filter(
                        msg => msg.requestId !== requestId
                    );
                    resolve(response);
                } else if (Date.now() - startTime > timeout) {
                    clearInterval(checkResponse);
                    resolve(null);
                }
            }, 100);
        });
    }

    /**
     * セッションIDを生成
     */
    generateSessionId() {
        return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    /**
     * リクエストIDを生成
     */
    generateRequestId() {
        return 'req_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    /**
     * 切断
     */
    disconnect() {
        this.isConnected = false;
        this.agentId = null;
        console.log('🔌 Disconnected from Genspark Agent');
    }
}

// グローバルインスタンス
window.gensparkAgent = new GensparkAgentConnector();
