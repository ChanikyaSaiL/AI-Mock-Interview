# Clerk Authentication Setup & Testing Guide

## ✅ What's Been Implemented

1. **ClerkProvider** - Wraps entire app for authentication context
2. **Middleware** - Protects routes: `/dashboard`, `/settings`, `/questions`
3. **Sign-In Page** - `/sign-in`
4. **Sign-Up Page** - `/sign-up`
5. **Dashboard** - Protected route at `/dashboard`
6. **Header Component** - Shows conditional UI based on auth state
7. **Home Page** - Public landing page with CTAs

---

## 🔧 Setup Steps (Required)

### 1. Create `.env.local` File
Copy `.env.local.example` and rename to `.env.local`:

```bash
cp .env.local.example .env.local
```

### 2. Get Clerk API Keys
1. Go to [https://dashboard.clerk.com](https://dashboard.clerk.com)
2. Sign up / Log in
3. Create a new application
4. Copy your keys:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY`
5. Add them to `.env.local`

### 3. Configure Clerk URLs (Optional but Recommended)
The `.env.local` file already has these, but you can customize:

```
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
```

### 4. Install Dependencies
```bash
npm install
```

### 5. Run Development Server
```bash
npm run dev
```

---

## 🧪 Testing Authentication

### Test 1: Public Routes
- ✅ Visit `http://localhost:3000` - Home page should be visible
- ✅ You should see "Get Started" button (when not signed in)
- ✅ You should see "Sign In" and "Sign Up" in header

### Test 2: Sign Up Flow
1. Click "Get Started" button OR go to `/sign-up`
2. Enter email and password
3. Complete verification
4. You should be redirected to `/dashboard`

### Test 3: Dashboard Access
1. Go to `http://localhost:3000/dashboard`
2. If not signed in → redirected to sign-in page ✅
3. If signed in → shows welcome message with user info ✅

### Test 4: Sign Out
1. Click user avatar in header
2. Click "Sign Out"
3. You should be signed out
4. Accessing `/dashboard` should redirect to `/sign-in`

### Test 5: Protected Routes
Try accessing these while NOT signed in:
- `/dashboard` → Should redirect to `/sign-in` ✅
- `/questions` → Should redirect to `/sign-in` ✅
- `/settings` → Should redirect to `/sign-in` ✅

### Test 6: User Button
1. Sign in with your account
2. Click the user avatar in top right
3. You should see options to manage your account

---

## 📋 Route Structure

| Route | Auth Required | Purpose |
|-------|---------------|---------|
| `/` | No | Home/Landing page |
| `/sign-in` | No | Sign in page |
| `/sign-up` | No | Sign up page |
| `/dashboard` | **Yes** | User dashboard |
| `/questions` | **Yes** | Mock interview questions |
| `/settings` | **Yes** | User settings |

---

## 🔍 Advanced Testing

### Using Browser DevTools
1. Open DevTools → Application → Cookies
2. Look for `__session` cookie - indicates signed-in state
3. Check Network tab → API calls to Clerk

### Test API Route (Optional)
Create `/app/api/auth/test/route.ts`:

```typescript
import { auth, currentUser } from '@clerk/nextjs/server'

export async function GET() {
  const { userId } = await auth()
  const user = await currentUser()

  return Response.json({
    authenticated: !!userId,
    userId,
    email: user?.primaryEmailAddress?.emailAddress,
    name: user?.firstName,
  })
}
```

Then test: `http://localhost:3000/api/auth/test`

---

## 🛠️ Common Issues & Fixes

### Issue: "NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY is not set"
**Fix:** Make sure you have `.env.local` with your keys (restart `npm run dev`)

### Issue: Sign in works but dashboard shows "Not authenticated"
**Fix:** Most likely a middleware issue. Check:
1. `middleware.ts` exists in root
2. Routes are protected correctly
3. Cookies are enabled in browser

### Issue: Infinite redirect loop
**Fix:** Check `NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL` - if set to `/sign-in`, it will loop

### Issue: UserButton not showing
**Fix:** Make sure you're signed in and Header component is loaded

---

## ✨ Next Steps

Once authentication is working:

1. **Create Questions Page** - Implement at `/questions`
2. **Create Settings Page** - Implement at `/settings`
3. **Build Interview Logic** - Add AI integration
4. **Database** - Add user data persistence (if needed)
5. **Testing** - Add unit tests for auth flows

---

## 📚 Resources

- [Clerk Documentation](https://clerk.com/docs)
- [Next.js + Clerk Integration](https://clerk.com/docs/quickstarts/nextjs)
- [Clerk Components](https://clerk.com/docs/components/overview)
