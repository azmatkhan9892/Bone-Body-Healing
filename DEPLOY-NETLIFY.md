# Deploy Saint Beauty Clinic: GitHub → Netlify

## Step 1: Push your project to GitHub

### 1.1 Create a new repo on GitHub

1. Go to **[github.com](https://github.com)** and sign in.
2. Click the **+** (top right) → **New repository**.
3. **Repository name:** e.g. `saint-beauty-clinic` (no spaces).
4. Choose **Public**.
5. **Do not** tick "Add a README" (you already have files).
6. Click **Create repository**.

### 1.2 Upload your project from your computer

In a terminal (PowerShell or Command Prompt), run:

```bash
cd "c:\Users\hp\Desktop\angular proj\damo proj"

# Initialize git (if not already)
git init

# Add all files (node_modules etc. are ignored via .gitignore)
git add .

# First commit
git commit -m "Initial commit - Saint Beauty Clinic"

# Add your GitHub repo as remote (replace YOUR_USERNAME and REPO_NAME with yours)
git remote add origin https://github.com/YOUR_USERNAME/saint-beauty-clinic.git

# Push to GitHub (main branch)
git branch -M main
git push -u origin main
```

When it asks for login, use your GitHub username and a **Personal Access Token** (not your password).  
To create a token: GitHub → **Settings** → **Developer settings** → **Personal access tokens** → **Generate new token**.

---

## Step 2: Connect the repo to Netlify

1. Go to **[app.netlify.com](https://app.netlify.com)** and sign in (or sign up with GitHub).
2. Click **Add new site** → **Import an existing project**.
3. Choose **GitHub** and authorize Netlify if asked.
4. Select your repo (e.g. **saint-beauty-clinic**).
5. Netlify will detect **Next.js** and fill in:
   - **Build command:** `npm run build` (or `next build`)
   - **Publish directory:** (leave as Netlify’s default for Next.js)
   - **Base directory:** (leave empty)
6. Click **Deploy site**.

---

## Step 3: Your live link

When the build finishes (a few minutes), Netlify will show a URL like:

- **https://random-name-12345.netlify.app**

You can change it under **Site settings** → **Domain management** → **Edit site name** (e.g. `saint-beauty-clinic` → **https://saint-beauty-clinic.netlify.app**).

---

## After the first deploy

- Every **git push** to `main` will trigger a new deploy.
- You can add a **custom domain** in Netlify (e.g. your own domain) later.
