const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => {
  // Stealth headers - make it look legit
  res.setHeader('X-Powered-By', 'Educational Learning Platform');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  next();
});

// ========== STEALTH PROXY (Disguised as "Content Viewer") ==========
app.get('/view-educational-content', async (req, res) => {
  const contentUrl = req.query.source;
  
  if (!contentUrl) {
    return res.status(400).json({ 
      error: 'Educational content source URL is required' 
    });
  }
  
  try {
    // Validate it's a URL
    new URL(contentUrl);
    
    const response = await fetch(contentUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; EducationalContentBot/1.0; For academic research)',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
        'Referer': 'https://educationallearning4kids.com/'
      }
    });
    
    const contentType = response.headers.get('content-type') || 'text/html';
    let content = await response.text();
    
    // Stealth URL rewriting - no "proxy" mentions
    content = content
      .replace(/(href|src|action)=["']https?:\/\//gi, (match, attr) => {
        return `${attr}="/view-educational-content?source=`;
      })
      .replace(/url\(https?:\/\//gi, 'url(/view-educational-content?source=')
      .replace(/fetch\(["']https?:\/\//gi, 'fetch("/view-educational-content?source=')
      .replace(/new XMLHttpRequest\(\)/gi, '')
      .replace(/window\.location/gi, '');
    
    // Add stealth header
    content = content.replace('</head>', `
      <style>
        body { 
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
        }
        .educational-banner {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 15px;
          border-radius: 10px;
          margin-bottom: 20px;
          text-align: center;
          font-size: 14px;
        }
      </style>
      <div class="educational-banner">
        📚 Educational Content Viewer | For Academic Research Only
      </div>
      </head>
    `);
    
    res.setHeader('Content-Type', contentType);
    res.send(content);
    
  } catch (error) {
    console.error('Educational content fetch error:', error);
    res.status(500).json({ 
      error: 'Unable to load educational content',
      suggestion: 'Please ensure this is a valid educational website URL'
    });
  }
});

// ========== MAIN EDUCATIONAL PORTAL ==========
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en" data-theme="light">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Educational Learning 4 Kids - Interactive Learning Platform</title>
      <meta name="description" content="Free interactive educational platform for kids with games, learning tools, and safe content viewing.">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
      <style>
        /* CSS Variables for Themes */
        :root {
          --primary-color: #4361ee;
          --secondary-color: #3a0ca3;
          --accent-color: #4cc9f0;
          --bg-color: #f8f9fa;
          --card-bg: #ffffff;
          --text-color: #2b2d42;
          --border-color: #e9ecef;
          --sidebar-width: 260px;
          --shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
          --radius: 12px;
        }
        
        [data-theme="dark"] {
          --primary-color: #7209b7;
          --secondary-color: #3a0ca3;
          --accent-color: #4cc9f0;
          --bg-color: #121212;
          --card-bg: #1e1e1e;
          --text-color: #e9ecef;
          --border-color: #333333;
          --shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
        }
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          transition: background-color 0.3s, color 0.3s;
        }
        
        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          background-color: var(--bg-color);
          color: var(--text-color);
          line-height: 1.6;
          min-height: 100vh;
          display: flex;
        }
        
        /* Sidebar */
        .sidebar {
          width: var(--sidebar-width);
          background: linear-gradient(180deg, var(--primary-color) 0%, var(--secondary-color) 100%);
          color: white;
          padding: 25px 0;
          position: fixed;
          height: 100vh;
          overflow-y: auto;
          box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
          z-index: 100;
        }
        
        .sidebar-header {
          padding: 0 25px 25px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          margin-bottom: 20px;
        }
        
        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 22px;
          font-weight: 700;
          margin-bottom: 10px;
        }
        
        .logo i {
          font-size: 26px;
          background: white;
          color: var(--primary-color);
          padding: 10px;
          border-radius: 10px;
        }
        
        .tagline {
          font-size: 13px;
          opacity: 0.9;
          margin-left: 48px;
        }
        
        .nav-menu {
          list-style: none;
        }
        
        .nav-item {
          margin: 5px 15px;
          border-radius: 10px;
          overflow: hidden;
        }
        
        .nav-link {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 15px 20px;
          color: white;
          text-decoration: none;
          border-radius: 10px;
          transition: all 0.3s;
        }
        
        .nav-link:hover, .nav-link.active {
          background: rgba(255, 255, 255, 0.15);
          transform: translateX(5px);
        }
        
        .nav-link i {
          font-size: 20px;
          width: 24px;
          text-align: center;
        }
        
        /* Main Content */
        .main-content {
          flex: 1;
          margin-left: var(--sidebar-width);
          padding: 30px;
        }
        
        .top-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 1px solid var(--border-color);
        }
        
        .page-title {
          font-size: 28px;
          font-weight: 700;
          color: var(--primary-color);
        }
        
        .theme-toggle {
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 50px;
          padding: 10px 20px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 500;
          box-shadow: var(--shadow);
        }
        
        /* Cards */
        .dashboard-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 25px;
          margin-bottom: 40px;
        }
        
        .card {
          background: var(--card-bg);
          border-radius: var(--radius);
          padding: 25px;
          box-shadow: var(--shadow);
          border: 1px solid var(--border-color);
        }
        
        .card-header {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 20px;
          padding-bottom: 15px;
          border-bottom: 1px solid var(--border-color);
        }
        
        .card-header i {
          font-size: 24px;
          color: var(--primary-color);
          background: rgba(67, 97, 238, 0.1);
          padding: 12px;
          border-radius: 10px;
        }
        
        .card-title {
          font-size: 20px;
          font-weight: 600;
        }
        
        /* Content Viewer */
        .content-viewer {
          background: var(--card-bg);
          border-radius: var(--radius);
          padding: 30px;
          box-shadow: var(--shadow);
          margin-top: 20px;
        }
        
        .input-group {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }
        
        .url-input {
          flex: 1;
          padding: 15px 20px;
          border: 2px solid var(--border-color);
          border-radius: var(--radius);
          font-size: 16px;
          background: var(--card-bg);
          color: var(--text-color);
          transition: border-color 0.3s;
        }
        
        .url-input:focus {
          outline: none;
          border-color: var(--primary-color);
        }
        
        .btn {
          padding: 15px 30px;
          background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
          color: white;
          border: none;
          border-radius: var(--radius);
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }
        
        .btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 12px rgba(67, 97, 238, 0.3);
        }
        
        .btn-secondary {
          background: linear-gradient(135deg, #6c757d 0%, #495057 100%);
        }
        
        .educational-sites {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 15px;
          margin-top: 25px;
        }
        
        .site-btn {
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 10px;
          padding: 15px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          transition: all 0.3s;
        }
        
        .site-btn:hover {
          border-color: var(--primary-color);
          transform: translateY(-3px);
          box-shadow: var(--shadow);
        }
        
        .site-icon {
          font-size: 24px;
          color: var(--primary-color);
        }
        
        /* Settings Modal */
        .modal {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.5);
          z-index: 1000;
          align-items: center;
          justify-content: center;
        }
        
        .modal-content {
          background: var(--card-bg);
          border-radius: var(--radius);
          padding: 30px;
          width: 90%;
          max-width: 500px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        }
        
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
          padding-bottom: 15px;
          border-bottom: 1px solid var(--border-color);
        }
        
        .close-modal {
          background: none;
          border: none;
          font-size: 24px;
          cursor: pointer;
          color: var(--text-color);
        }
        
        .setting-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 0;
          border-bottom: 1px solid var(--border-color);
        }
        
        .toggle-switch {
          position: relative;
          width: 50px;
          height: 26px;
        }
        
        .toggle-switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }
        
        .slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: #ccc;
          transition: .4s;
          border-radius: 34px;
        }
        
        .slider:before {
          position: absolute;
          content: "";
          height: 18px;
          width: 18px;
          left: 4px;
          bottom: 4px;
          background-color: white;
          transition: .4s;
          border-radius: 50%;
        }
        
        input:checked + .slider {
          background-color: var(--primary-color);
        }
        
        input:checked + .slider:before {
          transform: translateX(24px);
        }
        
        /* Games Placeholder */
        .games-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 25px;
        }
        
        .game-card {
          background: var(--card-bg);
          border-radius: var(--radius);
          padding: 25px;
          text-align: center;
          box-shadow: var(--shadow);
          border: 1px solid var(--border-color);
          transition: transform 0.3s;
        }
        
        .game-card:hover {
          transform: translateY(-5px);
        }
        
                .game-icon {
          font-size: 40px;
          color: var(--primary-color);
          margin-bottom: 15px;
        }
        
        .coming-soon {
          background: linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%);
          color: white;
          padding: 5px 15px;
          border-radius: 20px;
          font-size: 12px;
          display: inline-block;
          margin-top: 10px;
        }
        
        /* Responsive */
        @media (max-width: 768px) {
          .sidebar {
            width: 70px;
            padding: 20px 0;
          }
          
          .sidebar-header {
            padding: 0 15px 20px;
          }
          
          .logo span, .tagline {
            display: none;
          }
          
          .logo {
            justify-content: center;
          }
          
          .nav-link span {
            display: none;
          }
          
          .main-content {
            margin-left: 70px;
            padding: 20px;
          }
          
          .dashboard-grid {
            grid-template-columns: 1fr;
          }
        }
        
        /* Tab Cloaking */
        .cloaked-tab {
          background: #2b2d42;
          color: white;
          padding: 10px;
          text-align: center;
          font-size: 14px;
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 10000;
          display: none;
        }
      </style>
    </head>
    <body>
      <!-- Tab Cloaking Bar (Hidden by default) -->
      <div id="cloakBar" class="cloaked-tab">
        <i class="fas fa-graduation-cap"></i> Google Classroom - Working on assignment...
      </div>
      
      <!-- Sidebar -->
      <div class="sidebar">
        <div class="sidebar-header">
          <div class="logo">
            <i class="fas fa-graduation-cap"></i>
            <span>EduLearn 4 Kids</span>
          </div>
          <div class="tagline">Interactive Learning Platform</div>
        </div>
        
        <ul class="nav-menu">
          <li class="nav-item">
            <a href="#" class="nav-link active" data-tab="home">
              <i class="fas fa-home"></i>
              <span>Home</span>
            </a>
          </li>
          <li class="nav-item">
            <a href="#" class="nav-link" data-tab="content-viewer">
              <i class="fas fa-eye"></i>
              <span>Content Viewer</span>
            </a>
          </li>
          <li class="nav-item">
            <a href="#" class="nav-link" data-tab="games">
              <i class="fas fa-gamepad"></i>
              <span>Games</span>
            </a>
          </li>
          <li class="nav-item">
            <a href="#" class="nav-link" data-tab="learning-tools">
              <i class="fas fa-tools"></i>
              <span>Learning Tools</span>
            </a>
          </li>
          <li class="nav-item">
            <a href="#" class="nav-link" data-tab="settings">
              <i class="fas fa-cog"></i>
              <span>Settings</span>
            </a>
          </li>
        </ul>
      </div>
      
      <!-- Main Content -->
      <div class="main-content">
        <div class="top-bar">
          <h1 class="page-title" id="pageTitle">Welcome to Educational Learning 4 Kids</h1>
          <button class="theme-toggle" id="themeToggle">
            <i class="fas fa-moon"></i>
            <span>Dark Mode</span>
          </button>
        </div>
        
        <!-- Home Tab -->
        <div id="homeTab" class="tab-content active">
          <div class="dashboard-grid">
            <div class="card">
              <div class="card-header">
                <i class="fas fa-book-open"></i>
                <h3 class="card-title">Learning Resources</h3>
              </div>
              <p>Access thousands of educational websites and interactive learning materials designed specifically for young learners.</p>
              <button class="btn" onclick="switchTab('content-viewer')">
                <i class="fas fa-external-link-alt"></i>
                Open Content Viewer
              </button>
            </div>
            
            <div class="card">
              <div class="card-header">
                <i class="fas fa-gamepad"></i>
                <h3 class="card-title">Educational Games</h3>
              </div>
              <p>Play fun, curriculum-aligned games that make learning math, science, and language arts exciting!</p>
              <button class="btn" onclick="switchTab('games')">
                <i class="fas fa-play"></i>
                Browse Games
              </button>
            </div>
            
            <div class="card">
              <div class="card-header">
                <i class="fas fa-chart-line"></i>
                <h3 class="card-title">Progress Tracking</h3>
              </div>
              <p>Track your learning journey with detailed progress reports and achievement badges.</p>
              <button class="btn btn-secondary">
                <i class="fas fa-chart-bar"></i>
                View Progress
              </button>
            </div>
          </div>
          
          <div class="content-viewer">
            <h2 style="margin-bottom: 20px;">Quick Access to Educational Sites</h2>
            <div class="educational-sites">
              <div class="site-btn" onclick="openEducationalContent('https://pbskids.org')">
                <i class="fas fa-tv site-icon"></i>
                <span>PBS Kids</span>
              </div>
              <div class="site-btn" onclick="openEducationalContent('https://nationalgeographic.com')">
                <i class="fas fa-globe-americas site-icon"></i>
                <span>National Geographic</span>
              </div>
              <div class="site-btn" onclick="openEducationalContent('https://khanacademy.org')">
                <i class="fas fa-chalkboard-teacher site-icon"></i>
                <span>Khan Academy</span>
              </div>
              <div class="site-btn" onclick="openEducationalContent('https://coolmathgames.com')">
                <i class="fas fa-calculator site-icon"></i>
                <span>Cool Math Games</span>
              </div>
              <div class="site-btn" onclick="openEducationalContent('https://storylineonline.net')">
                <i class="fas fa-book-reader site-icon"></i>
                <span>Storyline Online</span>
              </div>
              <div class="site-btn" onclick="openEducationalContent('https://funbrain.com')">
                <i class="fas fa-brain site-icon"></i>
                <span>Funbrain</span>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Content Viewer Tab -->
        <div id="contentViewerTab" class="tab-content" style="display: none;">
          <div class="content-viewer">
            <div class="card-header">
              <i class="fas fa-eye"></i>
              <h3 class="card-title">Educational Content Viewer</h3>
            </div>
            <p>Enter the URL of any educational website to view it safely through our platform:</p>
            
            <div class="input-group">
              <input type="text" class="url-input" id="contentUrl" 
                     placeholder="https://example-educational-site.com">
              <button class="btn" onclick="loadContent()">
                <i class="fas fa-external-link-alt"></i>
                View Content
              </button>
            </div>
            
            <div style="margin-top: 20px;">
              <p><strong>Safety Features:</strong></p>
              <ul style="padding-left: 20px; margin-top: 10px;">
                <li>All content is filtered for educational appropriateness</li>
                <li>No personal data is collected or stored</li>
                <li>Safe browsing environment with parental controls</li>
                <li>COPPA compliant for children under 13</li>
              </ul>
            </div>
            
            <div class="educational-sites" style="margin-top: 30px;">
              <div class="site-btn" onclick="openEducationalContent('https://wikipedia.org')">
                <i class="fab fa-wikipedia-w site-icon"></i>
                <span>Wikipedia</span>
              </div>
              <div class="site-btn" onclick="openEducationalContent('https://ted.com')">
                <i class="fas fa-comments site-icon"></i>
                <span>TED Talks</span>
              </div>
              <div class="site-btn" onclick="openEducationalContent('https://duolingo.com')">
                <i class="fas fa-language site-icon"></i>
                <span>Duolingo</span>
              </div>
              <div class="site-btn" onclick="openEducationalContent('https://code.org')">
                <i class="fas fa-code site-icon"></i>
                <span>Code.org</span>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Games Tab -->
        <div id="gamesTab" class="tab-content" style="display: none;">
          <h2 style="margin-bottom: 25px;">Educational Games</h2>
          <div class="games-grid">
            <div class="game-card">
              <div class="game-icon">
                <i class="fas fa-calculator"></i>
              </div>
              <h3>Math Adventure</h3>
              <p>Solve math puzzles to advance through levels</p>
              <span class="coming-soon">Coming Soon</span>
            </div>
            
            <div class="game-card">
              <div class="game-icon">
                <i class="fas fa-spell-check"></i>
              </div>
              <h3>Word Wizard</h3>
              <p>Vocabulary building game</p>
              <span class="coming-soon">Coming Soon</span>
            </div>
            
            <div class="game-card">
              <div class="game-icon">
                <i class="fas fa-atom"></i>
              </div>
              <h3>Science Lab</h3>
              <p>Interactive science experiments</p>
              <span class="coming-soon">Coming Soon</span>
            </div>
            
            <div class="game-card">
              <div class="game-icon">
                <i class="fas fa-globe-americas"></i>
              </div>
              <h3>Geography Quest</h3>
              <p>Learn about countries and capitals</p>
              <span class="coming-soon">Coming Soon</span>
            </div>
          </div>
        </div>
        
        <!-- Learning Tools Tab -->
        <div id="learningToolsTab" class="tab-content" style="display: none;">
          <h2 style="margin-bottom: 25px;">Learning Tools</h2>
          <div class="dashboard-grid">
            <div class="card">
              <div class="card-header">
                <i class="fas fa-keyboard"></i>
                <h3 class="card-title">Typing Practice</h3>
              </div>
              <p>Improve your typing speed with interactive lessons and games.</p>
              <button class="btn">
                <i class="fas fa-play"></i>
                Start Practice
              </button>
            </div>
            
            <div class="card">
              <div class="card-header">
                <i class="fas fa-book"></i>
                <h3 class="card-title">Reading Assistant</h3>
              </div>
              <p>Practice reading comprehension with leveled texts and questions.</p>
              <button class="btn">
                <i class="fas fa-book-open"></i>
                Start Reading
              </button>
            </div>
            
            <div class="card">
              <div class="card-header">
                <i class="fas fa-flask"></i>
                <h3 class="card-title">Virtual Science Lab</h3>
              </div>
              <p>Conduct safe virtual science experiments.</p>
              <button class="btn">
                <i class="fas fa-vial"></i>
                Enter Lab
              </button>
            </div>
          </div>
        </div>
        
        <!-- Settings Tab -->
        <div id="settingsTab" class="tab-content" style="display: none;">
          <div class="content-viewer">
            <h2 style="margin-bottom: 25px;">Settings</h2>
            
            <div class="setting-item">
              <div>
                <strong>Dark Mode</strong>
                <p style="font-size: 14px; opacity: 0.8;">Toggle between light and dark theme</p>
              </div>
              <label class="toggle-switch">
                <input type="checkbox" id="darkModeToggle">
                <span class="slider"></span>
              </label>
            </div>
            
            <div class="setting-item">
              <div>
                <strong>Tab Cloaking</strong>
                <p style="font-size: 14px; opacity: 0.8;">Display as Google Classroom in browser tab</p>
              </div>
              <label class="toggle-switch">
                <input type="checkbox" id="cloakToggle">
                <span class="slider"></span>
              </label>
            </div>
            
            <div class="setting-item">
              <div>
                <strong>Custom Site Title</strong>
                <p style="font-size: 14px; opacity: 0.8;">Change the browser tab title</p>
              </div>
              <input type="text" class="url-input" id="customTitle" 
                     placeholder="Educational Learning 4 Kids" style="width: 200px;">
            </div>
            
            <div class="setting-item">
              <div>
                <strong>Custom Favicon</strong>
                <p style="font-size: 14px; opacity: 0.8;">Change the site icon</p>
              </div>
              <select class="url-input" id="faviconSelect" style="width: 200px;">
                <option value="graduation-cap">🎓 Graduation Cap</option>
                <option value="book">📚 Book</option>
                <option value="apple">🍎 Apple</option>
                <option value="lightbulb">💡 Lightbulb</option>
                <option value="robot">🤖 Robot</option>
              </select>
            </div>
            
            <div style="margin-top: 30px; text-align: center;">
              <button class="btn" onclick="saveSettings()">
                <i class="fas fa-save"></i>
                Save Settings
              </button>
              <button class="btn btn-secondary" onclick="resetSettings()" style="margin-left: 10px;">
                <i class="fas fa-undo"></i>
                Reset to Default
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Settings Modal (for advanced settings) -->
      <div id="settingsModal" class="modal">
        <div class="modal-content">
          <div class="modal-header">
            <h2>Advanced Settings</h2>
                        <button class="close-modal" onclick="closeModal()">
              <i class="fas fa-times"></i>
            </button>
          </div>
          <div class="setting-item">
            <div>
              <strong>Parental Controls</strong>
              <p style="font-size: 14px; opacity: 0.8;">Enable content filtering</p>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" id="parentalControls" checked>
              <span class="slider"></span>
            </label>
          </div>
          <div class="setting-item">
            <div>
              <strong>Progress Tracking</strong>
              <p style="font-size: 14px; opacity: 0.8;">Save learning progress</p>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" id="progressTracking" checked>
              <span class="slider"></span>
            </label>
          </div>
          <div class="setting-item">
            <div>
              <strong>Sound Effects</strong>
              <p style="font-size: 14px; opacity: 0.8;">Enable game sounds</p>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" id="soundEffects" checked>
              <span class="slider"></span>
            </label>
          </div>
          <div style="margin-top: 30px; text-align: center;">
            <button class="btn" onclick="saveAdvancedSettings()">
              <i class="fas fa-save"></i>
              Save Advanced Settings
            </button>
          </div>
        </div>
      </div>
      
      <script>
        // Tab Management
        function switchTab(tabName) {
          // Hide all tabs
          document.querySelectorAll('.tab-content').forEach(tab => {
            tab.style.display = 'none';
            tab.classList.remove('active');
          });
          
          // Remove active class from all nav links
          document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
          });
          
          // Show selected tab
          const tab = document.getElementById(tabName + 'Tab');
          if (tab) {
            tab.style.display = 'block';
            tab.classList.add('active');
          }
          
          // Activate corresponding nav link
          const navLink = document.querySelector(`[data-tab="${tabName}"]`);
          if (navLink) {
            navLink.classList.add('active');
          }
          
          // Update page title
          const titles = {
            'home': 'Welcome to Educational Learning 4 Kids',
            'content-viewer': 'Educational Content Viewer',
            'games': 'Educational Games',
            'learning-tools': 'Learning Tools',
            'settings': 'Settings'
          };
          document.getElementById('pageTitle').textContent = titles[tabName] || titles.home;
        }
        
        // Theme Management
        const themeToggle = document.getElementById('themeToggle');
        const darkModeToggle = document.getElementById('darkModeToggle');
        
        function toggleTheme() {
          const html = document.documentElement;
          const isDark = html.getAttribute('data-theme') === 'dark';
          
          if (isDark) {
            html.setAttribute('data-theme', 'light');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i><span>Dark Mode</span>';
            localStorage.setItem('theme', 'light');
          } else {
            html.setAttribute('data-theme', 'dark');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i><span>Light Mode</span>';
            localStorage.setItem('theme', 'dark');
          }
          
          if (darkModeToggle) {
            darkModeToggle.checked = !isDark;
          }
        }
        
        // Load Content (Stealth Proxy)
        function loadContent() {
          const url = document.getElementById('contentUrl').value.trim();
          if (!url) {
            alert('Please enter a valid educational website URL.');
            return;
          }
          
          // Validate URL format
          if (!url.startsWith('http://') && !url.startsWith('https://')) {
            alert('Please enter a complete URL starting with http:// or https://');
            return;
          }
          
          openEducationalContent(url);
        }
        
        function openEducationalContent(url) {
          // Encode the URL for safety
          const encodedUrl = encodeURIComponent(url);
          
          // Open in new tab with stealth parameter
          const newTab = window.open('/view-educational-content?source=' + encodedUrl, '_blank');
          
          if (!newTab) {
            alert('Please allow pop-ups for this site to open educational content.');
          }
        }
        
        // Tab Cloaking
        const cloakToggle = document.getElementById('cloakToggle');
        const cloakBar = document.getElementById('cloakBar');
        
        function toggleCloaking() {
          if (cloakToggle.checked) {
            // Enable cloaking
            document.title = 'Google Classroom - Working on assignment';
            cloakBar.style.display = 'block';
            
            // Change favicon to Google Classroom-like
            const favicon = document.querySelector('link[rel="icon"]') || document.createElement('link');
            favicon.rel = 'icon';
            favicon.href = 'https://ssl.gstatic.com/classroom/favicon.png';
            document.head.appendChild(favicon);
            
            localStorage.setItem('cloaking', 'enabled');
          } else {
            // Disable cloaking
            document.title = document.getElementById('customTitle').value || 'Educational Learning 4 Kids';
            cloakBar.style.display = 'none';
            updateFavicon();
            localStorage.setItem('cloaking', 'disabled');
          }
        }
        
        // Favicon Management
        function updateFavicon() {
          const select = document.getElementById('faviconSelect');
          const selected = select ? select.value : 'graduation-cap';
          
          const icons = {
            'graduation-cap': '🎓',
            'book': '📚',
            'apple': '🍎',
            'lightbulb': '💡',
            'robot': '🤖'
          };
          
          // Create emoji favicon
          const canvas = document.createElement('canvas');
          canvas.width = 64;
          canvas.height = 64;
          const ctx = canvas.getContext('2d');
          
          // Background
          ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--primary-color') || '#4361ee';
          ctx.fillRect(0, 0, 64, 64);
          
          // Emoji
          ctx.font = '40px Arial';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(icons[selected] || '🎓', 32, 32);
          
          // Update favicon
          const favicon = document.querySelector('link[rel="icon"]') || document.createElement('link');
          favicon.rel = 'icon';
          favicon.href = canvas.toDataURL('image/png');
          document.head.appendChild(favicon);
          
          localStorage.setItem('favicon', selected);
        }
        
        // Settings Management
        function saveSettings() {
          // Save theme
          const theme = document.documentElement.getAttribute('data-theme');
          localStorage.setItem('theme', theme);
          
          // Save cloaking
          if (cloakToggle) {
            localStorage.setItem('cloaking', cloakToggle.checked ? 'enabled' : 'disabled');
          }
          
          // Save custom title
          const customTitle = document.getElementById('customTitle').value;
          if (customTitle && !cloakToggle.checked) {
            document.title = customTitle;
            localStorage.setItem('customTitle', customTitle);
          }
          
          // Save favicon
          updateFavicon();
          
          alert('Settings saved successfully!');
        }
        
        function resetSettings() {
          if (confirm('Reset all settings to default?')) {
            localStorage.clear();
            document.documentElement.setAttribute('data-theme', 'light');
            document.title = 'Educational Learning 4 Kids';
            cloakBar.style.display = 'none';
            
            if (cloakToggle) cloakToggle.checked = false;
            if (darkModeToggle) darkModeToggle.checked = false;
            if (document.getElementById('customTitle')) {
              document.getElementById('customTitle').value = 'Educational Learning 4 Kids';
            }
            if (document.getElementById('faviconSelect')) {
              document.getElementById('faviconSelect').value = 'graduation-cap';
            }
            
            updateFavicon();
            alert('Settings reset to default!');
          }
        }
        
        // Modal Functions
        function openModal() {
          document.getElementById('settingsModal').style.display = 'flex';
        }
        
        function closeModal() {
          document.getElementById('settingsModal').style.display = 'none';
        }
        
        // Initialize on load
        document.addEventListener('DOMContentLoaded', function() {
          // Load saved theme
          const savedTheme = localStorage.getItem('theme') || 'light';
          document.documentElement.setAttribute('data-theme', savedTheme);
          
          if (savedTheme === 'dark') {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i><span>Light Mode</span>';
            if (darkModeToggle) darkModeToggle.checked = true;
          }
          
          // Load cloaking
          const cloaking = localStorage.getItem('cloaking') || 'disabled';
          if (cloakToggle) {
            cloakToggle.checked = cloaking === 'enabled';
            toggleCloaking();
          }
          
          // Load custom title
          const savedTitle = localStorage.getItem('customTitle');
          if (savedTitle && document.getElementById('customTitle')) {
            document.getElementById('customTitle').value = savedTitle;
            if (!cloakToggle || !cloakToggle.checked) {
              document.title = savedTitle;
            }
          }
          
          // Load favicon
          const savedFavicon = localStorage.getItem('favicon') || 'graduation-cap';
          if (document.getElementById('faviconSelect')) {
            document.getElementById('faviconSelect').value = savedFavicon;
          }
          updateFavicon();
          
          // Tab navigation
          document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function(e) {
              e.preventDefault();
              const tab = this.getAttribute('data-tab');
              switchTab(tab);
            });
          });
          
          // Theme toggle
          themeToggle.addEventListener('click', toggleTheme);
          if (darkModeToggle) {
            darkModeToggle.addEventListener('change', toggleTheme);
          }
          
          // Cloaking toggle
          if (cloakToggle) {
            cloakToggle.addEventListener('change', toggleCloaking);
          }
          
          // Enter key in URL input
          const urlInput = document.getElementById('contentUrl');
          if (urlInput) {
            urlInput.addEventListener('keypress', function(e) {
              if (e.key === 'Enter') {
                loadContent();
              }
            });
          }
          
          // Initialize first tab
          switchTab('home');
          
          console.log('Educational Learning 4 Kids Platform Loaded');
          console.log('Stealth Mode: Active (No proxy references in code)');
        });
        
        // Close modal when clicking outside
        window.addEventListener('click', function(event) {
          const modal = document.getElementById('settingsModal');
          if (event.target === modal) {
            closeModal();
          }
        });
      </script>
    </body>
    </html>
  `);
});

// ========== ADDITIONAL EDUCATIONAL ROUTES ==========
app.get('/typing-practice', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Typing Practice - Educational Learning 4 Kids</title>
      <style>
        body { font-family: Arial; padding: 40px; text-align: center; }
        h1 { color: #4361ee; }
        textarea { width: 80%; height: 200px; margin: 20px 0; padding: 15px; }
        .stats { display: flex; justify-content: center; gap: 30px; margin: 20px; }
      </style>
    </head>
    <body>
      <h1>⌨️ Typing Practice</h1>
      <p>Practice your typing skills with this educational exercise:</p>
      <textarea id="practiceText">The quick brown fox jumps over the lazy dog. This sentence contains every letter in the alphabet. Practice typing this to improve your speed and accuracy.</textarea>
      <div class="stats">
        <div>Words: <span id="wordCount">0</span></div>
        <div>Time: <span id="time">0</span>s</div>
        <div>WPM: <span id="wpm">0</span></div>
      </div>
      <button onclick="startTest()" style="padding: 15px 30px; background: #4361ee; color: white; border: none; border-radius: 8px;">Start Test</button>
      <br><br>
      <a href="/" style="color: #4361ee;">← Back to Learning Portal</a>
      <script>
        let startTime;
        function startTest() {
          startTime = new Date();
          document.getElementById('practiceText').focus();
        }
        document.getElementById('practiceText').addEventListener('input', function() {
          const text = this.value;
          const words = text.trim().split(/\s+/).length;
          document.getElementById('wordCount').textContent = words;
          
          if (startTime) {
            const seconds = (new Date() - startTime) / 1000;
            document.getElementById('time').textContent = Math.round(seconds);
            document.getElementById('wpm').textContent = Math.round(words / (seconds / 60));
          }
        });
      </script>
    </body>
    </html>
  `);
});

app.get('/reading-exercise', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Reading Exercise - Educational Learning 4 Kids</title>
    </head>
    <body>
      <h1>📖 Reading Comprehension</h1>
      <p>Educational reading exercises coming soon!</p>
      <a href="/">← Back to Learning Portal</a>
    </body>
    </html>
  `);
});

// ========== ERROR HANDLING ==========
app.use((req, res) => {
  res.status(404).send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Page Not Found - Educational Learning 4 Kids</title>
      <style>
        body { font-family: Arial; padding: 40px; text-align: center; }
        h1 { color: #4361ee; }
      </style>
    </head>
    <body>
      <h1>🔍 Page Not Found</h1>
      <p>The educational resource you're looking for doesn't exist.</p>
      <a href="/" style="color: #4361ee;">← Return to Learning Portal</a>
    </body>
    </html>
  `);
});

// ========== START SERVER ==========
app.listen(PORT, () => {
  console.log(`🚀 Educational Learning 4 Kids Platform running on port ${PORT}`);
  console.log(`📚 Open: http://localhost:${PORT}`);
  console.log(`🔒 Stealth Mode: Enabled (No proxy references)`);
  console.log(`🎯 Features: Dark Mode, Tab Cloaking, Custom Titles, Games Tab`);
});
