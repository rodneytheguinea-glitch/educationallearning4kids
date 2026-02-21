const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ========== STEALTH PROXY ==========
app.get('/view-educational-content', async (req, res) => {
  const contentUrl = req.query.source;
  
  if (!contentUrl) {
    return res.status(400).json({ 
      error: 'Educational content source URL is required' 
    });
  }
  
  try {
    const response = await fetch(contentUrl);
    const contentType = response.headers.get('content-type') || 'text/html';
    let content = await response.text();
    
    // Rewrite URLs
    content = content
      .replace(/(href|src|action)=["']https?:\/\//gi, (match, attr) => {
        return `${attr}="/view-educational-content?source=`;
      })
      .replace(/url\(https?:\/\//gi, 'url(/view-educational-content?source=')
      .replace(/fetch\(["']https?:\/\//gi, 'fetch("/view-educational-content?source=')
      .replace(/window\.location/gi, '');
    
    res.setHeader('Content-Type', contentType);
    res.send(content);
    
  } catch (error) {
    res.status(500).json({ 
      error: 'Unable to load educational content'
    });
  }
});

// ========== MAIN PORTAL ==========
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Educational Learning 4 Kids</title>
      <style>
        :root {
          --primary: #4361ee;
          --bg: #f8f9fa;
          --text: #2b2d42;
        }
        
        body {
          font-family: Arial, sans-serif;
          margin: 0;
          padding: 20px;
          background: var(--bg);
          color: var(--text);
        }
        
        .container {
          max-width: 1000px;
          margin: 0 auto;
        }
        
        .header {
          text-align: center;
          padding: 40px 20px;
          background: white;
          border-radius: 15px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          margin-bottom: 30px;
        }
        
        .btn {
          background: var(--primary);
          color: white;
          padding: 12px 24px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-size: 16px;
          margin: 10px;
        }
        
        .input-group {
          display: flex;
          gap: 10px;
          margin: 20px 0;
        }
        
        .url-input {
          flex: 1;
          padding: 12px;
          border: 2px solid #ddd;
          border-radius: 8px;
          font-size: 16px;
        }
        
        .tabs {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }
        
        .tab {
          padding: 10px 20px;
          background: white;
          border-radius: 8px;
          cursor: pointer;
        }
        
        .tab.active {
          background: var(--primary);
          color: white;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎓 Educational Learning 4 Kids</h1>
          <p>Interactive learning platform for children</p>
        </div>
        
        <div class="tabs">
          <div class="tab active" onclick="switchTab('home')">Home</div>
          <div class="tab" onclick="switchTab('viewer')">Content Viewer</div>
          <div class="tab" onclick="switchTab('games')">Games</div>
          <div class="tab" onclick="switchTab('settings')">Settings</div>
        </div>
        
        <div id="homeTab" class="tab-content">
          <h2>Welcome!</h2>
          <p>Safe educational platform for kids. Use the Content Viewer to access educational websites.</p>
          <button class="btn" onclick="switchTab('viewer')">Open Content Viewer</button>
        </div>
        
        <div id="viewerTab" class="tab-content" style="display: none;">
          <h2>Educational Content Viewer</h2>
          <p>Enter URL of educational website:</p>
          <div class="input-group">
            <input type="text" class="url-input" id="contentUrl" placeholder="https://example.com">
            <button class="btn" onclick="loadContent()">View</button>
          </div>
          <p>Quick links:</p>
          <button class="btn" onclick="openSite('https://wikipedia.org')">Wikipedia</button>
          <button class="btn" onclick="openSite('https://khanacademy.org')">Khan Academy</button>
          <button class="btn" onclick="openSite('https://pbskids.org')">PBS Kids</button>
        </div>
        
        <div id="gamesTab" class="tab-content" style="display: none;">
          <h2>Educational Games</h2>
          <p>Games coming soon!</p>
        </div>
        
        <div id="settingsTab" class="tab-content" style="display: none;">
          <h2>Settings</h2>
          <p>Dark Mode: <input type="checkbox" id="darkMode"></p>
          <p>Tab Cloaking: <input type="checkbox" id="cloaking"></p>
          <button class="btn" onclick="saveSettings()">Save</button>
        </div>
      </div>
      
      <script>
        function switchTab(tabName) {
          // Hide all tabs
          document.querySelectorAll('.tab-content').forEach(tab => {
            tab.style.display = 'none';
          });
          
          // Show selected tab
          document.getElementById(tabName + 'Tab').style.display = 'block';
          
          // Update tab buttons
          document.querySelectorAll('.tab').forEach(tab => {
            tab.classList.remove('active');
          });
          event.target.classList.add('active');
        }
        
        function loadContent() {
          const url = document.getElementById('contentUrl').value;
          if (!url) return alert('Enter URL');
          openSite(url);
        }
        
        function openSite(url) {
          window.open('/view-educational-content?source=' + encodeURIComponent(url), '_blank');
        }
        
        function saveSettings() {
          const darkMode = document.getElementById('darkMode').checked;
          const cloaking = document.getElementById('cloaking').checked;
          
          if (darkMode) {
            document.documentElement.style.setProperty('--bg', '#121212');
            document.documentElement.style.setProperty('--text', '#ffffff');
          }
          
          if (cloaking) {
            document.title = 'Google Classroom - Assignment';
          }
          
          alert('Settings saved!');
        }
        
        // Initialize
        switchTab('home');
      </script>
    </body>
    </html>
  `);
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Educational Learning 4 Kids running on port ${PORT}`);
});
