# 🎬 My Movies List - Setup Instructions

## Overview

Your "My Movies List" application is ready! Follow these steps to get it up and running.

## Step 1: Get Your OMDb API Key

The application uses the OMDb API to search for movies from IMDb. You need to get a free API key:

1. Visit https://www.omdbapi.com/apikey.aspx
2. Click on "FREE !" plan
3. Enter your email address
4. Check your email for the API key
5. Confirm your email (check the link sent to you)
6. Your API key is now ready to use

## Step 2: Install Dependencies

Open your terminal and navigate to the project folder:

```bash
cd "/Users/aarondanley/Library/CloudStorage/Dropbox/! Personal/! Websites/MediaTracker/mt-v3"
```

Install Node.js dependencies:

```bash
npm install
```

This will install:
- **express**: Web server framework
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment variable management
- **node-fetch**: HTTP requests to OMDb API

## Step 3: Configure Environment Variables

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Open the `.env` file in a text editor and add your OMDb API key:
   ```
   OMDB_API_KEY=paste_your_api_key_here
   PORT=5000
   ```

3. Save the file

## Step 4: Start the Server

Run the development server:

```bash
npm start
```

You should see:
```
🎬 My Movies List server running on http://localhost:5000
📝 Make sure you have set your OMDb API key in .env file
```

For development with automatic server reload on file changes:
```bash
npm run dev
```
(Requires `nodemon` - see devDependencies in package.json)

## Step 5: Access the Application

Open your web browser and go to:
```
http://localhost:5000
```

The application should load with a dark, modern interface ready for use!

## 🎯 Using the Application

### Add a Movie
1. Click the red "Add Movie" button in the header
2. Type a movie title in the search box
3. Click "Search" (or press Enter)
4. Click on any movie poster from the results to add it
5. The movie appears in your list!

### Rate Movies
- **👍 Like Button**: Click to mark movies you enjoyed
- **👎 Dislike Button**: Click to mark movies you didn't like
- Click again to toggle the rating off

### Remove Movies
- Click the "Remove" button on any movie card to delete it from your list

### Your Data
- Movies are saved in your browser's local storage
- Your list persists even after closing the browser
- Data is stored locally - never sent to external servers

## 🎨 Features Included

✅ Dark, ultra-modern design inspired by Netflix, Cine, and Flixer
✅ Search millions of movies from IMDb
✅ High-quality movie posters
✅ Genre tags, runtime, and IMDb ratings
✅ Like/dislike functionality
✅ Persistent local storage
✅ Responsive design (works on all devices)
✅ Smooth animations and transitions

## 🔧 Technical Details

### Project Structure
```
mt-v3/
├── index.html      - Main HTML page with structure
├── styles.css      - All styling (dark theme, animations)
├── script.js       - Frontend JavaScript (movie management)
├── server.js       - Express backend (API proxy)
├── package.json    - Node.js dependencies
└── .env            - Environment variables (API key)
```

### How It Works

1. **Frontend** (`index.html`, `styles.css`, `script.js`)
   - Handles UI and user interactions
   - Manages the movie list in browser storage
   - Sends API requests to the backend

2. **Backend** (`server.js`)
   - Receives search requests from frontend
   - Makes secure API calls to OMDb with your API key
   - Returns movie data to frontend
   - Never exposes your API key to the browser

### Design Inspiration

The dark theme and layout are inspired by:
- Netflix's "My List" feature
- Cine.ru movie discovery interface
- Cineby.at modern design
- Flixer's sleek presentation

## ⚠️ Troubleshooting

### Error: "Cannot find module 'express'"
- Run `npm install` to install dependencies

### Error: "OMDB_API_KEY is not set"
- Make sure you have a `.env` file with your API key
- Verify you copied the correct API key from OMDb
- Restart the server after updating `.env`

### Search returns no results
- Make sure your API key is valid
- Try a different movie title
- Check that the server is running
- Open browser DevTools (F12) to see if there are any errors

### Movies not saving
- Check if your browser allows local storage
- Try clearing browser cache and reloading
- Ensure cookies/storage are not blocked

### Port 5000 already in use
- Change PORT in `.env` to another number (e.g., 3000, 8000)
- Restart the server

## 📱 Responsive Design

The application looks great on:
- Desktop (1920px and above)
- Laptop (1024px - 1920px)
- Tablet (768px - 1024px)
- Mobile (320px - 768px)

## 🚀 Future Enhancements

Consider adding:
- User authentication to sync across devices
- Different watchlist categories
- Movie recommendations based on ratings
- Sharing lists with friends
- Integration with streaming services
- Advanced search filters
- Movie reviews and notes

## 📞 Need Help?

1. Check the browser console for error messages (F12 → Console)
2. Verify the server is running (check terminal)
3. Make sure your OMDb API key is valid
4. Check that you're accessing http://localhost:5000

---

Enjoy tracking your movies! 🍿🎬
