# 🌐 VERCEL DEPLOYMENT GUIDE

## 📝 DOMAIN SETUP INSTRUCTIONS

Since you're deploying to Vercel, your URLs will change once deployed. Follow these steps:

---

## 🚀 STEP 1: DEPLOY TO VERCEL

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit with SEO optimization"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to https://vercel.com
   - Click "Add New Project"
   - Import your GitHub repository
   - Click "Deploy"
   - Wait for build to complete (~2-3 minutes)

3. **Get Your Vercel URL:**
   - After deployment, you'll get a URL like:
     - `https://your-project-name.vercel.app`
   - This is your domain for now!

---

## 🔧 STEP 2: UPDATE DOMAIN REFERENCES

After deployment, you need to update domain in these files:

### **Files to Update with YOUR Vercel URL:**

#### **1. `index.html`**
Find and replace these lines:

```html
<!-- BEFORE (current placeholder) -->
<link rel="canonical" href="https://lyricvideomakers.com/" />
<meta property="og:url" content="https://lyricvideomakers.com/" />
<meta property="og:image" content="https://lyricvideomakers.com/og-image.jpg" />

<!-- AFTER (use your Vercel URL) -->
<link rel="canonical" href="https://YOUR-PROJECT.vercel.app/" />
<meta property="og:url" content="https://YOUR-PROJECT.vercel.app/" />
<meta property="og:image" content="https://YOUR-PROJECT.vercel.app/og-image.jpg" />
```

#### **2. `src/components/SEO.tsx`**
Update line 66:
```typescript
// BEFORE
canonical.setAttribute('href', `https://lyricvideomakers.com${location.pathname}`);

// AFTER
canonical.setAttribute('href', `https://YOUR-PROJECT.vercel.app${location.pathname}`);
```

Update structured data URLs (lines 82-83, and others):
```typescript
// BEFORE
"url": "https://lyricvideomakers.com"

// AFTER
"url": "https://YOUR-PROJECT.vercel.app"
```

#### **3. `public/sitemap.xml`**
Replace all domain references:
```xml
<!-- BEFORE -->
<loc>https://lyricvideomakers.com/</loc>

<!-- AFTER -->
<loc>https://YOUR-PROJECT.vercel.app/</loc>
```

#### **4. `public/robots.txt`**
Update sitemap location:
```
# BEFORE
Sitemap: https://lyricvideomakers.com/sitemap.xml

# AFTER
Sitemap: https://YOUR-PROJECT.vercel.app/sitemap.xml
```

---

## ⚡ QUICK UPDATE METHOD

**Option 1: VS Code Find & Replace** (RECOMMENDED)
1. Open VS Code
2. Press `Ctrl+Shift+F` (Windows) or `Cmd+Shift+F` (Mac)
3. In "Search" field: `lyricvideomakers.com`
4. In "Replace" field: `YOUR-PROJECT.vercel.app`
5. Click "Replace All"
6. Review changes
7. Save all files
8. Commit and push to GitHub
9. Vercel will auto-deploy!

**Option 2: Use Environment Variables** (ADVANCED)
Create `.env` file:
```bash
VITE_SITE_URL=https://YOUR-PROJECT.vercel.app
```

Then use in code:
```typescript
const siteUrl = import.meta.env.VITE_SITE_URL || 'https://lyricvideomakers.com';
```

---

## 🌐 STEP 3: ADD CUSTOM DOMAIN (OPTIONAL)

If you buy a custom domain later:

1. **In Vercel Dashboard:**
   - Go to your project
   - Click "Settings" → "Domains"
   - Click "Add Domain"
   - Enter your domain (e.g., `lyricvideomakers.com`)
   - Follow Vercel's DNS setup instructions

2. **Update Your Site Again:**
   - Use find & replace to change Vercel URL to custom domain
   - Same process as Step 2, but replace with custom domain

---

## ✅ VERIFICATION CHECKLIST

After deploying and updating URLs:

- [ ] Visit your Vercel URL in browser
- [ ] Check if site loads correctly
- [ ] Share URL on Facebook - does OG image show?
- [ ] Share URL on Twitter - does card preview show?
- [ ] Check `/sitemap.xml` - accessible?
- [ ] Check `/robots.txt` - accessible?
- [ ] Submit sitemap to Google Search Console
- [ ] Test structured data with Rich Results Test

---

## 🔍 GOOGLE SEARCH CONSOLE SETUP

1. **Wait 24 hours after deployment** (let Vercel propagate)

2. **Add Property:**
   - Go to: https://search.google.com/search-console
   - Add property: `https://YOUR-PROJECT.vercel.app`
   
3. **Verify Ownership:**
   - Method 1: HTML file upload to `/public`
   - Method 2: Meta tag in `index.html`
   - Vercel makes this automatic for custom domains!

4. **Submit Sitemap:**
   - In Search Console, click "Sitemaps"
   - Add: `https://YOUR-PROJECT.vercel.app/sitemap.xml`
   - Click "Submit"

---

## 📊 TESTING YOUR OG IMAGES

**Before going live:**

1. **Facebook Debugger:**
   - https://developers.facebook.com/tools/debug/
   - Enter your Vercel URL
   - Click "Scrape Again" if it doesn't show immediately
   - Verify OG image appears correctly

2. **Twitter Card Validator:**
   - https://cards-dev.twitter.com/validator
   - Enter your URL
   - Check if preview looks good

3. **LinkedIn Inspector:**
   - https://www.linkedin.com/post-inspector/
   - Enter URL to see LinkedIn preview

---

## 🚨 COMMON ISSUES

### Issue: OG images not showing when shared
**Solution:**
- Clear Facebook cache: Use Facebook Debug tool
- Wait 24 hours for Vercel CDN to propagate
- Verify image URLs are accessible directly in browser
- Check image file sizes (should be < 5MB)

### Issue: Vercel URL changes each deployment
**Solution:**
- Use production URL from Vercel dashboard (doesn't change)
- Or connect custom domain for stable URL

### Issue: Sitemap 404 error
**Solution:**
- Verify file is in `/public` folder
- Check Vercel build logs
- Ensure file is committed to git

---

## 📝 EXAMPLE TIMELINE

**Today:**
- ✅ OG images created
- ✅ Deploy to Vercel
- ✅ Get Vercel URL

**Tomorrow:**
- Update all domain references
- Push changes to GitHub
- Vercel auto-deploys
- Test OG images with Facebook Debugger

**Day 3:**
- Submit to Google Search Console
- Submit sitemap
- Monitor indexing

**Week 1:**
- Check Google Analytics for traffic
- Monitor Search Console for errors
- Share on social media to test OG images

---

## 💡 PRO TIPS

1. **Use Vercel Analytics** (Free)
   - Enable in Vercel dashboard
   - Get insights on traffic and performance

2. **Enable HTTPS** (Automatic on Vercel)
   - Already enabled by default
   - Required for modern SEO

3. **Performance Monitoring**
   - Vercel automatically optimizes images
   - Use Vercel's built-in speed insights

4. **Branch Deployments**
   - Every git branch gets its own preview URL
   - Test SEO changes before pushing to production

---

## 📞 NEXT STEPS

1. **Deploy to Vercel NOW:**
   ```bash
   # If not using git yet:
   git init
   git add .
   git commit -m "SEO optimized website"
   
   # Push to GitHub
   # Then deploy via Vercel dashboard
   ```

2. **Once deployed, come back here and:**
   - Copy your Vercel URL
   - Do find & replace
   - Push update
   - Test OG images

3. **Within 24 hours:**
   - Submit to Google Search Console
   - Set up Google Analytics
   - Start monitoring traffic

---

**Questions?** Check the other SEO docs or ping me back!

**Your OG images are ready!** They're saved in `/public` folder as:
- ✅ `og-image.jpg` (for Facebook/OpenGraph)
- ✅ `twitter-image.jpg` (for Twitter)

Just deploy and update URLs! 🚀
