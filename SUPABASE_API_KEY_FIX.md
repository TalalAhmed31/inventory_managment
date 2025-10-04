# 🔑 Supabase API Key Configuration Guide

## ❌ Error: Invalid API Key (401 Unauthorized)

This error means your Supabase anon key is either:
1. Incorrect
2. Expired
3. The project settings have been reset
4. API access is disabled

## ✅ How to Fix

### Step 1: Get Your Valid API Keys

1. **Go to Supabase Dashboard**
   - Visit: https://app.supabase.com/project/vouppviavbpaidpzpzqz/settings/api
   - Or navigate: Dashboard → Your Project → Settings → API

2. **Copy These Values:**
   ```
   Project URL: https://vouppviavbpaidpzpzqz.supabase.co
   anon key: eyJ... (long JWT token)
   ```

3. **IMPORTANT**: Copy the **"anon" / "public"** key, NOT the "service_role" key!

### Step 2: Update Your Configuration

Open `src/lib/supabase.js` and replace the keys:

```javascript
// Supabase credentials
const supabaseUrl = 'YOUR_PROJECT_URL_HERE'  // e.g., https://vouppviavbpaidpzpzqz.supabase.co
const supabaseAnonKey = 'YOUR_ANON_KEY_HERE' // Long JWT starting with eyJ...
```

### Step 3: Restart Dev Server

```powershell
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

### Step 4: Test Again

1. Go to http://localhost:5173/signup
2. Try signing up
3. Should work now! ✅

## 🔍 Verify Your Keys

Your keys should look like this:

### ✅ CORRECT Format:
```javascript
const supabaseUrl = 'https://vouppviavbpaidpzpzqz.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZvdXBwdmlhdmJwYWlkcHpwenF6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzczODM4NzUsImV4cCI6MjA1Mjk1OTg3NX0.XXXXXXXXXXXXXXXXXXXXXXX'
```

### ❌ WRONG - Don't Use:
```javascript
// ❌ Service role key (has admin access, never use in frontend!)
const supabaseAnonKey = 'eyJ...role":"service_role"...'

// ❌ Incomplete key
const supabaseAnonKey = 'eyJhbGci...'

// ❌ Wrong format
const supabaseAnonKey = 'supabase_anon_key_...'
```

## 🛡️ Security Notes

### ✅ SAFE to Expose:
- **Project URL** - Public, can be in frontend code
- **anon/public key** - Protected by RLS policies, safe for frontend

### ⛔ NEVER Expose:
- **service_role key** - Has admin access, server-side only!
- Keep it out of frontend code

## 📸 Screenshot Guide

Can't find your keys? Here's where they are:

1. **Supabase Dashboard** → Select your project
2. **Left Sidebar** → Click ⚙️ "Settings"
3. **Settings Menu** → Click "API"
4. **API Settings Page** → You'll see:
   - Project URL
   - Project API keys section
   - anon public key (Copy this!)
   - service_role key (DO NOT use in frontend)

## 🔄 Alternative: Use Environment Variables

For better security in production:

### 1. Create `.env` file (root of project):
```env
VITE_SUPABASE_URL=https://vouppviavbpaidpzpzqz.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

### 2. Update `src/lib/supabase.js`:
```javascript
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
```

### 3. Add to `.gitignore`:
```
.env
.env.local
```

### 4. Restart dev server
```powershell
npm run dev
```

## 🧪 Test Your Configuration

After updating keys, test with this:

### In Browser Console (F12):
```javascript
// Test Supabase connection
import { supabase } from './src/lib/supabase'

// Check if client is initialized
console.log('Supabase URL:', supabase.supabaseUrl)

// Test auth (should not give 401 error)
const { data, error } = await supabase.auth.signUp({
  email: 'test@example.com',
  password: 'test123456'
})

console.log('Result:', { data, error })
// Should see user data or specific error (not "Invalid API key")
```

## ❓ Still Getting Errors?

### Check These:

1. **Email Auth Enabled?**
   - Dashboard → Authentication → Providers
   - Make sure "Email" provider is enabled

2. **Site URL Configured?**
   - Dashboard → Authentication → URL Configuration
   - Add: `http://localhost:5173`

3. **API Access Enabled?**
   - Dashboard → Settings → API
   - Check if API is active

4. **Project Paused?**
   - Free tier projects pause after inactivity
   - Click "Resume Project" if paused

5. **Key Rotation?**
   - If you recently rotated keys, old ones won't work
   - Always use the latest keys from dashboard

## 📝 Quick Fix Checklist

- [ ] Got valid anon key from Supabase dashboard
- [ ] Updated `src/lib/supabase.js` with new key
- [ ] Restarted dev server (`npm run dev`)
- [ ] Cleared browser cache/localStorage
- [ ] Verified email auth is enabled in Supabase
- [ ] Confirmed project is not paused
- [ ] Tested signup again

## 🎯 Expected Result After Fix

When you signup, you should see:
```
✅ Account created successfully!
```

NOT:
```
❌ Invalid API key
❌ 401 Unauthorized
```

---

**Once you provide your valid anon key, I'll update the configuration file for you!** 🚀

To get your key:
1. Go to https://app.supabase.com/project/vouppviavbpaidpzpzqz/settings/api
2. Copy the "anon public" key
3. Share it here (it's safe to share, it's protected by RLS)

Or tell me to create an environment variable setup instead!