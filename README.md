# 🏛️ GovtAssist AI Lite

A modern, fully responsive **static website** that helps citizens search government schemes, check basic eligibility, and get quick answers from a simple AI-style chatbot — built with **only HTML, CSS, and JavaScript** (no frameworks, no backend, no database).

> ⚠️ **Disclaimer:** This is a demo/portfolio project. It is **not** an official government website, and scheme data included is sample data for demonstration purposes only.

---

## ✨ Features

- Modern, professional, responsive UI (mobile + desktop)
- Sticky navigation bar with mobile hamburger menu
- Hero section with animated floating cards
- Government Scheme Search with keyword search + category filters
- Eligibility Checker (simple rule-based logic, fully client-side)
- AI-style chatbot with predefined keyword-based responses
- Dark / Light mode toggle (saved via `localStorage`)
- Smooth scrolling navigation
- Scroll-reveal animations on cards
- About page and Contact page (contact form is front-end only)
- Footer with social links
- No external dependencies besides Google Fonts (optional)

---

## 📁 Project Structure

```
govtassist-ai-lite/
├── index.html          # Homepage: hero, scheme search, eligibility checker, chatbot
├── about.html           # About page
├── contact.html          # Contact page
├── style.css            # All styling, theming, responsiveness, animations
├── script.js            # All interactivity (search, eligibility, chatbot, theme, forms)
├── README.md            # This file
└── assets/
    └── images/           # Place logo, icons, or screenshots here
```

---

## 🚀 How to Run Locally

1. Download or clone this project folder.
2. Open `index.html` directly in your browser — that's it! No build tools, no server, and no installation required.

(Optional) To avoid any browser quirks with local file paths, you can also serve it with a simple local server, for example:

```bash
# Using Python 3
python3 -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

---

## 🌐 How to Deploy on GitHub Pages

Follow these steps to publish your site for free using **GitHub Pages**:

### Step 1: Create a GitHub Repository
1. Go to [https://github.com](https://github.com) and log in (or create an account).
2. Click the **"+"** icon in the top-right corner → **New repository**.
3. Name it something like `govtassist-ai-lite`.
4. Choose **Public**, then click **Create repository**.

### Step 2: Upload Your Project Files
**Option A — Using the GitHub website (no Git required):**
1. Open your new repository page.
2. Click **"Add file" → "Upload files"**.
3. Drag and drop all project files and folders (`index.html`, `style.css`, `script.js`, `about.html`, `contact.html`, `README.md`, and the `assets` folder).
4. Scroll down and click **"Commit changes"**.

**Option B — Using Git from your computer:**
```bash
# Navigate into your project folder
cd govtassist-ai-lite

# Initialize git and make your first commit
git init
git add .
git commit -m "Initial commit: GovtAssist AI Lite"

# Connect to your GitHub repository (replace with your actual repo URL)
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/govtassist-ai-lite.git
git push -u origin main
```

### Step 3: Enable GitHub Pages
1. In your repository, go to **Settings** (top menu).
2. In the left sidebar, click **Pages**.
3. Under **"Build and deployment" → "Source"**, select **"Deploy from a branch"**.
4. Under **"Branch"**, choose **`main`** and folder **`/ (root)`**, then click **Save**.
5. Wait about 1–2 minutes. GitHub will show a link like:
   ```
   https://YOUR-USERNAME.github.io/govtassist-ai-lite/
   ```
6. Visit that link — your site is now live! 🎉

### Step 4: Updating the Site Later
Any time you push new changes to the `main` branch (via upload or `git push`), GitHub Pages will automatically redeploy the updated site within a minute or two.

---

## 🛠️ Customization Tips

- **Add real scheme data:** Edit the `schemes` array near the top of `script.js`.
- **Change colors/branding:** Edit the CSS variables at the top of `style.css` under `:root`.
- **Add images/logo:** Drop files into `assets/images/` and reference them like `assets/images/logo.png`.
- **Extend the chatbot:** Add more entries to the `botResponses` array in `script.js` with new `keywords` and `response` pairs.

---

## 📄 License

This project is free to use and modify for learning, portfolio, or demonstration purposes.
