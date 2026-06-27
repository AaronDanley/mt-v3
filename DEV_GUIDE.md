# 👨‍💻 Developer Guide

## Project Overview

"My Movies List" is a full-stack movie tracking application built with:
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Data Source**: OMDb API (IMDb data)
- **Storage**: Browser LocalStorage

## Getting Started

### Prerequisites
- Node.js v14+ 
- npm or yarn
- OMDb API key (free at https://www.omdbapi.com/apikey.aspx)

### Quick Setup
```bash
npm install
cp .env.example .env
# Add your OMDb API key to .env
npm start
# Open http://localhost:5000
```

## Project Structure

```
mt-v3/
├── Frontend Files
│   ├── index.html          # HTML structure & templates
│   ├── styles.css          # All styling & animations
│   └── script.js           # Frontend logic & movie management
├── Backend Files
│   ├── server.js           # Express server & API routes
│   ├── package.json        # Dependencies & scripts
│   └── .env                # Environment configuration
├── Documentation
│   ├── README.md           # User-friendly overview
│   ├── SETUP_INSTRUCTIONS.md  # Step-by-step setup
│   ├── DESIGN_SYSTEM.md    # Design documentation
│   └── DEV_GUIDE.md        # This file
└── Configuration
    └── .gitignore          # Git ignore rules
```

## Architecture

### Frontend Architecture

#### MovieList Class
The main application class that manages all movie operations:

```javascript
class MovieList {
    constructor()      // Initialize the app
    init()            // Set up event listeners
    openSearchModal() // Show search interface
    searchMovies()    // Call backend API to search
    addMovieToList()  // Add movie to local storage
    removeMovie()     // Delete movie from list
    toggleLike()      // Update like/dislike status
    render()          // Re-render movie grid
    saveToLocalStorage() // Persist movies
    loadFromLocalStorage() // Load saved movies
}
```

#### Data Flow
```
User clicks "Add Movie"
    ↓
SearchModal opens
    ↓
User searches for movie
    ↓
Frontend sends GET /api/search?q=...
    ↓
Backend queries OMDb API
    ↓
Results displayed to user
    ↓
User clicks movie poster
    ↓
addMovieToList() creates movie object
    ↓
Movie added to this.movies array
    ↓
saveToLocalStorage() saves to browser
    ↓
render() updates the UI
```

### Backend Architecture

#### Express Routes

**GET /api/search?q=query**
- Searches OMDb for movies
- Returns detailed movie information
- Fetches full details for top 10 results
- Rate limited by OMDb

**GET /api/movie/:imdbId**
- Gets full details for specific movie
- Used as fallback if needed
- Returns single movie object

#### Server Flow
```
Client request to /api/search
    ↓
Validate query parameter
    ↓
Make search request to OMDb
    ↓
Extract top 10 results
    ↓
Fetch full details for each
    ↓
Filter out movies with missing posters
    ↓
Return JSON to client
```

## Movie Data Structure

### Movie Object
```javascript
{
    id: "tt1234567",          // IMDb ID (unique identifier)
    title: "Movie Title",     // Full movie title
    poster: "https://...",    // Movie poster URL
    genres: ["Action", "Drama"],  // Array of genres
    runtime: "2h 30min",      // Duration
    rating: 8.5,              // IMDb rating (0-10)
    liked: true,              // true/false/null (liked/disliked/neutral)
    addedAt: 1625097600       // Unix timestamp
}
```

### LocalStorage Key
```javascript
localStorage.setItem('myMoviesList', JSON.stringify(movies))
```

## Key Functions

### Frontend

#### searchMovies()
```javascript
Fetches from /api/search endpoint
Handles errors with user feedback
Displays loading state
Shows results in modal
```

#### addMovieToList(movieData)
```javascript
Creates movie object from API data
Checks for duplicates
Adds to movies array
Saves to localStorage
Re-renders UI
```

#### toggleLike(id) / toggleDislike(id)
```javascript
Finds movie by ID
Toggles liked property (true/false/null)
Saves changes
Re-renders card
```

### Backend

#### /api/search endpoint
```javascript
Validates query parameter
Calls OMDb search API
Maps results to fetch full details
Filters out invalid entries
Returns JSON array
```

## Extending the Application

### Adding New Features

#### 1. Watch Later / Watchlist Feature
```javascript
// Add to movie object
{
    ...existing,
    watchLater: false,
    watchedDate: null
}

// Create new method
toggleWatchLater(id) {
    const movie = this.movies.find(m => m.id === id);
    movie.watchLater = !movie.watchLater;
    this.saveToLocalStorage();
    this.render();
}
```

#### 2. Sorting & Filtering
```javascript
// Add filter state
this.filter = 'all'; // 'all', 'liked', 'disliked', 'unwatched'
this.sortBy = 'date'; // 'date', 'rating', 'title'

// Create filter method
getFilteredMovies() {
    let filtered = this.movies;
    
    if (this.filter === 'liked') {
        filtered = filtered.filter(m => m.liked === true);
    }
    // ... add other filters
    
    return filtered.sort((a, b) => {
        // ... sorting logic
    });
}
```

#### 3. Movie Notes/Reviews
```javascript
// Add to movie object
{
    ...existing,
    notes: "Great movie!",
    reviewDate: null
}

// Create modal for editing notes
showNotesModal(movieId) {
    // ... modal implementation
}
```

#### 4. Export/Import Data
```javascript
// Export as JSON
exportMovies() {
    const dataStr = JSON.stringify(this.movies, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    // ... trigger download
}

// Import from JSON
importMovies(file) {
    // ... parse file and merge with existing
}
```

### Styling Customization

#### Change Accent Color
```css
:root {
    --accent-color: #your-color;
    --accent-hover: #lighter-shade;
}
```

#### Add Dark/Light Mode Toggle
```javascript
document.body.classList.toggle('light-mode');

// In CSS
body.light-mode {
    --primary-bg: #ffffff;
    --text-primary: #000000;
    /* ... adjust all colors */
}
```

#### Add Custom Fonts
```css
@import url('https://fonts.googleapis.com/css2?family=Your+Font:wght@400;600;700&display=swap');

:root {
    font-family: 'Your Font', system fonts...
}
```

## Testing Checklist

- [ ] Search functionality works
- [ ] Movies add to list without duplicates
- [ ] Movies persist after page reload
- [ ] Like/dislike toggles work
- [ ] Remove button deletes movies
- [ ] Modal opens/closes smoothly
- [ ] Responsive design on all screen sizes
- [ ] No console errors
- [ ] All buttons are accessible

## Performance Optimization

### Current Optimizations
- CSS custom properties for efficient theming
- Minimal DOM operations
- LocalStorage for fast data access
- Debounced search (could be added)

### Potential Improvements
- Lazy load movie posters
- Image optimization/compression
- Pagination for large lists (100+ movies)
- Service Worker for offline support
- Virtual scrolling for very large lists
- Minify CSS/JS for production

## Debugging

### Common Issues

**Movies not saving?**
```javascript
// Check localStorage in browser console
localStorage.getItem('myMoviesList')
```

**Search not working?**
```javascript
// Check network tab in DevTools
// Verify .env has valid API key
// Check server console for errors
```

**Styling issues?**
```javascript
// Check CSS is loaded
// Verify no browser extensions interfere
// Clear browser cache
```

### Useful Console Commands
```javascript
// View all movies
console.log(JSON.parse(localStorage.getItem('myMoviesList')))

// Clear all movies
localStorage.removeItem('myMoviesList')

// Check backend status
fetch('/api/search?q=test')
    .then(r => r.json())
    .then(d => console.log(d))
```

## Deployment

### Frontend Deployment
Can be deployed to any static hosting:
- Netlify
- Vercel
- GitHub Pages
- AWS S3

### Backend Deployment
Requires Node.js hosting:
- Heroku
- AWS Lambda
- DigitalOcean
- Railway.app

### Environment Variables for Deployment
```
OMDB_API_KEY=your_key_here
PORT=5000 (or use provided)
NODE_ENV=production (optional)
```

## API Rate Limits

OMDb API (free tier):
- 1 request per second
- Unlimited monthly requests
- Non-commercial use only

Current implementation doesn't have rate limiting, but you could add:
```javascript
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
    windowMs: 1000,
    max: 1
});
app.get('/api/search', limiter, async (req, res) => {
    // ...
});
```

## Resources

- [OMDb API Documentation](http://www.omdbapi.com/)
- [Express.js Guide](https://expressjs.com/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS Tricks](https://css-tricks.com/)

## Contributing

When adding new features:
1. Test thoroughly
2. Update documentation
3. Keep code clean and commented
4. Follow existing code style
5. Test on multiple devices

---

Happy coding! 🚀
