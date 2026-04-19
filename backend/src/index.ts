/**
 * Nexus AI Backend
 * Problem: Inefficient workflow between AI automation and human intervention
 * Solution: Hybrid AI + Human request handling system
 */
import { gcloudConfig } from './config/gcloud';

console.log(gcloudConfig);

import express from 'express';
import cors from 'cors';
import { validateRequest } from './middlewares/validate';

const app = express();
const PORT = process.env.PORT || 8080;

console.log("Running on Google Cloud Run");

app.use(cors({
  origin: '*'
}));

app.use(express.json());

// ✅ Apply middleware safely (global usage)
app.use(validateRequest);

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Nexus AI</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <style>
          body {
            margin: 0;
            font-family: 'Segoe UI', sans-serif;
            background: radial-gradient(circle at top, #1e1b4b, #020617);
            color: #e2e8f0;
            display: flex;
            align-items: center;
            justify-content: center;
            height: 100vh;
          }

          .container {
            background: rgba(255, 255, 255, 0.05);
            backdrop-filter: blur(10px);
            padding: 40px;
            border-radius: 16px;
            text-align: center;
            max-width: 500px;
            box-shadow: 0 0 40px rgba(139, 92, 246, 0.3);
          }

          h1 {
            color: #8b5cf6;
            margin-bottom: 10px;
          }

          p {
            opacity: 0.8;
          }

          ul {
            list-style: none;
            padding: 0;
            margin: 20px 0;
          }

          li {
            margin: 10px 0;
          }

          .badge {
            display: inline-block;
            margin-top: 10px;
            padding: 6px 12px;
            background: #22c55e;
            color: black;
            border-radius: 20px;
            font-size: 12px;
          }

          a {
            display: inline-block;
            margin-top: 20px;
            padding: 10px 20px;
            background: linear-gradient(90deg, #7c3aed, #4f46e5);
            color: white;
            text-decoration: none;
            border-radius: 8px;
            font-weight: bold;
          }

          a:hover {
            opacity: 0.9;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>🚀 Nexus AI</h1>
          <p>AI + Human Agent Workflow System</p>

          <div class="badge">Backend Live on Cloud Run</div>

          <ul>
            <li>🔐 Authentication System</li>
            <li>📊 Role-based Dashboards</li>
            <li>🤖 AI + Human Collaboration</li>
            <li>⚡ Real-time Request Handling</li>
          </ul>

          <button aria-label="Check API Status" onclick="window.location.href='/api/health'">
            Check API Status
          </button>
        </div>
      </body>
    </html>
  `);
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Nexus AI MVP Server Running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
// Google Cloud Run environment detection
if (process.env.K_SERVICE) {
  console.log("Running on Google Cloud Run");
}