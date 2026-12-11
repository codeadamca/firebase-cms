# Sample Data for Board Game CMS

You can use these sample entries to populate your database for testing.

## Sample Publishers

### Publisher 1: Catan Studio

```json
{
  "name": "Catan Studio",
  "url": "https://www.catan.com",
  "slug": "catan-studio",
  "status": "published",
  "logoUrl": "https://www.catan.com/sites/default/files/logo.png",
  "logoPath": "publishers/catan-studio-logo.png",
  "createdAt": 1700000000000,
  "updatedAt": 1700000000000
}
```

### Publisher 2: Asmodee

```json
{
  "name": "Asmodee",
  "url": "https://www.asmodee.com",
  "slug": "asmodee",
  "status": "published",
  "logoUrl": "https://www.asmodee.com/logo.png",
  "logoPath": "publishers/asmodee-logo.png",
  "createdAt": 1700000000000,
  "updatedAt": 1700000000000
}
```

### Publisher 3: Z-Man Games

```json
{
  "name": "Z-Man Games",
  "url": "https://www.zmangames.com",
  "slug": "z-man-games",
  "status": "published",
  "logoUrl": "https://www.zmangames.com/logo.png",
  "logoPath": "publishers/z-man-games-logo.png",
  "createdAt": 1700000000000,
  "updatedAt": 1700000000000
}
```

## Sample Games

### Game 1: Catan

```json
{
  "name": "Catan",
  "publisherId": "[CATAN_STUDIO_ID]",
  "url": "https://www.catan.com/game/catan",
  "bggRating": 7.1,
  "bggUrl": "https://boardgamegeek.com/boardgame/13/catan",
  "releaseDate": "1995-01-01",
  "slug": "catan",
  "status": "published",
  "mechanics": ["Trading", "Dice Rolling", "Resource Management"],
  "imageUrl": "https://cf.geekdo-images.com/xxxxxxxxxxxx",
  "imagePath": "games/catan-image.jpg",
  "createdAt": 1700000000000,
  "updatedAt": 1700000000000
}
```

### Game 2: Ticket to Ride

```json
{
  "name": "Ticket to Ride",
  "publisherId": "[DAYS_OF_WONDER_ID]",
  "url": "https://www.daysofwonder.com/tickettoride",
  "bggRating": 7.6,
  "bggUrl": "https://boardgamegeek.com/boardgame/9209/ticket-ride",
  "releaseDate": "2004-01-01",
  "slug": "ticket-to-ride",
  "status": "published",
  "mechanics": ["Card Collecting", "Route Building", "Set Collection"],
  "imageUrl": "https://cf.geekdo-images.com/xxxxxxxxxxxx",
  "imagePath": "games/ticket-to-ride-image.jpg",
  "createdAt": 1700000000000,
  "updatedAt": 1700000000000
}
```

### Game 3: Agricola

```json
{
  "name": "Agricola",
  "publisherId": "[Z_MAN_GAMES_ID]",
  "url": "https://www.zmangames.com/en/products/agricola",
  "bggRating": 7.9,
  "bggUrl": "https://boardgamegeek.com/boardgame/31260/agricola",
  "releaseDate": "2007-01-01",
  "slug": "agricola",
  "status": "published",
  "mechanics": ["Worker Placement", "Resource Management", "Hand Management"],
  "imageUrl": "https://cf.geekdo-images.com/xxxxxxxxxxxx",
  "imagePath": "games/agricola-image.jpg",
  "createdAt": 1700000000000,
  "updatedAt": 1700000000000
}
```

### Game 4: Pandemic

```json
{
  "name": "Pandemic",
  "publisherId": "[Z_MAN_GAMES_ID]",
  "url": "https://www.zmangames.com/en/products/pandemic",
  "bggRating": 7.6,
  "bggUrl": "https://boardgamegeek.com/boardgame/30549/pandemic",
  "releaseDate": "2008-01-01",
  "slug": "pandemic",
  "status": "published",
  "mechanics": ["Cooperative Play", "Hand Management", "Action Point Allowance"],
  "imageUrl": "https://cf.geekdo-images.com/xxxxxxxxxxxx",
  "imagePath": "games/pandemic-image.jpg",
  "createdAt": 1700000000000,
  "updatedAt": 1700000000000
}
```

### Game 5: Dominion

```json
{
  "name": "Dominion",
  "publisherId": "[ASMODEE_ID]",
  "url": "https://www.asmodee.com/en/games/dominion",
  "bggRating": 7.6,
  "bggUrl": "https://boardgamegeek.com/boardgame/36218/dominion",
  "releaseDate": "2008-01-01",
  "slug": "dominion",
  "status": "published",
  "mechanics": ["Deck Building", "Card Game", "Set Collection"],
  "imageUrl": "https://cf.geekdo-images.com/xxxxxxxxxxxx",
  "imagePath": "games/dominion-image.jpg",
  "createdAt": 1700000000000,
  "updatedAt": 1700000000000
}
```

## How to Add Sample Data

### Option 1: Using Firebase Console (Recommended for Testing)

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to **Realtime Database**
4. Click the **Data** tab
5. For publishers:
   - Click on the **+** next to "publishers" or create "publishers" if it doesn't exist
   - Create entries with these exact field names:
     - name
     - url
     - slug
     - status
     - logoUrl (can be empty string for now)
     - logoPath (can be empty string for now)
     - createdAt (Unix timestamp)
     - updatedAt (Unix timestamp)

6. For games:
   - Click on the **+** next to "games"
   - Create entries with these exact field names:
     - name
     - publisherId
     - url
     - bggRating
     - bggUrl
     - releaseDate (YYYY-MM-DD format)
     - slug
     - status
     - mechanics (array: ["Mechanic1", "Mechanic2"])
     - imageUrl (can be empty string for now)
     - imagePath (can be empty string for now)
     - createdAt (Unix timestamp)
     - updatedAt (Unix timestamp)

### Option 2: Using the CMS Admin Panel

This is better for learning how the CMS works:

1. Open `admin.html`
2. Log in with your credentials
3. Click **Publishers**
4. Click **Add Publisher**
5. Fill in the form (you'll need to provide images)
6. After creating publishers, go to **Games**
7. Click **Add Game**
8. Fill in the form (you'll need to provide images)

### Option 3: Using Firebase Bulk Import

If you have many entries, you can:

1. Format your data as JSON
2. Go to Realtime Database in Firebase Console
3. Click the three-dot menu
4. Select "Import JSON"
5. Paste your JSON data
6. Click "Import"

## Notes on Sample Data

- Replace `[PUBLISHER_ID]` with actual Firebase auto-generated IDs
- URLs shown are examples; use real URLs or leave empty string
- Image URLs should point to real images; leave empty string if testing without images
- Timestamps: Use current time (milliseconds) or leave for Firebase to generate
- Status should be "published" for public visibility, "draft" to hide
- Mechanics must match the predefined list in the CMS
- All game mechanics are optional (can be empty array)

## Get Real URLs

### Game Images
- BoardGameGeek images: https://boardgamegeek.com/
- Google Images: Search for the game name + "board game"
- Publisher websites often have game cover images

### Publisher Logos
- Google Images: Search publisher name + logo
- Publisher official website
- Wikipedia pages

## Testing Quick Checklist

After adding sample data:

- [ ] Public site (`index.html`) shows games
- [ ] Admin panel shows publishers and games in lists
- [ ] Clicking a game link goes to its website
- [ ] Can edit a publisher
- [ ] Can edit a game
- [ ] Can add a new publisher
- [ ] Can add a new game
- [ ] Can delete a game
- [ ] Cannot delete a publisher with games attached
- [ ] Draft items don't appear on public site
- [ ] Published items appear on public site
