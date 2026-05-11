require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Data file path
const DATA_FILE = path.join(__dirname, 'data.json');

// Initialize data file if not exists
if (!fs.existsSync(DATA_FILE)) {
    const initialData = {
        users: {},
        usage: {}
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
}

// Helper: Read data
function readData() {
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf-8');
        return JSON.parse(data);
    } catch (err) {
        return { users: {}, usage: {} };
    }
}

// Helper: Write data
function writeData(data) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// Helper: Check daily limit
function checkDailyLimit(username) {
    const data = readData();
    const today = new Date().toISOString().split('T')[0];
    
    if (!data.usage[username]) {
        data.usage[username] = {};
    }
    
    if (!data.usage[username][today]) {
        data.usage[username][today] = 0;
    }
    
    return data.usage[username][today] < 10; // Free tier: 10 requests/day
}

// Helper: Increment usage
function incrementUsage(username) {
    const data = readData();
    const today = new Date().toISOString().split('T')[0];
    
    if (!data.usage[username]) {
        data.usage[username] = {};
    }
    if (!data.usage[username][today]) {
        data.usage[username][today] = 0;
    }
    
    data.usage[username][today]++;
    writeData(data);
}

// ================== ROUTES ==================

// 1. Login (simple username-based)
app.post('/api/login', (req, res) => {
    const { username } = req.body;
    
    if (!username || username.trim().length < 2) {
        return res.status(400).json({ success: false, message: 'Username must be at least 2 characters' });
    }
    
    const data = readData();
    if (!data.users[username]) {
        data.users[username] = { created: new Date().toISOString() };
        writeData(data);
    }
    
    res.json({ success: true, message: 'Login successful', username });
});

// 2. Get usage
app.get('/api/usage/:username', (req, res) => {
    const { username } = req.params;
    const data = readData();
    const today = new Date().toISOString().split('T')[0];
    
    const used = data.usage[username]?.[today] || 0;
    const remaining = 10 - used;
    
    res.json({ used, remaining, limit: 10 });
});

// 3. Generate Text (AI Content)
app.post('/api/generate-text', async (req, res) => {
    const { username, type, prompt } = req.body;
    
    // Check daily limit
    if (!checkDailyLimit(username)) {
        return res.status(429).json({ 
            success: false, 
            message: 'Daily limit reached! Upgrade to premium for unlimited access.' 
        });
    }
    
    if (!prompt) {
        return res.status(400).json({ success: false, message: 'Prompt is required' });
    }
    
    try {
        let systemPrompt = '';
        let userPrompt = prompt;
        
        switch (type) {
            case 'facebook':
                systemPrompt = 'You are a social media expert. Write engaging Facebook posts that get likes and shares.';
                userPrompt = `Write a creative Facebook post about: ${prompt}. Make it engaging, include emojis, and keep it under 300 characters.`;
                break;
            case 'blog':
                systemPrompt = 'You are a professional blog writer. Write informative and engaging blog content.';
                userPrompt = `Write a complete blog post about: ${prompt}. Include introduction, main points, and conclusion.`;
                break;
            case 'youtube':
                systemPrompt = 'You are a YouTube content creator. Write engaging video scripts.';
                userPrompt = `Write a YouTube video script about: ${prompt}. Include hook, content, and call-to-action.`;
                break;
            default:
                return res.status(400).json({ success: false, message: 'Invalid type' });
        }
        
        // Call Groq API
        const axios = require('axios');
        const response = await axios.post(
            'https://api.groq.com/openai/v1/chat/completions',
            {
                model: 'llama-3.1-8b-instant',
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userPrompt }
                ],
                temperature: 0.7,
                max_tokens: 1024
            },
            {
                headers: {
                    'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
                    'Content-Type': 'application/json'
                }
            }
        );
        
        const generatedText = response.data.choices[0].message.content;
        
        // Increment usage
        incrementUsage(username);
        
        res.json({ success: true, result: generatedText });
        
    } catch (error) {
        console.error('Text generation error:', error.message);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to generate text. Please check your API key and try again.' 
        });
    }
});

// 4. Generate Image (AI Poster)
app.post('/api/generate-image', async (req, res) => {
    const { username, prompt } = req.body;
    
    // Check daily limit
    if (!checkDailyLimit(username)) {
        return res.status(429).json({ 
            success: false, 
            message: 'Daily limit reached! Upgrade to premium for unlimited access.' 
        });
    }
    
    if (!prompt) {
        return res.status(400).json({ success: false, message: 'Prompt is required' });
    }
    
    try {
        const axios = require('axios');
        
        // Using HuggingFace Stable Diffusion API
        const response = await axios.post(
            'https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-2-1-base',
            { inputs: prompt },
            {
                headers: {
                    'Authorization': `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
                    'Content-Type': 'application/json'
                },
                responseType: 'arraybuffer'
            }
        );
        
        // Convert to base64
        const base64Image = Buffer.from(response.data).toString('base64');
        const imageUrl = `data:image/png;base64,${base64Image}`;
        
        // Increment usage
        incrementUsage(username);
        
        res.json({ success: true, image: imageUrl });
        
    } catch (error) {
        console.error('Image generation error:', error.message);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to generate image. Please check your API key and try again.' 
        });
    }
});

// Serve frontend for any other route
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Zenova AI Studio running on http://localhost:${PORT}`);
});