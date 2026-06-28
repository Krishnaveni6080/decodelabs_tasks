const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS and JSON Parsing
app.use(cors());
app.use(express.json());

// In-Memory Message Database
const inMemoryContacts = [];

// API Input Validation Middleware
const validateContactInput = (req, res, next) => {
    const { name, email, subject, message } = req.body;
    const errors = {};

    // Name check
    if (!name || typeof name !== 'string' || name.trim().length < 3) {
        errors.name = 'Name is required and must be at least 3 characters.';
    }

    // Email check (Regex matching)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== 'string' || !emailRegex.test(email.trim())) {
        errors.email = 'A valid email address is required.';
    }

    // Subject check
    const validSubjects = ['responsive', 'javascript', 'seo', 'other'];
    if (!subject || !validSubjects.includes(subject)) {
        errors.subject = 'Subject must be one of: responsive, javascript, seo, or other.';
    }

    // Message check
    if (!message || typeof message !== 'string' || message.trim().length < 15) {
        errors.message = 'Message details must be at least 15 characters long.';
    }

    // If validation errors exist, return HTTP 400 Bad Request
    if (Object.keys(errors).length > 0) {
        return res.status(400).json({
            status: 'error',
            statusCode: 400,
            message: 'Input validation failed.',
            errors
        });
    }

    next();
};

// --- API ROUTES ---

// 1. GET: Fetch all contact submissions
app.get('/api/contacts', (req, res) => {
    res.status(200).json({
        status: 'success',
        statusCode: 200,
        results: inMemoryContacts.length,
        data: inMemoryContacts
    });
});

// 2. POST: Create a new contact submission
app.post('/api/contacts', validateContactInput, (req, res) => {
    const { name, email, subject, message } = req.body;

    const newContact = {
        id: inMemoryContacts.length + 1,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        subject,
        message: message.trim(),
        timestamp: new Date().toISOString()
    };

    inMemoryContacts.push(newContact);

    // Return HTTP 201 Created
    res.status(201).json({
        status: 'success',
        statusCode: 201,
        message: 'Contact message recorded successfully.',
        data: newContact
    });
});

// 3. GET: Interactive API Console & Documentation Dashboard
app.get('/', (req, res) => {
    const docHTML = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>DecodeLabs | Developer API Console</title>
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@600;700;800&family=Fira+Code:wght@400;500&display=swap" rel="stylesheet">
        <style>
            :root {
                --bg-primary: #070612;
                --bg-secondary: #0e0d22;
                --bg-card: #14132e;
                --text-primary: #f1f3f9;
                --text-secondary: #94a3b8;
                --accent-color: #00f2fe;
                --accent-gradient: linear-gradient(135deg, #00f2fe 0%, #4facfe 100%);
                --border-color: rgba(255,255,255,0.06);
                --success: #10b981;
                --error: #ef4444;
            }
            * { box-sizing: border-box; margin: 0; padding: 0; }
            body {
                font-family: 'Inter', sans-serif;
                background-color: var(--bg-primary);
                color: var(--text-primary);
                line-height: 1.6;
                padding: 2rem 1rem;
            }
            .container {
                max-width: 1100px;
                margin: 0 auto;
            }
            header {
                text-align: center;
                margin-bottom: 3rem;
            }
            h1 {
                font-family: 'Outfit', sans-serif;
                font-size: 2.5rem;
                font-weight: 800;
                background: var(--accent-gradient);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                margin-bottom: 0.5rem;
            }
            .subtitle {
                color: var(--text-secondary);
                font-size: 1.1rem;
            }
            .grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 2rem;
            }
            @media (max-width: 768px) {
                .grid { grid-template-columns: 1fr; }
            }
            .card {
                background-color: var(--bg-secondary);
                border: 1px solid var(--border-color);
                border-radius: 12px;
                padding: 2rem;
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            }
            h2 {
                font-family: 'Outfit', sans-serif;
                font-size: 1.5rem;
                margin-bottom: 1.25rem;
                border-bottom: 1px solid var(--border-color);
                padding-bottom: 0.5rem;
                color: var(--accent-color);
            }
            .route-badge {
                display: inline-block;
                padding: 0.25rem 0.6rem;
                font-size: 0.75rem;
                font-weight: 700;
                border-radius: 4px;
                margin-right: 0.5rem;
                text-transform: uppercase;
            }
            .badge-get { background-color: rgba(0, 242, 254, 0.15); color: var(--accent-color); }
            .badge-post { background-color: rgba(16, 185, 129, 0.15); color: var(--success); }
            .endpoint-row {
                background-color: var(--bg-primary);
                padding: 0.75rem;
                border-radius: 6px;
                font-family: 'Fira Code', monospace;
                font-size: 0.9rem;
                border: 1px solid var(--border-color);
                margin-bottom: 1rem;
                display: flex;
                align-items: center;
            }
            .form-group {
                margin-bottom: 1.25rem;
            }
            label {
                display: block;
                font-size: 0.85rem;
                font-weight: 600;
                margin-bottom: 0.4rem;
                color: var(--text-secondary);
            }
            input, select, textarea {
                width: 100%;
                background-color: var(--bg-primary);
                border: 1px solid var(--border-color);
                color: var(--text-primary);
                padding: 0.75rem;
                border-radius: 6px;
                font-size: 0.95rem;
            }
            input:focus, select:focus, textarea:focus {
                outline: none;
                border-color: var(--accent-color);
            }
            textarea { height: 80px; resize: none; }
            button {
                background: var(--accent-gradient);
                color: white;
                border: none;
                padding: 0.75rem 1.5rem;
                border-radius: 6px;
                font-weight: 600;
                cursor: pointer;
                font-size: 0.95rem;
                transition: transform 0.15s ease;
            }
            button:hover { transform: translateY(-1px); }
            .response-box {
                margin-top: 1.5rem;
            }
            .response-header {
                display: flex;
                justify-content: space-between;
                font-size: 0.85rem;
                color: var(--text-secondary);
                margin-bottom: 0.4rem;
            }
            .status-indicator {
                font-weight: 700;
            }
            .status-success { color: var(--success); }
            .status-error { color: var(--error); }
            pre {
                background-color: #080710;
                border: 1px solid var(--border-color);
                border-radius: 6px;
                padding: 1rem;
                font-family: 'Fira Code', monospace;
                font-size: 0.85rem;
                max-height: 250px;
                overflow-y: auto;
                color: #e2e8f0;
            }
            .status-codes-table {
                width: 100%;
                border-collapse: collapse;
                margin-top: 1rem;
                font-size: 0.85rem;
            }
            .status-codes-table th, .status-codes-table td {
                text-align: left;
                padding: 0.6rem;
                border-bottom: 1px solid var(--border-color);
            }
            .status-codes-table th { color: var(--accent-color); }
        </style>
    </head>
    <body>
        <div class="container">
            <header>
                <h1>DecodeLabs API Test Console</h1>
                <p class="subtitle">Interact with the Backend API endpoints for Project 2</p>
            </header>

            <div class="grid">
                <!-- Left Column: POST API client -->
                <div class="card">
                    <h2>Submit Contact Form (POST)</h2>
                    <div class="endpoint-row">
                        <span class="route-badge badge-post">POST</span>
                        <span>/api/contacts</span>
                    </div>
                    <form id="api-post-form">
                        <div class="form-group">
                            <label>Name</label>
                            <input type="text" id="api-name" value="Alice Smith" required>
                        </div>
                        <div class="form-group">
                            <label>Email</label>
                            <input type="email" id="api-email" value="alice@example.com" required>
                        </div>
                        <div class="form-group">
                            <label>Subject</label>
                            <select id="api-subject">
                                <option value="responsive">Responsive Interface Design</option>
                                <option value="javascript">Interactive JS Application</option>
                                <option value="seo">SEO & Accessibility Refactor</option>
                                <option value="other">Other Inquiries</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Message Details</label>
                            <textarea id="api-message" required>We need a premium, responsive interface constructed for our product launch.</textarea>
                        </div>
                        <button type="submit">Submit Request</button>
                    </form>

                    <div class="response-box">
                        <div class="response-header">
                            <span>Response Logs</span>
                            <span class="status-indicator" id="post-status-indicator"></span>
                        </div>
                        <pre id="post-response-output">{ "waiting": "Send a POST request..." }</pre>
                    </div>
                </div>

                <!-- Right Column: GET API client -->
                <div class="card" style="display: flex; flex-direction: column; justify-content: space-between;">
                    <div>
                        <h2>Fetch Recorded Submissions (GET)</h2>
                        <div class="endpoint-row">
                            <span class="route-badge badge-get">GET</span>
                            <span>/api/contacts</span>
                        </div>
                        <button id="api-get-btn">Retrieve Submissions</button>

                        <div class="response-box">
                            <div class="response-header">
                                <span>Response Logs</span>
                                <span class="status-indicator" id="get-status-indicator"></span>
                            </div>
                            <pre id="get-response-output">{ "waiting": "Send a GET request..." }</pre>
                        </div>
                    </div>

                    <!-- Informational Section on HTTP Status Codes -->
                    <div style="margin-top: 2rem; border-top: 1px solid var(--border-color); padding-top: 1.5rem;">
                        <h3 style="font-family: 'Outfit', sans-serif; font-size: 1.1rem; color: var(--accent-color); margin-bottom: 0.5rem;">HTTP Status Code Reference</h3>
                        <table class="status-codes-table">
                            <thead>
                                <tr>
                                    <th>Code</th>
                                    <th>Label</th>
                                    <th>Application Context</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>200 OK</strong></td>
                                    <td>Success</td>
                                    <td>GET requests completed successfully.</td>
                                </tr>
                                <tr>
                                    <td><strong>201 Created</strong></td>
                                    <td>Created</td>
                                    <td>POST records saved successfully.</td>
                                </tr>
                                <tr>
                                    <td><strong>400 Bad Request</strong></td>
                                    <td>Client Error</td>
                                    <td>Submitted request fields failed validation.</td>
                                </tr>
                                <tr>
                                    <td><strong>404 Not Found</strong></td>
                                    <td>Not Found</td>
                                    <td>API endpoint route does not exist.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>

        <script>
            // Handle POST Submission
            const postForm = document.getElementById('api-post-form');
            const postOutput = document.getElementById('post-response-output');
            const postStatus = document.getElementById('post-status-indicator');

            postForm.onSubmit = null;
            postForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                postStatus.textContent = 'Sending...';
                postStatus.className = 'status-indicator';

                const name = document.getElementById('api-name').value;
                const email = document.getElementById('api-email').value;
                const subject = document.getElementById('api-subject').value;
                const message = document.getElementById('api-message').value;

                try {
                    const res = await fetch('/api/contacts', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ name, email, subject, message })
                    });
                    
                    const data = await res.json();
                    
                    postStatus.textContent = \`\${res.status} \${res.statusText}\`;
                    if (res.ok) {
                        postStatus.className = 'status-indicator status-success';
                    } else {
                        postStatus.className = 'status-indicator status-error';
                    }
                    postOutput.textContent = JSON.stringify(data, null, 4);
                } catch (err) {
                    postStatus.textContent = 'Network Error';
                    postStatus.className = 'status-indicator status-error';
                    postOutput.textContent = JSON.stringify({ error: err.message }, null, 4);
                }
            });

            // Handle GET Submission
            const getBtn = document.getElementById('api-get-btn');
            const getOutput = document.getElementById('get-response-output');
            const getStatus = document.getElementById('get-status-indicator');

            getBtn.addEventListener('click', async () => {
                getStatus.textContent = 'Fetching...';
                getStatus.className = 'status-indicator';

                try {
                    const res = await fetch('/api/contacts');
                    const data = await res.json();
                    
                    getStatus.textContent = \`\${res.status} \${res.statusText}\`;
                    if (res.ok) {
                        getStatus.className = 'status-indicator status-success';
                    } else {
                        getStatus.className = 'status-indicator status-error';
                    }
                    getOutput.textContent = JSON.stringify(data, null, 4);
                } catch (err) {
                    getStatus.textContent = 'Network Error';
                    getStatus.className = 'status-indicator status-error';
                    getOutput.textContent = JSON.stringify({ error: err.message }, null, 4);
                }
            });
        </script>
    </body>
    </html>
    `;
    res.send(docHTML);
});

// Start Express Server
app.listen(PORT, () => {
    console.log(`[DecodeLabs Server] listening on http://localhost:${PORT}`);
});
