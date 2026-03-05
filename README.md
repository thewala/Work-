# WorkAuth 🔐
### Labor Rights & Compliance Platform — Vercel Deployment

---

## 🚀 Deploy to Vercel in 5 minutes

### Method A — GitHub (recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial WorkAuth commit"
   gh repo create workauth --public --push
   # or push manually to github.com
   ```

2. **Import on Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Click **"Import Git Repository"**
   - Select your `workauth` repo
   - Framework will be auto-detected as **Vite**
   - Click **Deploy** — first deploy will fail until you add the API key (next step)

3. **Add your API key**
   - Go to your project on Vercel → **Settings → Environment Variables**
   - Add:
     ```
     Name:   ANTHROPIC_API_KEY
     Value:  sk-ant-...your key...
     ```
   - Set it for: ✅ Production  ✅ Preview  ✅ Development
   - Click **Save**

4. **Redeploy**
   - Go to **Deployments** tab → click the three dots on the latest → **Redeploy**
   - Your app is now live at `https://workauth.vercel.app` (or similar)

---

### Method B — Vercel CLI (no GitHub needed)

```bash
# Install Vercel CLI
npm i -g vercel

# Install project dependencies
npm install

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Y
# - Which scope? (your account)
# - Link to existing project? N
# - Project name: workauth
# - In which directory is your code? ./
# - Override settings? N

# Add your API key
vercel env add ANTHROPIC_API_KEY
# Paste your key, select all environments

# Deploy to production
vercel --prod
```

---

## 📁 Project Structure

```
workauth/
├── api/
│   └── analyze-contract.js   ← Vercel Serverless Function (API key lives here)
├── src/
│   ├── main.jsx               ← React entry point
│   └── App.jsx                ← Full application (~2,400 lines)
├── index.html
├── vite.config.js
├── vercel.json                ← Routing config
├── package.json
└── README.md
```

### How the serverless function works

```
Browser  →  POST /api/analyze-contract  →  Vercel Function  →  Anthropic API
                 (no API key)               (ANTHROPIC_API_KEY    (returns JSON)
                                             stored in Vercel)
```

Vercel automatically runs any file in the `/api` folder as a serverless function. Your API key is stored in Vercel's encrypted environment variables — it never reaches the browser.

---

## 🔑 Demo Credentials

### Employee Login
| National ID | Contract Codes |
|-------------|---------------|
| `9-123456789` | `EMP-2024-0192` · `EMP-2023-0088` · `EMP-2021-0031` |

### Company Login
| Company | CRN | Email | Password |
|---------|-----|-------|----------|
| TechCorp Solutions | `CRN-10012` | `admin@techcorp.jo` | any |
| MediCare Clinic Group | `CRN-20044` | `admin@medicare.jo` | any |
| BuildRight Construction | `CRN-30091` | `admin@buildright.jo` | any |

### Ministry Login
Click the subtle **⚖️ Ministry** button at the bottom-right of any page. Any credentials work in demo mode.

---

## 🛠️ Local Development

```bash
npm install

# You need the Vercel CLI for local serverless functions
npm i -g vercel

# Create .env.local
echo "ANTHROPIC_API_KEY=sk-ant-your-key-here" > .env.local

# Run locally (includes serverless functions)
vercel dev

# Or just run the frontend (AI analysis won't work without the function)
npm run dev
```

---

## ✨ Features

| Portal | Key Features |
|--------|-------------|
| 👤 **Employee** | National ID + Contract Code auth · Multi-job dashboard · AI Contract Analyzer · Anonymous reviews |
| 🏢 **Company** | Contract upload with auth code generation · Compliance dashboard · Work environment editor · Vacancy management |
| ⚖️ **Ministry** | Contract upload compliance monitor · Red-flag system · Fine tracker · Notification system |
| 🌐 **Public** | Company directory · National statistics · Job board · Rights guide |

---

## 🔒 Environment Variables

| Variable | Where to set | Description |
|----------|-------------|-------------|
| `ANTHROPIC_API_KEY` | Vercel → Settings → Env Vars | Your Anthropic API key |

Get your key at [console.anthropic.com](https://console.anthropic.com)

---

Built for Jordan · Labour Law No. 8 of 1996 · Social Security Law No. 1 of 2014
