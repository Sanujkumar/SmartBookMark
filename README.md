# Smart Bookmark App

A full-stack bookmark manager built with Next.js, Supabase, and Tailwind CSS featuring Google OAuth authentication and real-time updates.

## Features  

- ✅ Google OAuth authentication (no email/password)
- ✅ Add bookmarks with title and URL
- ✅ View only your own bookmarks (private to each user)
- ✅ Delete your bookmarks
- ✅ Real-time updates across multiple tabs
- ✅ Row Level Security (RLS) for data privacy
- ✅ Clean, minimal UI with Tailwind CSS
- ✅ Deployed on Vercel

## Tech Stack

- **Frontend**: Next.js 14 (App Router)
- **Backend**: Supabase (PostgreSQL + Auth + Realtime)
- **Styling**: Tailwind CSS
- **Deployment**: Vercel
- **Language**: TypeScript

## Prerequisites

- Node.js 18+ installed
- A Supabase account (free tier works)
- A Google Cloud account for OAuth setup
- A Vercel account for deployment (optional)

## Setup Instructions

### 1. Clone or Create Project Directory

```bash
# If you have the project files, navigate to the directory
cd smart-bookmark-app

# Install dependencies
npm install
```

### 2. Set Up Supabase Project

#### A. Create a New Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project" and sign in
3. Click "New Project"
4. Fill in project details:
   - **Name**: smart-bookmark-app
   - **Database Password**: Create a strong password (save it)
   - **Region**: Choose closest to you
   - **Pricing Plan**: Free
5. Click "Create new project" and wait for setup to complete (~2 minutes)

#### B. Set Up Database Schema

1. In your Supabase dashboard, go to **SQL Editor** (left sidebar)
2. Click **"New query"**
3. Copy and paste the contents of `supabase/schema.sql` into the editor
4. Click **"Run"** or press `Cmd/Ctrl + Enter`
5. You should see "Success. No rows returned" message

#### C. Configure Google OAuth

1. In Supabase dashboard, go to **Authentication** → **Providers**
2. Find **Google** in the list and click to expand
3. Toggle **"Enable Sign in with Google"** to ON
4. You'll see:
   - **Authorized Client IDs**: Leave empty for now
   - **Callback URL (for Google)**: Copy this URL (e.g., `https://[YOUR-PROJECT-REF].supabase.co/auth/v1/callback`)

5. **Set up Google Cloud Console**:
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Create a new project or select existing one
   - Go to **APIs & Services** → **Credentials**
   - Click **"Create Credentials"** → **"OAuth 2.0 Client ID"**
   - Configure OAuth consent screen if prompted:
     - User Type: External
     - App name: Smart Bookmark App
     - User support email: Your email
     - Developer contact: Your email
   - After consent screen setup, go back to **Credentials**
   - Click **"Create Credentials"** → **"OAuth 2.0 Client ID"**
   - Application type: **Web application**
   - Name: Smart Bookmark App
   - **Authorized JavaScript origins**: 
     - `http://localhost:3000`
     - `https://[YOUR-VERCEL-DOMAIN].vercel.app` (add later)
   - **Authorized redirect URIs**:
     - Paste the Supabase callback URL you copied earlier
     - `http://localhost:3000/auth/callback` (for local testing)
   - Click **Create**
   - Copy the **Client ID** and **Client Secret**

6. **Back in Supabase**:
   - Paste the **Client ID** and **Client Secret** into the Google provider settings
   - Click **Save**

#### D. Get Your Supabase Credentials

1. In Supabase dashboard, go to **Settings** → **API**
2. Copy the following:
   - **Project URL** (under Project URL)
   - **anon public** key (under Project API keys)

### 3. Configure Environment Variables

1. Create a `.env.local` file in the project root:

```bash
cp .env.local.example .env.local
```

2. Edit `.env.local` and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Test the Application

1. Click "Continue with Google"
2. Sign in with your Google account
3. You'll be redirected to the dashboard
4. Add a bookmark (title + URL)
5. Open the app in another tab/window
6. Add or delete a bookmark in one tab
7. Watch it update in real-time in the other tab! 🎉

## Project Structure

```
smart-bookmark-app/
├── app/
│   ├── auth/
│   │   └── callback/
│   │       └── route.ts          # OAuth callback handler
│   ├── dashboard/
│   │   ├── AddBookmarkForm.tsx   # Form to add bookmarks
│   │   ├── BookmarkList.tsx      # List with realtime updates
│   │   ├── LogoutButton.tsx      # Logout functionality
│   │   └── page.tsx              # Dashboard page
│   ├── login/
│   │   ├── LoginButton.tsx       # Google OAuth button
│   │   └── page.tsx              # Login page
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page (redirects)
├── utils/
│   └── supabase/
│       ├── client.ts             # Client-side Supabase client
│       └── server.ts             # Server-side Supabase client
├── supabase/
│   └── schema.sql                # Database schema & RLS policies
├── middleware.ts                 # Auth middleware
├── .env.local.example            # Environment variables template
├── next.config.js                # Next.js configuration
├── tailwind.config.js            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Dependencies
└── README.md                     # This file
```

## How It Works

### Authentication Flow

1. User clicks "Continue with Google" on `/login`
2. Supabase redirects to Google OAuth
3. User authorizes the app
4. Google redirects to `/auth/callback` with code
5. Code is exchanged for session
6. User is redirected to `/dashboard`

### Real-time Updates

The app uses Supabase Realtime to listen for database changes:

```typescript
const channel = supabase
  .channel('bookmarks-changes')
  .on('postgres_changes', {
    event: '*',
    schema: 'public',
    table: 'bookmarks',
    filter: `user_id=eq.${userId}`
  }, (payload) => {
    // Update UI based on INSERT, DELETE, or UPDATE
  })
  .subscribe()
```

### Row Level Security (RLS)

Three policies ensure data privacy:

1. **SELECT**: Users can only view their own bookmarks
2. **INSERT**: Users can only create bookmarks for themselves
3. **DELETE**: Users can only delete their own bookmarks

## Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/smart-bookmark-app.git
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset**: Next.js
   - **Root Directory**: ./
   - **Build Command**: `npm run build`
   - **Output Directory**: .next
5. Add Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anon key
6. Click "Deploy"

### 3. Update Google OAuth Settings

After deployment:

1. Go to Google Cloud Console → Credentials
2. Edit your OAuth 2.0 Client ID
3. Add to **Authorized JavaScript origins**:
   - `https://your-app-name.vercel.app`
4. Add to **Authorized redirect URIs**:
   - `https://your-app-name.vercel.app/auth/callback`
5. Save changes

## Common Issues & Solutions

### Issue: "Invalid OAuth callback URL"

**Solution**: Make sure you've added the correct callback URLs in both:
- Google Cloud Console OAuth settings
- Supabase Authentication provider settings

### Issue: Bookmarks not showing up

**Solution**: 
- Check browser console for errors
- Verify RLS policies are applied in Supabase
- Ensure you're logged in with the same account

### Issue: Real-time not working

**Solution**:
- Make sure you ran the `ALTER PUBLICATION supabase_realtime ADD TABLE public.bookmarks;` command
- Check if Realtime is enabled in Supabase project settings (Database → Replication)

### Issue: "Failed to fetch" errors

**Solution**:
- Verify environment variables are set correctly
- Check that NEXT_PUBLIC_ prefix is present
- Restart the dev server after changing .env.local

## Available Scripts

```bash
# Development
npm run dev          # Start development server on http://localhost:3000

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
```

## Database Schema

### `bookmarks` table

| Column      | Type      | Description                    |
|-------------|-----------|--------------------------------|
| id          | UUID      | Primary key (auto-generated)   |
| user_id     | UUID      | Foreign key to auth.users      |
| title       | TEXT      | Bookmark title                 |
| url         | TEXT      | Bookmark URL                   |
| created_at  | TIMESTAMP | Creation timestamp (auto)      |

## Security Features

- ✅ Row Level Security (RLS) enabled
- ✅ Users can only access their own data
- ✅ OAuth 2.0 authentication
- ✅ HTTPS enforced in production
- ✅ Environment variables for sensitive data
- ✅ Secure cookie handling

## Performance Optimizations

- Server-side rendering with Next.js App Router
- Optimistic UI updates
- Indexed database queries
- Efficient real-time subscriptions

## Future Enhancements

Potential features to add:

- [ ] Search bookmarks
- [ ] Bookmark tags/categories
- [ ] Bookmark folders
- [ ] Export bookmarks
- [ ] Bookmark descriptions
- [ ] Favicon display
- [ ] Sort/filter options

## License

MIT

## Support

If you encounter any issues:

1. Check the Common Issues section above
2. Review Supabase logs in the dashboard
3. Check browser console for errors
4. Verify all environment variables are set

## Contributing

Feel free to submit issues and enhancement requests!
