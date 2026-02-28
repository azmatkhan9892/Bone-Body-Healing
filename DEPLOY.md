# Deploy Advanced Therapies (Next.js) – Free Cloud

## Option 1: Vercel (recommended, free)

Vercel is made by the Next.js team. Free tier includes HTTPS, custom domain option, and automatic builds.

### Deploy from your computer (no GitHub needed)

1. **Sign up** at [vercel.com](https://vercel.com) (free, use Google/GitHub/email).

2. **Install Vercel CLI** (one time):
   ```bash
   npm i -g vercel
   ```
   Or run without installing:
   ```bash
   npx vercel
   ```

3. **Deploy** from your project folder:
   ```bash
   cd "c:\Users\hp\Desktop\angular proj\damo proj"
   npx vercel
   ```

4. **Follow the prompts:**
   - Log in when the browser opens (or use the login link from the terminal).
   - **Set up and deploy?** Yes.
   - **Which scope?** Your account.
   - **Link to existing project?** No.
   - **Project name?** Press Enter (or type one, e.g. `advanced-therapies`).
   - **In which directory is your code?** Press Enter (current directory).

5. When it finishes, you’ll get a URL like:
   `https://advanced-therapies-xxxx.vercel.app`

6. **Production deploy** (optional, for a production URL):
   ```bash
   npx vercel --prod
   ```

---

### Deploy from GitHub (optional)

1. Push this project to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new).
3. **Import** the repo (e.g. “Import Git Repository”).
4. Leave framework preset as **Next.js** and click **Deploy**.
5. Every push to the main branch will auto-deploy.

---

## Option 2: Netlify (free)

1. Sign up at [netlify.com](https://www.netlify.com).
2. **Build command:** `npm run build`  
   **Publish directory:** `.next` (for Next.js runtime) – or use “Deploy with Netlify” and connect the repo; Netlify can detect Next.js.
3. For a **standalone deploy** (drag & drop), you’d need a static export. For a full Next.js app, connect your Git repo so Netlify runs `npm run build` and uses the Next.js runtime.

---

## Option 3: Cloudflare Pages (free)

1. Sign up at [pages.cloudflare.com](https://pages.cloudflare.com).
2. Connect your GitHub repo or use **Direct Upload** (for static export).
3. For **Next.js** with server features, use **@cloudflare/next-on-pages** or the “Framework preset: Next.js” and follow their Next.js guide.

---

## After deployment

- Your site will be at a URL like `https://your-project.vercel.app`.
- In the Vercel dashboard you can add a **custom domain** (e.g. your own domain) for free.
- To redeploy: run `npx vercel --prod` again, or push to GitHub if you connected a repo.
