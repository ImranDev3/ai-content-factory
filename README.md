<p align="center">
  <img src="https://img.shields.io/badge/Zenova-AI_Studio-8b5cf6?style=for-the-badge&logo=rocket&logoColor=white" alt="Zenova AI Studio">
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License">
  <img src="https://img.shields.io/badge/Version-1.0.0-blue?style=for-the-badge" alt="Version">
</p>

<p align="center">
  <strong>✨ AI Content & Poster Generation SaaS Platform</strong><br>
  Free-tier friendly • No database required • Deploy anywhere
</p>

---

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [API Setup Guide](#api-setup-guide)
- [How to Run Locally](#how-to-run-locally)
- [Deployment Guide](#deployment-guide)
- [API Endpoints](#api-endpoints)
- [Contributing](#contributing)
- [License](#license)

---

## 📖 About

**Zenova AI Studio** is a free-tier friendly AI SaaS platform that allows users to:
- Generate AI-powered content (Facebook posts, blog articles, YouTube scripts)
- Create stunning AI-generated posters/images
- Track daily usage with simple username-based login

Perfect for content creators, marketers, and small businesses looking for free AI tools!

---

## ✨ Features

### AI Content Generator
- 📘 **Facebook Post Generator** - Create engaging social media posts
- 📝 **Blog Writer** - Write complete blog articles
- 🎬 **YouTube Script Generator** - Create video scripts with hooks

### AI Poster Generator
- 🖼️ **Text-to-Image** - Generate posters from text prompts
- ⬇️ **Download Support** - Save generated images easily

### User System
- 👤 **Simple Login** - Username-based (no password required)
- 📊 **Daily Limits** - Free tier: 10 requests/day

### UI/UX
- 🌙 **Dark Theme** - Modern SaaS aesthetic
- 📱 **Responsive** - Works on mobile & desktop
- ⚡ **Fast** - No heavy frameworks

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | HTML, CSS, JavaScript (Vanilla) |
| Backend | Node.js + Express |
| AI APIs | Groq (Text), HuggingFace (Images) |
| Storage | JSON file (no database) |
| Deployment | Render (Backend), Netlify (Frontend) |

---

## 📁 Project Structure

```
zenova-ai-studio/
├── frontend/
│   ├── index.html      # Main HTML file
│   ├── style.css       # Styles (dark theme)
│   └── script.js       # Frontend JavaScript
├── backend/
│   ├── server.js       # Express server & API routes
│   ├── data.json       # User data storage
│   └── .env.example    # Environment variables template
├── package.json        # Node dependencies
├── .gitignore          # Git ignore rules
├── LICENSE             # MIT License
└── README.md           # This file
```

---

## 🚀 Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Step 1: Clone the Repository
```bash
git clone https://github.com/ImranDev3/ai-content-factory.git
cd ai-content-factory
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Set Up Environment Variables
```bash
# Copy the example file
copy backend\.env.example backend\.env

# Or on Linux/Mac:
cp backend/.env.example backend/.env
```

### Step 4: Add Your API Keys
Edit `backend/.env` file and add your API keys (see below).

---

## 🔑 API Setup Guide

### 1. Groq API (For Text Generation)

1. Go to [Groq Console](https://console.groq.com/)
2. Sign up/Login
3. Click **"Create API Key"**
4. Copy the key
5. Add to `.env`:
   ```
   GROQ_API_KEY=gsk_your_key_here
   ```

**Free Tier:** 500,000 tokens/month - completely free!

### 2. HuggingFace API (For Image Generation)

1. Go to [HuggingFace Settings](https://huggingface.co/settings/tokens)
2. Create a new token (write permission)
3. Copy the token
4. Add to `.env`:
   ```
   HUGGINGFACE_API_KEY=hf_your_token_here
   ```

**Free Tier:** 500 images/month - completely free!

---

## ▶️ How to Run Locally

### Start the Server
```bash
npm start
```

The app will be available at:
- **Frontend:** http://localhost:3000
- **API:** http://localhost:3000/api

### Development Mode
```bash
npm run dev
```

---

## 🚀 Deployment Guide

### Option A: Render (Backend) + Netlify (Frontend)

#### Backend - Deploy to Render
1. Create a [Render](https://render.com) account
2. Click **"New"** → **"Web Service"**
3. Connect your GitHub repository
4. Configure:
   - Build Command: `npm install`
   - Start Command: `node backend/server.js`
5. Add Environment Variables:
   - `GROQ_API_KEY`
   - `HUGGINGFACE_API_KEY`
   - `PORT` = 3000
6. Click **Deploy**

#### Frontend - Deploy to Netlify
1. Create a [Netlify](https://netlify.com) account
2. Click **"Add new site"** → **"Import an existing project"**
3. Connect your GitHub repository
4. Set:
   - Base directory: `frontend`
   - Publish directory: `.`
5. Deploy!

### Option B: Render Only (Full Stack)
1. Deploy backend to Render (as above)
2. Set `FRONTEND_URL` to your Netlify URL
3. Update API_URL in frontend/script.js to point to your Render backend

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/login` | Simple username login |
| GET | `/api/usage/:username` | Get daily usage |
| POST | `/api/generate-text` | Generate AI content |
| POST | `/api/generate-image` | Generate AI image |

### Request Examples

**Login:**
```bash
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username": "john"}'
```

**Generate Text:**
```bash
curl -X POST http://localhost:3000/api/generate-text \
  -H "Content-Type: application/json" \
  -d '{"username": "john", "type": "facebook", "prompt": "AI is awesome"}'
```

**Generate Image:**
```bash
curl -X POST http://localhost:3000/api/generate-image \
  -H "Content-Type: application/json" \
  -d '{"username": "john", "prompt": "A futuristic city at night"}'
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## ⭐ Show Your Support

If you found this useful, please give it a star!

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/ImranDev3">ImranDev3</a>
</p>