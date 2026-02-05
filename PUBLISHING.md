# Publishing to GitHub

This guide will help you publish your `trial-welcome` project to GitHub.

## Prerequisites

1. **Install Git** (if not already installed)
   - Download from: https://git-scm.com/download/win
   - Or use Windows Package Manager: `winget install Git.Git`

2. **Create a GitHub Account** (if you don't have one)
   - Go to: https://github.com/signup
   - Verify your email

## Steps to Publish

### 1. Create a New Repository on GitHub

- Go to https://github.com/new
- Repository name: `trial-welcome`
- Description: "A simple welcome program that prints time-based greetings with optional personalization"
- Choose visibility: **Public**
- Click "Create repository"

### 2. Copy Your Repository URL

After creating the repo, you'll see a URL like:
```
https://github.com/YOUR_USERNAME/trial-welcome.git
```

### 3. Update package.json

Replace `YOUR_USERNAME` with your actual GitHub username in these fields:

```json
"repository": {
  "type": "git",
  "url": "https://github.com/YOUR_USERNAME/trial-welcome.git"
},
"homepage": "https://github.com/YOUR_USERNAME/trial-welcome#readme",
"bugs": {
  "url": "https://github.com/YOUR_USERNAME/trial-welcome/issues"
},
"author": "Your Name <your.email@example.com>"
```

### 4. Push Code to GitHub

After installing Git, run these commands in PowerShell:

```powershell
cd "c:\Users\smitha.rd\Desktop\typescript\DAY1\trial"

# Configure Git (one-time setup)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Initialize repo and push
git init
git add .
git commit -m "Initial commit: Add welcome greeting program with Playwright tests"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/trial-welcome.git
git push -u origin main
```

**Note:** You may be prompted to authenticate. Use your GitHub credentials or a Personal Access Token.

### 5. Verify on GitHub

- Go to `https://github.com/YOUR_USERNAME/trial-welcome`
- Confirm all files are visible
- Your project is now public!

## Optional: Add to GitHub Readme Badge

Add this to your `README.md` to show the project status:

```markdown
[![GitHub License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-14+-green.svg)](https://nodejs.org/)
[![Playwright Tests](https://img.shields.io/badge/tests-passing-brightgreen.svg)](tests/)
```

## Next Steps

After publishing:
- Share the GitHub link with others
- (Optional) Publish to npm: `npm publish` (requires npm account)
- Add badges, CI/CD workflows, or more documentation as needed

