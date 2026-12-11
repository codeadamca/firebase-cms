# Board Game CMS

A beginner-friendly Content Management System (CMS) for managing board games and publishers using vanilla JavaScript, HTML, CSS, and Firebase.

## Project Overview

This project is designed for Graphic Design students with limited programming experience. It demonstrates how to build a functional web application using:

- **Vanilla JavaScript** (no frameworks or build tools)
- **HTML5** semantic markup
- **CSS3** responsive design
- **Firebase Realtime Database** for data storage
- **Firebase Storage** for image uploads
- **Firebase Authentication** for user access control

## Features

### Public Website (index.html)
- Display all published board games
- Show game details: name, image, publisher, BGG rating, mechanics, release date
- Links to game websites and BoardGameGeek
- Responsive grid layout
- Real-time updates using Firebase listeners

### Administration Panel (admin.html)
- **Authentication**: Login with email and password
- **Dashboard**: View statistics (publishers, games, published counts)
- **Publishers Management**: Create, read, update, delete publishers
  - Upload publisher logos to Firebase Storage
  - Auto-generate URL-friendly slugs
  - Set draft or published status
  - Prevent deletion if games are associated
- **Games Management**: Create, read, update, delete games
  - Select publisher from dropdown
  - Upload game images to Firebase Storage
  - Select from 12 predefined game mechanics
  - Input BGG rating (0-10, decimals allowed)
  - Auto-generate URL-friendly slugs
  - Set draft or published status

## File Structure

```
firebase-cms/
├── index.html                       # Public website
├── admin.html                       # Administration panel
├── css/
│   ├── index.css                   # Public website styles
│   └── admin.css                   # Administration panel styles
├── js/
│   ├── firebase.js                 # Firebase configuration and exports
│   ├── index.js                    # Public website logic
│   ├── admin.js                    # Admin panel SPA management
│   ├── login.js                    # Authentication
│   ├── dashboard.js                # Dashboard statistics
│   ├── publishers.js               # Publishers CRUD
│   └── games.js                    # Games CRUD
├── views/
│   ├── login.html                  # Login form
│   ├── dashboard.html              # Dashboard view
│   ├── publishers.html             # Publishers list
│   ├── publisher-form.html         # Publisher add/edit form
│   ├── games.html                  # Games list
│   └── game-form.html              # Game add/edit form
├── firebase-realtime-db-rules.json # Database security rules
├── firebase-storage-rules.txt      # Storage security rules
└── README.md                        # This file
```

## Setup Instructions

### 1. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a new project"
3. Enter your project name and follow the wizard
4. Once created, go to Project Settings

### 2. Enable Firebase Services

#### Realtime Database
1. In Firebase Console, go to **Realtime Database** (under "Build" section)
2. Click **Create Database**
3. Start in **Test Mode** (you'll configure security rules later)
4. Choose a database region close to your users
5. Click **Enable**

#### Authentication
1. In Firebase Console, go to **Authentication** (under "Build" section)
2. Click **Get Started**
3. Go to the **Sign-in method** tab
4. Click on **Email/Password**
5. Enable it and save
6. Create a test user:
   - Go to the **Users** tab
   - Click **Add user**
   - Enter an email and password
   - Copy the User UID (you'll need this later)

#### Storage
1. In Firebase Console, go to **Storage** (under "Build" section)
2. Click **Get Started**
3. Accept the default security rules (you'll update them)
4. Choose a storage region
5. Click **Done**

### 3. Configure Your Firebase Connection

1. In Firebase Console, go to **Project Settings**
2. Scroll to **Your apps** section
3. Click the web icon (</>) to add a web app
4. Enter your app name and register
5. Copy your Firebase configuration
6. Open `js/firebase.js` in your editor
7. Replace the firebaseConfig object with your configuration:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

### 4. Configure Security Rules

#### Realtime Database Rules

1. In Firebase Console, go to **Realtime Database**
2. Click the **Rules** tab
3. Copy the contents of `firebase-realtime-db-rules.json`
4. Paste into the Rules editor
5. Replace `ADMIN_UID_PLACEHOLDER` with your admin user's UID (the one you copied earlier)
6. Click **Publish**

**Note**: These rules allow:
- **Public Read**: Anyone can read published content (status = "published")
- **Admin Write**: Only your admin user can create, edit, delete
- **Draft Protection**: Draft content is only visible to admins

#### Storage Security Rules

1. In Firebase Console, go to **Storage**
2. Click the **Rules** tab
3. Copy the contents of `firebase-storage-rules.txt`
4. Paste into the Rules editor
5. Replace `ADMIN_UID_PLACEHOLDER` with your admin user's UID
6. Click **Publish**

**Note**: These rules:
- **Image Only**: Only allow image files
- **Size Limit**: Max 5MB per file
- **Admin Only**: Only your admin user can upload
- **Public Read**: Published images are readable by all

### 5. Create Initial Sample Data (Optional)

You can add sample data directly in Firebase Console or use the CMS to create it.

#### Sample Publisher (via Firebase Console)

1. Go to **Realtime Database**
2. Click the **Data** tab
3. Right-click **publishers** and select **Add child**
4. Enter any ID (Firebase will auto-generate)
5. Add the following structure:

```json
{
  "name": "Catan Studio",
  "url": "https://www.catan.com",
  "slug": "catan-studio",
  "status": "published",
  "logoUrl": "https://example.com/logo.jpg",
  "logoPath": "publishers/logo.jpg",
  "createdAt": 1234567890000,
  "updatedAt": 1234567890000
}
```

#### Sample Game (via Firebase Console)

```json
{
  "name": "Catan",
  "publisherId": "[PUBLISHER_ID]",
  "url": "https://www.catan.com",
  "bggRating": 7.1,
  "bggUrl": "https://boardgamegeek.com/boardgame/13",
  "releaseDate": "1995",
  "slug": "catan",
  "status": "published",
  "mechanics": ["Trading", "Dice Rolling"],
  "imageUrl": "https://example.com/game.jpg",
  "imagePath": "games/game.jpg",
  "createdAt": 1234567890000,
  "updatedAt": 1234567890000
}
```

## Usage

### For Content Creators

#### Adding a Publisher

1. Go to `admin.html`
2. Log in with your credentials
3. Click **Publishers**
4. Click **Add Publisher**
5. Fill in:
   - **Name**: Publisher name
   - **URL**: Publisher website
   - **Logo**: Upload an image (JPG, PNG, etc.)
   - **Status**: Draft or Published
6. Click **Save Publisher**

**Note**: The slug is automatically generated from the name in kebab-case format.

#### Adding a Game

1. Go to `admin.html`
2. Log in with your credentials
3. Click **Games**
4. Click **Add Game**
5. Fill in all fields:
   - **Name**: Game name
   - **Publisher**: Select from dropdown
   - **URL**: Game website
   - **BGG Rating**: 0-10 (decimals allowed)
   - **BGG URL**: Link to BoardGameGeek entry
   - **Release Date**: Date picker
   - **Mechanics**: Select one or more from the list
   - **Image**: Upload an image
   - **Status**: Draft or Published
6. Click **Save Game**

**Note**: Only published games appear on the public website.

#### Editing Content

1. Click the **Edit** button next to any publisher or game
2. Modify the fields
3. To replace an image, select a new file
4. Click **Save**

#### Deleting Content

1. Click the **Delete** button next to any publisher or game
2. Confirm the deletion
3. **Note**: Publishers cannot be deleted if games are associated

### For Website Visitors

1. Open `index.html` in a web browser
2. Browse all published board games
3. Click game links to visit the official website or BoardGameGeek page
4. Games update automatically as new content is published

## Security

### Database Security

- **Public Access**: Published content (status="published") is readable by everyone
- **Admin Only**: Only your admin UID can create, edit, delete
- **Draft Protection**: Draft content is hidden from the public

### Storage Security

- **Image Files Only**: Only image MIME types are allowed
- **File Size**: Maximum 5MB per file
- **Admin Upload**: Only admins can upload files
- **Public Read**: Public images are readable by everyone

### Important Security Notes

1. **Never commit your Firebase configuration to version control** in production
2. The admin UID in security rules must match your admin user's UID from Firebase Console
3. Passwords are managed by Firebase Authentication (industry standard)
4. All sensitive data operations are validated server-side by security rules

## Database Schema

### Publishers (/publishers)

```json
{
  "publisherId": {
    "name": "string",
    "url": "string",
    "slug": "string (kebab-case)",
    "status": "draft|published",
    "logoUrl": "string (Firebase Storage download URL)",
    "logoPath": "string (Firebase Storage path)",
    "createdAt": "timestamp",
    "updatedAt": "timestamp"
  }
}
```

### Games (/games)

```json
{
  "gameId": {
    "name": "string",
    "publisherId": "string (reference to publisher)",
    "url": "string",
    "bggRating": "number (0-10)",
    "bggUrl": "string",
    "releaseDate": "string (YYYY-MM-DD)",
    "slug": "string (kebab-case)",
    "status": "draft|published",
    "mechanics": ["string"],
    "imageUrl": "string (Firebase Storage download URL)",
    "imagePath": "string (Firebase Storage path)",
    "createdAt": "timestamp",
    "updatedAt": "timestamp"
  }
}
```

## Game Mechanics

The CMS includes these predefined game mechanics:

- Area Control
- Auction
- Cooperative Play
- Deck Building
- Dice Rolling
- Drafting
- Hand Management
- Push Your Luck
- Roll and Write
- Set Collection
- Tile Placement
- Worker Placement

## Publishing to GitHub Pages

1. Create a GitHub repository named `[your-username].github.io` or use an existing repo
2. Push all files to the `main` branch
3. GitHub will automatically build and serve the site
4. Access your site at `https://[your-username].github.io`

**Note**: Firebase configuration is embedded in the code, which is acceptable for client-side Firebase applications with proper security rules.

## Browser Compatibility

This project uses modern JavaScript (ES6 modules, async/await) and works in:

- Chrome/Edge 63+
- Firefox 67+
- Safari 11.1+
- Mobile browsers (iOS Safari, Chrome Android)

## Troubleshooting

### "Cannot read property 'value' of null"

This usually means an HTML element ID doesn't match. Check that all form input IDs match the JavaScript.

### Firebase authentication fails

1. Verify your Firebase configuration in `js/firebase.js`
2. Check that Firebase Authentication is enabled in Console
3. Confirm your test user exists in the Users tab
4. Check browser console for specific error messages

### Images not uploading

1. Verify Firebase Storage is enabled
2. Check storage rules allow your admin user
3. Confirm images are under 5MB
4. Check browser console for upload errors

### Security rule errors

1. Verify your admin UID is correct in security rules
2. Check you're logged in as the admin user
3. Clear browser cache and try again
4. Check Firebase Console logs for rule violations

## Code Examples

### Display all published games (from index.js)

```javascript
import { database, ref, onValue } from "./firebase.js";

const gamesRef = ref(database, "/games");

onValue(gamesRef, (snapshot) => {
    snapshot.forEach((gameSnapshot) => {
        const gameData = gameSnapshot.val();
        
        if (gameData.status === "published") {
            // Display game
        }
    });
});
```

### Save a publisher (from publishers.js)

```javascript
import { database, ref, push, set, serverTimestamp } from "./firebase.js";

const publishersRef = ref(database, "/publishers");
const newPublisherRef = push(publishersRef);

await set(newPublisherRef, {
    name: "Publisher Name",
    slug: "publisher-name",
    status: "published",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
});
```

## Learning Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [MDN Web Docs - JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [Firebase Realtime Database Guide](https://firebase.google.com/docs/database)
- [Firebase Storage Guide](https://firebase.google.com/docs/storage)
- [Firebase Authentication Guide](https://firebase.google.com/docs/auth)

## License

This project is provided as an educational resource for Graphic Design students.

## Support

For issues or questions:
1. Check this README
2. Review the browser console for error messages
3. Check Firebase Console logs
4. Consult Firebase documentation

---

**Last Updated**: 2024
**Firebase SDK Version**: 12.14.0
