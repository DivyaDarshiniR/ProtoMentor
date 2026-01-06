# 📦 Git Setup Guide for ProtoMentor

## Step-by-Step Instructions

### Step 1: Initialize Git Repository

```bash
cd "C:\Users\divya\OneDrive\Desktop\gdg cit"
git init
```

### Step 2: Add All Files

```bash
git add .
```

### Step 3: Create Initial Commit

```bash
git commit -m "Initial commit: ProtoMentor - AI-powered engineering mentor platform"
```

### Step 4: Create GitHub Repository

1. Go to: https://github.com/new
2. Repository name: `protomentor` (or any name you like)
3. Description: "AI-powered platform for engineering students to co-design and build physical mini-projects"
4. Choose: Public or Private
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click **"Create repository"**

### Step 5: Connect to GitHub

After creating the repo, GitHub will show you commands. Use these:

```bash
git remote add origin https://github.com/YOUR_USERNAME/protomentor.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

---

## Quick Commands (Copy-Paste Ready)

```bash
# Navigate to project
cd "C:\Users\divya\OneDrive\Desktop\gdg cit"

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: ProtoMentor - AI-powered engineering mentor platform"

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/protomentor.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## ⚠️ Important Notes

1. **`.env` files are ignored** - Your API keys won't be pushed (good!)
2. **`node_modules/` is ignored** - Dependencies won't be pushed
3. **Make sure you have a GitHub account** - Sign up at github.com if needed

---

## 🔐 Authentication

If you get authentication errors when pushing:

**Option 1: Use GitHub CLI**
```bash
gh auth login
```

**Option 2: Use Personal Access Token**
1. Go to: https://github.com/settings/tokens
2. Generate new token (classic)
3. Use token as password when pushing

---

## ✅ Verify Upload

After pushing, check your GitHub repository - you should see all your files!




