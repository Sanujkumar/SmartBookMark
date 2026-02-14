# Deployment Guide

This guide covers deploying your Smart Bookmark App to production on Vercel.

## Prerequisites

- [ ] Application working locally
- [ ] GitHub account
- [ ] Vercel account (sign up with GitHub)
- [ ] All environment variables documented

## Option 1: Deploy with Vercel CLI (Recommended)

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

Follow the prompts to authenticate.

### Step 3: Deploy

```bash
# From the project root
vercel

# Follow the prompts:
# ? Set up and deploy "~/smart-bookmark-app"? [Y/n] y
# ? Which scope do you want to deploy to? [Your Account]
# ? Link to existing project? [y/N] n
# ? What's your project's name? smart-bookmark-app
# ? In which directory is your code located? ./
```

### Step 4: Add Environment Variables

```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL
# Paste your Supabase URL when prompted

vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
# Paste your Supabase anon key when prompted
```

### Step 5: Deploy to Production

```bash
vercel --prod
```

Your app is now live! Note the production URL.

## Option 2: Deploy via Vercel Dashboard

### Step 1: Push to GitHub

```bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Ready for deployment"

# Create repo on GitHub and push
git remote add origin https://github.com/YOUR_USERNAME/smart-bookmark-app.git
git branch -M main
git push -u origin main
```

### Step 2: Import to Vercel

1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Select your `smart-bookmark-app` repository
4. Click "Import"

### Step 3: Configure Build Settings

Vercel auto-detects Next.js. Verify:

- **Framework Preset**: Next.js
- **Root Directory**: `./`
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`

### Step 4: Add Environment Variables

Click "Environment Variables" section:

1. Add `NEXT_PUBLIC_SUPABASE_URL`
   - Value: Your Supabase project URL
   - Environments: Production, Preview, Development

2. Add `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Value: Your Supabase anon key
   - Environments: Production, Preview, Development

### Step 5: Deploy

Click "Deploy" button and wait for build to complete (~2-3 minutes).

## Post-Deployment Configuration

### Update Google OAuth Settings

1. **Go to Google Cloud Console**
   - https://console.cloud.google.com
   - Select your project
   - APIs & Services → Credentials

2. **Edit OAuth 2.0 Client ID**
   - Click on your client ID
   - Under "Authorized JavaScript origins":
     - Add: `https://your-app.vercel.app`
   - Under "Authorized redirect URIs":
     - Add: `https://your-app.vercel.app/auth/callback`
     - Keep the Supabase callback URL
   - Click "Save"

### Test Production Deployment

1. Visit your Vercel URL
2. Test Google login
3. Test adding bookmarks
4. Test deleting bookmarks
5. Test real-time updates (open in two tabs)

## Custom Domain (Optional)

### Step 1: Add Domain in Vercel

1. Go to your project in Vercel
2. Settings → Domains
3. Add your domain (e.g., `mybookmarks.com`)
4. Follow DNS configuration instructions

### Step 2: Update OAuth Settings

Add your custom domain to Google OAuth:
- Authorized JavaScript origins: `https://mybookmarks.com`
- Authorized redirect URIs: `https://mybookmarks.com/auth/callback`

## Continuous Deployment

### Automatic Deployments

Vercel automatically deploys when you push to GitHub:

```bash
# Make changes to your code
git add .
git commit -m "Update feature"
git push origin main

# Vercel automatically builds and deploys!
```

### Preview Deployments

Every pull request gets its own preview URL:

1. Create a new branch
2. Make changes
3. Push to GitHub
4. Create pull request
5. Vercel comments with preview URL

## Environment Management

### Different Environments

Vercel supports three environments:

1. **Production**: Main branch deployments
2. **Preview**: Pull request deployments
3. **Development**: Local development

Set environment variables for each:

```bash
# Production only
vercel env add NEXT_PUBLIC_SUPABASE_URL production

# All environments
vercel env add NEXT_PUBLIC_SUPABASE_URL production preview development
```

## Monitoring & Logs

### View Deployment Logs

1. Vercel Dashboard → Your Project
2. Click on latest deployment
3. View build logs and runtime logs

### View Analytics

1. Project Settings → Analytics
2. Enable Web Analytics (free)
3. Track page views, performance, etc.

### Error Monitoring

Consider integrating:
- Sentry (error tracking)
- LogRocket (session replay)
- Vercel Analytics (built-in)

## Performance Optimization

### Enable Caching

Already configured with Next.js:
- Static assets cached by CDN
- Server-side rendering optimized
- Automatic code splitting

### Image Optimization

For bookmark favicons (future feature):

```typescript
import Image from 'next/image'

<Image 
  src="/favicon.png" 
  width={16} 
  height={16} 
  alt="Bookmark favicon"
/>
```

## Rollback Deployment

If something goes wrong:

1. Go to Vercel Dashboard → Deployments
2. Find previous working deployment
3. Click "..." → "Promote to Production"
4. Confirm

## Troubleshooting

### Build Failures

**Check Build Logs**:
1. Vercel Dashboard → Deployment → Build Logs
2. Look for error messages

**Common Issues**:
- Missing dependencies: `npm install --save [package]`
- TypeScript errors: Fix types before deploying
- Environment variables: Verify they're set in Vercel

### Runtime Errors

**Check Function Logs**:
1. Vercel Dashboard → Deployment → Functions
2. View runtime logs

**Common Issues**:
- Supabase connection: Verify env vars
- OAuth redirect: Check callback URLs
- CORS errors: Verify domain configuration

### OAuth Not Working in Production

**Checklist**:
- [ ] Production URL added to Google Console
- [ ] Callback URL includes production domain
- [ ] No trailing slashes in URLs
- [ ] HTTPS is enabled (automatic with Vercel)

## Security Checklist

Before going live:

- [ ] Environment variables stored securely in Vercel
- [ ] No secrets in git repository
- [ ] RLS policies enabled in Supabase
- [ ] HTTPS enforced (automatic)
- [ ] OAuth redirect URIs limited to your domains
- [ ] Supabase anon key is public (safe by design)

## Cost Optimization

### Vercel Free Tier Limits

- 100GB bandwidth/month
- Unlimited deployments
- Unlimited team members (hobby plan)

### Supabase Free Tier Limits

- 500MB database
- 1GB file storage
- 2GB bandwidth
- 50,000 monthly active users

### Scaling Considerations

Monitor usage and upgrade when needed:
- Vercel Pro: $20/month
- Supabase Pro: $25/month

## Backup Strategy

### Database Backups

Supabase provides:
- Daily automatic backups (Pro plan)
- Point-in-time recovery (Pro plan)

For Free tier:
1. Manual SQL exports
2. Store in git repository (for schema)

```sql
-- In Supabase SQL Editor
SELECT * FROM bookmarks;
-- Export as CSV
```

### Code Backups

- GitHub serves as primary backup
- Vercel keeps deployment history
- Consider enabling branch protection

## Next Steps

After deployment:

1. **Monitor Performance**
   - Enable Vercel Analytics
   - Watch for errors
   - Track user growth

2. **User Feedback**
   - Share with friends
   - Collect feedback
   - Iterate on features

3. **Add Features**
   - Bookmark search
   - Tags/categories
   - Export functionality

4. **Documentation**
   - Update README with live URL
   - Document known issues
   - Add screenshots

## Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Supabase Production Checklist](https://supabase.com/docs/guides/platform/going-into-prod)

## Support

Issues with deployment?

1. Check Vercel Status: https://vercel-status.com
2. Check Supabase Status: https://status.supabase.com
3. Review build logs carefully
4. Ask in Vercel Discord or Supabase Discord

---

Congratulations on deploying your app! 🚀
