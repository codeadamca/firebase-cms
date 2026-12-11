# Publishing to GitHub Pages - Step-by-Step Guide

This guide walks you through publishing your Board Game CMS to GitHub Pages for free, worldwide hosting.

## What is GitHub Pages?

GitHub Pages is a free hosting service that:
- Hosts static websites (HTML, CSS, JavaScript)
- Works with Firebase (perfect for our CMS!)
- Has a URL like `https://your-username.github.io`
- Automatically builds when you push code
- Integrates seamlessly with git

## Prerequisites

- GitHub account (free at github.com)
- Git installed on your computer
- Your firebase-cms folder ready

## Method 1: Using GitHub Web Interface (Easiest)

### Step 1: Create a GitHub Repository

1. Go to [github.com](https://github.com)
2. Click the **+** icon (top right) → **New repository**
3. Enter repository name: `firebase-cms` (or any name you like)
4. Add description: "Board Game CMS with Firebase"
5. Choose **Public** (required for free GitHub Pages)
6. Check "Add a README file"
7. Click **Create repository**

### Step 2: Upload Your Files

1. Click the **Add file** button
2. Click **Upload files**
3. Drag and drop your firebase-cms folder contents, OR
4. Click "choose your files" and select files:
   - Select all files and folders from your firebase-cms directory
   - Include: `index.html`, `admin.html`, `css/`, `js/`, `views/`, `README.md`, etc.
   - **Exclude**: `.git` folder, `.gitignore` file

5. At the bottom, enter commit message:
   ```
   Initial commit: Add Board Game CMS
   ```

6. Click **Commit changes**

### Step 3: Enable GitHub Pages

1. Go to your repository's **Settings** tab
2. Click **Pages** in the left sidebar
3. Under "Build and deployment":
   - **Source**: Select "Deploy from a branch"
   - **Branch**: Select "main" and "/root" folder
   - Click **Save**
4. GitHub builds your site (takes 1-2 minutes)
5. You'll see: "Your site is live at: `https://your-username.github.io/firebase-cms`"

### Step 4: Access Your Site

1. Visit `https://your-username.github.io/firebase-cms`
2. Your Board Game CMS is live! 🎉

## Method 2: Using Git Command Line (More Control)

This method is better if you want to manage versions and updates.

### Step 1: Install Git

**Windows:**
1. Download from [git-scm.com](https://git-scm.com)
2. Run installer with default settings
3. Restart terminal/command prompt

**Mac:**
```bash
brew install git
```

**Linux:**
```bash
sudo apt-get install git
```

### Step 2: Create GitHub Repository

1. Go to [github.com](https://github.com)
2. Click **+** → **New repository**
3. Name it: `firebase-cms`
4. Set to **Public**
5. Click **Create repository**
6. **Copy the HTTPS URL** (looks like `https://github.com/your-username/firebase-cms.git`)

### Step 3: Initialize Local Repository

Open terminal/command prompt and navigate to your project:

```bash
# Navigate to your project
cd /Users/thomasa/Desktop/Humber/live/firebase-cms

# Initialize git
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Add Board Game CMS"
```

### Step 4: Connect to GitHub

```bash
# Add GitHub as remote (replace with your URL)
git remote add origin https://github.com/YOUR-USERNAME/firebase-cms.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

You'll be prompted to login with:
- **Username**: Your GitHub username
- **Password**: A personal access token (generate at Settings → Developer settings → Personal access tokens)

### Step 5: Enable GitHub Pages

Same as Method 1, Steps 3-4 above.

## Verifying Your Deployment

### Check if Site is Live

1. Visit your GitHub repository
2. Go to **Settings** → **Pages**
3. Look for: "Your site is live at: `https://your-username.github.io/firebase-cms`"
4. Click the link to visit your site

### Test Functionality

1. Open your live site
2. Try logging in (admin.html)
3. Test adding a publisher
4. Test adding a game
5. Verify public site shows games
6. Test responsive design on mobile

### Troubleshooting

**Site shows 404:**
- Wait 2-3 minutes for build to complete
- Check repository is public
- Verify index.html is in root directory

**Site is blank:**
- Check browser console for errors (F12 → Console)
- Verify Firebase configuration in js/firebase.js
- Check database rules are published

**Images not loading:**
- Verify Storage rules are correct
- Check image paths in database
- Verify Storage bucket is accessible

## Making Updates

After deploying, you can easily update your site:

### Using Command Line (Recommended)

```bash
# Make changes to files locally
# Then commit and push:

git add .
git commit -m "Update: Description of changes"
git push
```

GitHub automatically rebuilds your site within seconds!

### Using Web Interface

1. Go to your repository on GitHub
2. Click the file you want to edit
3. Click the pencil icon (Edit)
4. Make changes
5. Scroll down and click **Commit changes**
6. Site updates automatically

## Custom Domain (Optional)

If you have your own domain:

1. Go to your domain registrar (GoDaddy, Namecheap, etc.)
2. Find DNS settings
3. Add these records:
   ```
   Type: A
   Name: @
   Value: 185.199.108.153
   
   Type: A
   Name: @
   Value: 185.199.109.153
   
   Type: A
   Name: @
   Value: 185.199.110.153
   
   Type: A
   Name: @
   Value: 185.199.111.153
   
   Type: CNAME
   Name: www
   Value: your-username.github.io
   ```

4. In your GitHub repository:
   - Settings → Pages → Custom domain
   - Enter your domain name
   - Save
   - Wait for DNS verification (5-30 minutes)

## GitHub Pages Limitations

✅ **What Works:**
- Static HTML, CSS, JavaScript
- Firebase Realtime Database
- Firebase Storage
- Firebase Authentication
- Responsive design
- ES6 modules (import/export)

❌ **What Doesn't Work:**
- Server-side code (Node.js, Python, etc.)
- Databases on the server
- Server-side rendering

Our CMS works perfectly on GitHub Pages because it's all client-side with Firebase!

## Security & Best Practices

### Firebase Configuration

Your `js/firebase.js` file contains your Firebase configuration, which is public when deployed to GitHub Pages. This is normal and secure because:

1. **API Key is restricted**: The key only works with your specific Firebase project
2. **Security Rules protect data**: Only authenticated users and published content are accessible
3. **No sensitive credentials**: Passwords are never in the code (handled by Firebase)

### Keep Safe

Do NOT commit to GitHub:
- Private API keys (not web API keys)
- Database backup files
- Personal information
- Passwords

Do commit safely:
- Web app configuration (it's meant to be public)
- Application code
- Documentation

## Sharing Your Site

Once deployed:

**Share the link:**
```
https://your-username.github.io/firebase-cms
```

**Share the GitHub repository:**
- Let others see your code
- Let students learn from it
- Get feedback and improvements

## Keeping Your Code Safe

1. **GitHub is public by default** - Use private repos for sensitive projects
2. **Regular backups** - Keep local copies
3. **Version control** - Git tracks all changes
4. **Collaborators** - Add team members via GitHub

## Going Further

### Setting Up a Development Workflow

```bash
# Create a development branch
git checkout -b development

# Make changes
# Test locally
# Then merge to main when ready

git checkout main
git merge development
git push
```

### Automated Deployments

GitHub can run tests before deploying:

1. Create `.github/workflows/deploy.yml`
2. Add build/test scripts
3. GitHub automatically tests before publishing

## Support & Resources

- [GitHub Pages Docs](https://docs.github.com/en/pages)
- [Git Documentation](https://git-scm.com/doc)
- [Getting Started with GitHub](https://docs.github.com/en/get-started)

## Checklist Before Publishing

- [ ] All files in correct locations
- [ ] `js/firebase.js` updated with your config
- [ ] Firebase security rules deployed
- [ ] Test locally works perfectly
- [ ] GitHub account created
- [ ] Repository created and set to Public
- [ ] All files pushed to main branch
- [ ] GitHub Pages enabled in Settings
- [ ] Site is live and accessible
- [ ] Can login and test admin functions
- [ ] Public site displays games correctly

## You're Done! 🚀

Your Board Game CMS is now:
- ✅ Deployed to GitHub Pages
- ✅ Accessible worldwide
- ✅ Fully functional with Firebase
- ✅ Easy to update and maintain
- ✅ Free to host

Congratulations! You have a live production CMS! 🎉
