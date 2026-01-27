# 🐛 Troubleshooting Guide

## Issue 1: "Server is not responding" or "Cannot connect to localhost:4321"

### Solution:
```bash
# Make sure dev server is running
npm run dev

# Wait for this output:
# "astro v5.16.15 ready in ... ms"
# "Local http://localhost:4321/"
```

---

## Issue 2: Login shows "Authentication server error"

### Causes & Solutions:

**A) Supabase credentials missing**
```bash
# Check .env file exists and has:
# SUPABASE_URL=...
# SUPABASE_ANON_KEY=...

# If missing, add them from your Supabase project settings
```

**B) Email confirmation not working**
- Check spam folder for confirmation email
- Wait 30 seconds before trying to login
- Ask user to check spam folder first

**C) Network connectivity issue**
- Verify internet connection
- Check browser network tab (F12 → Network)
- Try another WiFi network

---

## Issue 3: Password reset not working

### Solution:
Supabase handles password reset via email. Current system doesn't have forgot password flow.

To add it:
1. Create `/admin/forgot-password.astro`
2. Call `supabase.auth.resetPasswordForEmail(email)`
3. User receives email with reset link
4. Supabase handles the reset automatically

---

## Issue 4: User can access /admin without login

### Solution:
Clear localStorage and refresh page:
```javascript
// In browser console (F12):
localStorage.removeItem('auth-token');
localStorage.removeItem('user-id');
location.reload();
```

This should redirect you to /admin/login

---

## Issue 5: "Email not confirmed" message not showing

### Check:
1. Confirm email was sent to inbox (not spam)
2. Click the confirmation link in email
3. Wait 5-10 seconds
4. Try logging in again

Note: Without confirming email, you cannot login

---

## Issue 6: Seeing old code after update

### Solution:
```bash
# Clear browser cache and rebuild
npm run build

# Hard refresh browser (Ctrl+Shift+R)
# Or clear browser cache (F12 → Settings → Clear storage)
```

---

## Issue 7: "Invalid login credentials" when sure password is correct

### Causes:
1. **Email not confirmed** - Must check email and click confirmation link
2. **Wrong email used** - Verify which email you signed up with
3. **Typed wrong password** - Try again carefully, especially caps lock
4. **Supabase case-sensitive** - Email is case-insensitive, password is case-sensitive
5. **Multiple attempts** - Supabase may rate limit after 5 failed attempts (wait 15 mins)

### Solution:
1. Double-check email address (copy-paste from email client)
2. Confirm email if not already done
3. Reset password: Delete account and create new one with `admin123` temporarily
4. Wait 5-10 seconds between attempts

---

## Issue 8: Console shows error when logging in

### Solution:
1. Open browser DevTools: F12
2. Go to Console tab
3. Look for error messages like:
   - `TypeError: Cannot read property 'email' of undefined` → Check form HTML
   - `Supabase URL not configured` → Check .env file
   - `Network error` → Check internet connection

### Common Console Errors:

**"supabase is not defined"**
```
Fix: Check imports in script tag
import { supabase } from '../../lib/supabase';
```

**"Cannot read property of undefined"**
```
Fix: Verify HTML elements exist with correct IDs:
- id="email"
- id="password"
- id="error-message"
```

---

## Issue 9: Redirect not working after login

### Check:
1. Look at console (F12) - should see "Login successful, redirecting to /admin"
2. Check localStorage has `auth-token` stored
```javascript
// In browser console:
localStorage.getItem('auth-token')  // Should return long JWT string
```
3. If redirect didn't happen, manually navigate to /admin

---

## Issue 10: Form submission does nothing

### Causes & Solutions:

**A) JavaScript disabled in browser**
- Go to Settings → Privacy → JavaScript
- Make sure it's enabled

**B) Event listener not attached**
```javascript
// Check in console:
document.getElementById('login-form')  // Should find the form
document.getElementById('submit-btn')  // Should find button
```

**C) Try refreshing page**
```bash
# Hard refresh (Ctrl+Shift+R on Windows)
# Clear browser cache
```

---

## Issue 11: Multiple error messages appearing

### Solution:
The error display should only show one at a time. If multiple appear:
1. Refresh page (F5)
2. Clear browser cache
3. Restart dev server (`npm run dev`)

---

## Issue 12: Button doesn't show "Logging in..." text

### Check:
1. Make sure JavaScript is enabled
2. Check browser console for errors (F12)
3. Try clicking button again
4. Refresh page if stuck

---

## Debugging Checklist

When something doesn't work, check in this order:

- [ ] Dev server running (`npm run dev`)
- [ ] Can access http://localhost:4321
- [ ] Browser JavaScript enabled
- [ ] No console errors (F12 → Console)
- [ ] .env file has Supabase credentials
- [ ] Email confirmed in Supabase
- [ ] localStorage has auth-token (`localStorage.getItem('auth-token')`)
- [ ] Network tab shows successful requests (F12 → Network)
- [ ] Wait 5 seconds and try again
- [ ] Hard refresh browser (Ctrl+Shift+R)

---

## Still Not Working?

1. **Check error message in console**
   - Press F12 → Console tab
   - Look for red error messages
   - Copy the error message

2. **Check Supabase dashboard**
   - Go to https://supabase.com
   - Project → Auth → Users
   - Verify user exists
   - Check email confirmed status

3. **Check network tab**
   - F12 → Network tab
   - Try login
   - Look for requests to `supabase.co`
   - Check response (should be 200 OK)

4. **Restart everything**
   ```bash
   # Stop dev server (Ctrl+C)
   npm run dev
   
   # Clear browser cache (Ctrl+Shift+Delete)
   # Hard refresh (Ctrl+Shift+R)
   ```
