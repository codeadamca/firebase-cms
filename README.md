# Board Games CMS

A complete Content Management System for managing your board game collection using vanilla JavaScript and Firebase. Built for GitHub Pages hosting with a modern, responsive UI.

## Features

✨ **User Authentication**
- Email/password registration and login
- Secure authentication powered by Firebase Auth

📚 **Publisher Management**
- Create, read, update, and delete publishers
- Upload and manage publisher logos via Firebase Storage
- Store publisher website URLs

🎲 **Game Management**
- Complete CRUD operations for board games
- Link games to publishers
- Upload game images to Firebase Storage
- Track game metadata:
  - Release year
  - BoardGameGeek (BGG) rating
  - BGG and game website URLs

💾 **Firebase Integration**
- Real-time database with Firebase Realtime Database
- Automatic image storage and management
- Email authentication
- Cloud-hosted data sync

🎨 **User Interface**
- Clean, modern dashboard design
- Responsive grid layout for cards
- Modal forms for adding/editing items
- Intuitive navigation with sidebar
- Mobile-friendly responsive design

## Database Schema

### Publishers Collection
```
publishers/
├── [publisherId]/
│   ├── id: string
│   ├── name: string
│   ├── logo: string (Firebase Storage URL)
│   ├── url: string (optional)
│   └── createdAt: string (ISO timestamp)
```

### Games Collection
```
games/
├── [gameId]/
│   ├── id: string
│   ├── name: string
│   ├── publisher_id: string
│   ├── release_year: number (optional)
│   ├── image: string (Firebase Storage URL)
│   ├── url: string (optional)
│   ├── bgg_rating: number (0-10, optional)
│   ├── bgg_url: string (optional)
│   └── createdAt: string (ISO timestamp)
```

## Setup Instructions

### 1. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter your project name and follow the setup wizard
4. Create a web app within your project

### 2. Get Firebase Configuration

1. In Firebase Console, go to Project Settings (gear icon)
2. Under "Your apps" section, find your web app
3. Copy the firebaseConfig object

### 3. Update Firebase Configuration

Edit `firebase-config.js` and replace the placeholder credentials:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT_ID.firebaseio.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

### 4. Configure Firebase Rules

#### Realtime Database Rules

Go to Realtime Database > Rules and set:

```json
{
  "rules": {
    "publishers": {
      ".read": "auth != null",
      ".write": "auth != null"
    },
    "games": {
      ".read": "auth != null",
      ".write": "auth != null"
    }
  }
}
```

#### Storage Rules

Go to Storage > Rules and set:

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /publishers/{allPaths=**} {
      allow read, write: if request.auth != null;
    }
    match /games/{allPaths=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### 5. Enable Authentication

1. Go to Authentication > Sign-in method
2. Enable "Email/Password" provider
3. Click Save

### 6. Deploy to GitHub Pages

1. Push all files to your GitHub repository
2. Go to Repository Settings > Pages
3. Set Source to your branch (usually `main`)
4. Wait for deployment

Your CMS will be available at: `https://yourusername.github.io/firebase-cms/`

## File Structure

```
firebase-cms/
├── index.html              # Login page
├── dashboard.html          # Main CMS dashboard
├── seed.html               # Sample data loader
├── css/
│   └── styles.css         # All styling
├── js/
│   ├── firebase-config.js # Firebase configuration (UPDATE THIS!)
│   ├── auth.js            # Authentication logic
│   ├── db.js              # Database and storage operations
│   └── ui.js              # User interface management
├── seed/                  # Sample images
│   └── *.png              # Game and publisher images
├── README.md              # This file
├── SETUP.md               # Setup guide
├── FEATURES.md            # Features & architecture
└── .gitignore             # Git configuration
```

## Usage

### First Time Setup

1. Open the application at your GitHub Pages URL
2. Click "Sign up" and create an account with your email
3. Log in with your credentials
4. (Optional) Visit `/seed.html` to load sample board game data

### Managing Publishers

1. Click "Publishers" in the sidebar
2. Click "+ Add Publisher" to create a new publisher
3. Fill in the name, website URL, and optionally upload a logo
4. Click "Save Publisher"
5. Edit or delete publishers using the card buttons

### Managing Games

1. Click "Games" in the sidebar
2. Click "+ Add Game" to create a new game
3. Fill in the game details:
   - **Name**: Game title (required)
   - **Publisher**: Select from your publishers (required)
   - **Release Year**: Optional
   - **BGG Rating**: Rating from 0-10
   - **BGG URL**: Link to BoardGameGeek page
   - **Game URL**: Official game website
   - **Image**: Upload a game cover image
4. Click "Save Game"
5. Edit or delete games using the card buttons

### Logging Out

Click the "Logout" button in the sidebar footer to sign out.

## Technical Stack

- **Frontend**: Vanilla JavaScript (ES6+), HTML5, CSS3
- **Backend**: Firebase (Auth, Realtime Database, Storage)
- **Hosting**: GitHub Pages
- **SDK**: Firebase SDK via CDN (v10.7.0)

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Security Notes

- Never commit your Firebase configuration with real credentials to public repositories
- Use Firebase security rules to restrict access to authenticated users only
- Regularly review and update your Firebase security rules
- Consider using environment variables or GitHub Secrets for sensitive configuration

## Troubleshooting

### "Cannot read property 'split' of undefined"
This usually means Firebase is not configured correctly. Double-check your credentials in `firebase-config.js`.

### Images not uploading
1. Check that Firebase Storage is enabled
2. Verify storage security rules allow authenticated users
3. Check browser console for specific error messages

### Database not syncing
1. Ensure Realtime Database is enabled in Firebase Console
2. Check database rules allow authenticated read/write
3. Verify user is authenticated

### Pages blank after login
Check browser console for JavaScript errors. Most common causes:
- Firebase SDK not loading from CDN
- Incorrect Firebase configuration
- File paths are case-sensitive

## Future Enhancements

- 🔍 Search and filter functionality
- 📊 Statistics dashboard
- 🎯 Categories/tags for games
- 👥 User management and permissions
- 💬 Comments and reviews
- ⭐ Ratings and favorites system
- 📱 Progressive Web App (PWA) features

## Development Notes

When using CoPilot, make sure to include this information:

We are using vanilla JavaScript
We are hosting this on GitHub Pages
We are using the CDN to import the Firebase SDK
We are using Realtime Database and Email Authentication
We are storing files using Firebase Storage 