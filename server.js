require('dotenv').config();
const express = require('express');
const crypto = require('crypto');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const GROQ_API_KEY = process.env.GROQ_API_KEY || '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';
const AUTH_PASSWORD = process.env.AUTH_PASSWORD || 'Testchatbot112@';



const sessions = new Set();

function generateSessionId() {
    return crypto.randomBytes(32).toString('hex');
}

function verifyToken(token) {
    return sessions.has(token);
}

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint
app.post('/api', async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    const { action, password, messages } = req.body;

    if (action === 'auth') {
        if (password === AUTH_PASSWORD) {
            const sessionId = generateSessionId();
            sessions.add(sessionId);
            return res.status(200).json({ success: true, sessionId });
        }
        return res.status(401).json({ success: false, message: 'Mật khẩu không đúng' });
    }

    if (action === 'chat') {
        const authHeader = req.headers.authorization;
        const sessionId = authHeader?.replace('Bearer ', '');
        
        if (!sessionId || !verifyToken(sessionId)) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        
        try {
            const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${GROQ_API_KEY}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    model: 'llama3-8b-8192',
                    messages: [
                        {
                            role: 'system',
                            content: `Bạn là một AI Assistant chuyên về AI và AI Agents. Hãy trả lời bằng tiếng Việt, ngắn gọn, chính xác và dễ hiểu. 

Các chủ đề bạn có thể trả lời:
- AI (Trí tuệ nhân tạo) là gì, các loại AI, ứng dụng AI
- AI Agents - kiến trúc, framework (LangChain, CrewAI, AutoGen, etc.)
- Machine Learning, Deep Learning, Neural Networks
- LLM (Large Language Models) - GPT, Llama, Claude, etc.
- Prompt Engineering
- Tools và APIs trong AI development
- Các xu hướng AI mới nhất`
                        },
                        ...messages
                    ],
                    max_tokens: 1024,
                    temperature: 0.7
                })
            });

            const data = await response.json();
            
            if (data.error) {
                return res.status(500).json({ error: data.error.message });
            }

            return res.status(200).json({
                reply: data.choices[0].message.content,
                usage: data.usage
            });
        } catch (error) {
            console.error('Error:', error);
            return res.status(500).json({ error: 'Lỗi server' });
        }
    }

    return res.status(400).json({ error: 'Bad request' });
});

app.listen(PORT, () => {
    console.log(`Chatbot đang chạy tại: http://localhost:${PORT}`);
    console.log(`Mật khẩu đăng nhập: ${AUTH_PASSWORD}`);
});
