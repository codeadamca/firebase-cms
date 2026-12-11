# Board Game CMS - Quick Reference Card

## File Locations Quick Map

| What | Where | Purpose |
|------|-------|---------|
| Public Site | `index.html` | Displays published games |
| Admin Panel | `admin.html` | CMS dashboard |
| Firebase Config | `js/firebase.js` | UPDATE WITH YOUR CONFIG |
| Login Logic | `js/login.js` | Authentication |
| Dashboard | `js/dashboard.js` | Statistics |
| Publishers | `js/publishers.js` | Manage publishers |
| Games | `js/games.js` | Manage games |
| Public JS | `js/index.js` | Display games |
| Admin Router | `js/admin.js` | Navigation/routing |
| Public CSS | `css/index.css` | Public site styling |
| Admin CSS | `css/admin.css` | Admin panel styling |
| DB Rules | `firebase-realtime-db-rules.json` | Copy to Firebase |
| Storage Rules | `firebase-storage-rules.txt` | Copy to Firebase |

## Setup Checklist (15 Minutes)

```
[ ] Step 1: Create Firebase Project (3 min)
    - Visit firebase.google.com
    - Create project
    - Create web app
    
[ ] Step 2: Enable Services (3 min)
    - Enable Realtime Database (Test Mode)
    - Enable Email/Password Auth
    - Create test user (copy UID)
    - Enable Storage
    
[ ] Step 3: Configure CMS (3 min)
    - Copy Firebase config
    - Paste into js/firebase.js
    - Deploy security rules (replace UID)
    
[ ] Step 4: Test (3 min)
    - Start local server: python -m http.server 8000
    - Test login at admin.html
    - Add publisher and game
    - View on index.html
    
[ ] Step 5: Deploy (3 min)
    - Create GitHub repo
    - Push files
    - Enable GitHub Pages
```

## Firebase Configuration

**Location**: `js/firebase.js` (lines 24-31)

Replace placeholder values:
```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef"
};
```

Get these from: Firebase Console → Project Settings → Your Apps

## Security Rules Setup

### Database Rules
1. Firebase Console → Realtime Database → Rules
2. Copy from: `firebase-realtime-db-rules.json`
3. Replace: `ADMIN_UID_PLACEHOLDER` with your user ID
4. Click: Publish

### Storage Rules
1. Firebase Console → Storage → Rules
2. Copy from: `firebase-storage-rules.txt`
3. Replace: `ADMIN_UID_PLACEHOLDER` with your user ID
4. Click: Publish

## Admin User Setup

1. Firebase Console → Authentication → Users
2. Click "Add user"
3. Create a test account
4. Copy the **User ID** (not email, the long ID)
5. Put this ID in security rules as: `ADMIN_UID_PLACEHOLDER`

This UID controls who can edit the CMS.

## URLs After Deployment

| What | URL |
|------|-----|
| Public Site | `https://your-username.github.io/firebase-cms` |
| Admin Panel | `https://your-username.github.io/firebase-cms/admin.html` |
| Local Public | `http://localhost:8000/index.html` |
| Local Admin | `http://localhost:8000/admin.html` |

## Common Commands

### Local Testing
```bash
# Navigate to project
cd /Users/thomasa/Desktop/Humber/live/firebase-cms

# Start local server (Python 3)
python -m http.server 8000

# Start local server (Node.js)
npx http-server
```

### Git Deployment
```bash
# Initial setup
cd firebase-cms
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR-USERNAME/firebase-cms.git
git branch -M main
git push -u origin main

# Updates after that
git add .
git commit -m "Description of changes"
git push
```

## Troubleshooting Quick Fixes

| Problem | Solution |
|---------|----------|
| "Firebase config not valid" | Check all values in js/firebase.js match Firebase Console exactly |
| "Cannot write" error | Verify admin UID in security rules matches logged-in user |
| "Cannot read" error | Publish security rules (Rules tab → Publish button) |
| Login doesn't work | Check user exists in Firebase Console → Authentication |
| Images won't upload | Verify Storage rules are published, file under 5MB |
| Games don't show on public | Check game status is "published" (not draft) |
| Blank admin page | Open F12 console, look for error messages |
| Site shows 404 | Wait 2 min for GitHub Pages build, check repo is public |

## Key File IDs & Passwords

**NEVER commit these to public repos** (but they're OK for static Firebase apps):
- Firebase config in `js/firebase.js` ✅ OK to publish (restricted to your project)
- Passwords/secrets ❌ NEVER publish
- Private API keys ❌ NEVER publish

## Database Paths

```
firebase-cms/
├── publishers/
│   └── [publisherId]/
│       ├── name
│       ├── url
│       ├── slug
│       ├── status (draft|published)
│       ├── logoUrl
│       ├── logoPath
│       ├── createdAt
│       └── updatedAt
│
└── games/
    └── [gameId]/
        ├── name
        ├── publisherId
        ├── url
        ├── bggRating
        ├── bggUrl
        ├── releaseDate
        ├── slug
        ├── status (draft|published)
        ├── mechanics []
        ├── imageUrl
        ├── imagePath
        ├── createdAt
        └── updatedAt
```

## Storage Paths

```
gs://your-bucket/
├── publishers/
│   └── [timestamp]-[filename]
│
└── games/
    └── [timestamp]-[filename]
```

## Admin Panel Navigation

```
Login → Dashboard → Publishers → Publisher Form → Back to Publishers
      ↓
      → Games → Game Form → Back to Games
      ↓
      → Logout → Back to Login
```

## Form Fields Reference

### Publisher Form
- Name (required, text)
- URL (required, URL)
- Logo (optional, image)
- Status (required, draft|published)
- Slug (auto-generated)

### Game Form
- Name (required, text)
- Publisher (required, select from dropdown)
- URL (required, URL)
- BGG Rating (required, 0-10)
- BGG URL (required, URL)
- Release Date (required, date)
- Mechanics (optional, multi-select)
- Image (required, image)
- Status (required, draft|published)
- Slug (auto-generated)

## Game Mechanics (12 Total)

1. Area Control
2. Auction
3. Cooperative Play
4. Deck Building
5. Dice Rolling
6. Drafting
7. Hand Management
8. Push Your Luck
9. Roll and Write
10. Set Collection
11. Tile Placement
12. Worker Placement

## Important Limits

- **Image file size**: Max 5MB
- **BGG Rating**: 0-10 (decimals allowed)
- **Storage per file**: 5MB
- **Databases per project**: Limited by Firebase plan (but CMS uses only 1)

## Public API (What Visitors Can Access)

✅ **Can Read:**
- All published games (status="published")
- All published publishers (status="published")
- Game images
- Publisher logos

❌ **Cannot Access:**
- Admin panel (requires login)
- Draft content
- Unpublished data
- Create/Edit/Delete functions

## Browser Console Debugging

**To check for errors:**
1. Press F12 to open Developer Tools
2. Go to "Console" tab
3. Look for red error messages
4. Screenshot error and check documentation

**Common console messages:**
- `Firebase config is not valid` → Check js/firebase.js
- `auth/user-not-found` → User doesn't exist in Firebase
- `permission-denied` → Check security rules
- `CORS error` → Check Firebase configuration

## Mobile Responsiveness

| Device | Width | Status |
|--------|-------|--------|
| iPhone | 375px | ✅ Tested |
| iPad | 768px | ✅ Tested |
| Desktop | 1200px | ✅ Tested |

All layouts responsive and functional.

## Firebase SDK Functions Used

| Function | Purpose | Used In |
|----------|---------|---------|
| `initializeApp()` | Initialize Firebase | firebase.js |
| `getDatabase()` | Get database reference | firebase.js |
| `getAuth()` | Get auth service | firebase.js |
| `getStorage()` | Get storage reference | firebase.js |
| `ref()` | Create database reference | All |
| `child()` | Navigate to child path | publishers.js, games.js |
| `get()` | Read once from database | All |
| `push()` | Generate new ID and push | publishers.js, games.js |
| `set()` | Write data to location | publishers.js, games.js |
| `update()` | Update existing data | publishers.js, games.js |
| `remove()` | Delete data | publishers.js, games.js |
| `onValue()` | Listen for real-time changes | All |
| `serverTimestamp()` | Get server timestamp | publishers.js, games.js |
| `signInWithEmailAndPassword()` | Authenticate user | login.js |
| `signOut()` | Log out user | admin.js |
| `onAuthStateChanged()` | Monitor auth state | admin.js |
| `uploadBytes()` | Upload file to storage | publishers.js, games.js |
| `getDownloadURL()` | Get public URL for file | publishers.js, games.js |
| `deleteObject()` | Delete file from storage | publishers.js, games.js |

## Next Steps After Setup

1. ✅ Configure Firebase
2. ✅ Deploy security rules
3. ✅ Test locally
4. ✅ Customize CSS (optional)
5. ✅ Add sample data
6. ✅ Deploy to GitHub Pages
7. ✅ Share with users
8. ✅ Monitor and maintain

## Documentation Files Map

| File | Purpose | Read Time |
|------|---------|-----------|
| README.md | Complete guide | 15 min |
| SETUP.md | Quick start | 5 min |
| TESTING.md | Test scenarios | 10 min |
| PROJECT_SUMMARY.md | Overview | 5 min |
| GITHUB_PAGES.md | Deployment | 10 min |
| SAMPLE_DATA.md | Sample content | 5 min |

## Support Resources

- **Firebase Help**: https://firebase.google.com/support
- **Firebase Docs**: https://firebase.google.com/docs
- **MDN JavaScript**: https://developer.mozilla.org/en-US/docs/Web/JavaScript
- **GitHub Pages**: https://pages.github.com
- **Console Errors**: Press F12 → Console tab

## Final Checklist

```
[ ] Firebase project created
[ ] js/firebase.js updated
[ ] Security rules deployed
[ ] Admin user created & UID copied
[ ] Local test passed
[ ] Can login to admin
[ ] Can add publisher
[ ] Can add game
[ ] Game appears on public site
[ ] GitHub repo created
[ ] Files pushed to main
[ ] GitHub Pages enabled
[ ] Live site working
[ ] Admin functions working on live site
```

---

**You're ready to build! Start with SETUP.md 🚀**
