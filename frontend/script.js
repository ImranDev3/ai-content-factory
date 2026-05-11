// ==================== Zenova AI Studio - Frontend JavaScript ====================

const API_URL = window.location.origin;

// State
let currentUser = null;
let currentTool = 'facebook';

// ==================== Initialize ====================
// Check if user is already logged in
window.addEventListener('DOMContentLoaded', () => {
    const savedUser = localStorage.getItem('zenova_user');
    if (savedUser) {
        currentUser = savedUser;
        showApp();
        updateUsage();
    }
});

// ==================== Login/Logout ====================
async function login() {
    const username = document.getElementById('usernameInput').value.trim();
    
    if (!username || username.length < 2) {
        alert('Please enter a username (at least 2 characters)');
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/api/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username })
        });
        
        const data = await response.json();
        
        if (data.success) {
            currentUser = data.username;
            localStorage.setItem('zenova_user', currentUser);
            showApp();
            updateUsage();
        } else {
            alert(data.message);
        }
    } catch (err) {
        alert('Failed to login. Make sure the server is running!');
    }
}

function logout() {
    localStorage.removeItem('zenova_user');
    currentUser = null;
    document.getElementById('loginModal').classList.remove('hidden');
    document.getElementById('app').classList.add('hidden');
}

function showApp() {
    document.getElementById('loginModal').classList.add('hidden');
    document.getElementById('app').classList.remove('hidden');
    document.getElementById('userDisplay').textContent = `👤 ${currentUser}`;
}

// ==================== Usage Tracking ====================
async function updateUsage() {
    try {
        const response = await fetch(`${API_URL}/api/usage/${currentUser}`);
        const data = await response.json();
        
        document.getElementById('usageBadge').textContent = `${data.remaining}/${data.limit} left`;
        
        // Update color based on remaining
        const badge = document.getElementById('usageBadge');
        if (data.remaining <= 3) {
            badge.style.color = '#ef4444';
        } else if (data.remaining <= 5) {
            badge.style.color = '#f59e0b';
        } else {
            badge.style.color = '#22c55e';
        }
    } catch (err) {
        console.error('Failed to get usage:', err);
    }
}

// ==================== Tab Switching ====================
function switchTab(tab) {
    // Update nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.tab === tab) btn.classList.add('active');
    });
    
    // Show/hide tab content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(`${tab}Tab`).classList.add('active');
    
    // Reset output
    hideOutputs();
}

function selectTool(tool) {
    currentTool = tool;
    
    // Update tool buttons
    document.querySelectorAll('.tool-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.tool === tool) btn.classList.add('active');
    });
    
    // Update prompt label
    const labels = {
        facebook: 'What do you want to post?',
        blog: 'What topic do you want to write about?',
        youtube: 'What is your video about?'
    };
    document.getElementById('promptLabel').textContent = labels[tool];
    
    // Clear previous output
    hideOutputs();
}

function hideOutputs() {
    document.getElementById('contentOutput').classList.add('hidden');
    document.getElementById('imageOutput').classList.add('hidden');
}

// ==================== Generate Content ====================
async function generateContent() {
    const prompt = document.getElementById('contentPrompt').value.trim();
    
    if (!prompt) {
        alert('Please enter a prompt');
        return;
    }
    
    // Show loading
    showLoading(true);
    
    try {
        const response = await fetch(`${API_URL}/api/generate-text`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: currentUser,
                type: currentTool,
                prompt: prompt
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            document.getElementById('generatedContent').textContent = data.result;
            document.getElementById('contentOutput').classList.remove('hidden');
            updateUsage();
        } else {
            alert(data.message);
        }
    } catch (err) {
        alert('Failed to generate content. Please try again!');
    } finally {
        showLoading(false);
    }
}

// ==================== Generate Image ====================
async function generateImage() {
    const prompt = document.getElementById('imagePrompt').value.trim();
    
    if (!prompt) {
        alert('Please enter a prompt for the image');
        return;
    }
    
    // Show loading
    showLoading(true);
    
    try {
        const response = await fetch(`${API_URL}/api/generate-image`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: currentUser,
                prompt: prompt
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            document.getElementById('generatedImage').src = data.image;
            document.getElementById('imageOutput').classList.remove('hidden');
            updateUsage();
        } else {
            alert(data.message);
        }
    } catch (err) {
        alert('Failed to generate image. Please try again!');
    } finally {
        showLoading(false);
    }
}

// ==================== Copy & Download ====================
function copyContent() {
    const content = document.getElementById('generatedContent').textContent;
    navigator.clipboard.writeText(content).then(() => {
        const btn = document.querySelector('#contentOutput .copy-btn');
        const originalText = btn.textContent;
        btn.textContent = '✅ Copied!';
        setTimeout(() => btn.textContent = originalText, 2000);
    });
}

function downloadImage() {
    const img = document.getElementById('generatedImage');
    const link = document.createElement('a');
    link.href = img.src;
    link.download = `zenova-poster-${Date.now()}.png`;
    link.click();
}

// ==================== Loading ====================
function showLoading(show) {
    const overlay = document.getElementById('loadingOverlay');
    if (show) {
        overlay.classList.remove('hidden');
    } else {
        overlay.classList.add('hidden');
    }
}