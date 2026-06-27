# 🎬 My Movies List

A modern, dark-themed movie tracking application with IMDb integration. Add movies you've watched, rate them, and keep track of your movie collection with a sleek, Netflix-inspired interface.

## ✨ Features

- **Search & Add Movies**: Search for movies from IMDb and add them to your personal list
- **Movie Details**: Display movie poster, title, genre, runtime, and IMDb rating
- **Rate Movies**: Like or dislike movies to track your preferences
- **Dark Theme**: Ultra-modern, sleek dark interface inspired by Netflix, Cine, and Flixer
- **Persistent Storage**: Your movie list is saved locally in your browser
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Remove Movies**: Easily remove movies from your list

## 🚀 Quick Start

### Frontend Only (Static)
If you just want to test the UI without backend integration:

1. Open `index.html` directly in your browser
2. The app will work with demo data functionality (UI only)

### Frontend + Backend (Recommended)

#### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

#### Setup Instructions

1. **Clone/Navigate to the project directory**
   ```bash
   cd /path/to/MediaTracker/mt-v3
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Get OMDb API Key**
   - Visit https://www.omdbapi.com/apikey.aspx
   - Sign up for a free account
   - Copy your API key

4. **Create `.env` file**
   ```bash
   cp .env.example .env
   ```
   - Open `.env` and paste your OMDb API key:
   ```
   OMDB_API_KEY=your_api_key_here
   PORT=5000
   ```

5. **Start the server**
   ```bash
   npm start
   ```
   For development with auto-reload:
   ```bash
   npm run dev
   ```

6. **Access the application**
   - Open http://localhost:5000 in your browser

## 🎨 Design Features

- **Dark Theme**: Professional dark background with red accent color (#e50914)
- **Modern UI**: Clean, minimalist design with smooth animations
- **Movie Cards**: Large poster images with hover effects and rating display
- **Search Modal**: Beautiful modal interface for searching and selecting movies
- **Responsive Grid**: Adapts to different screen sizes automatically

## 📱 How to Use

1. **Add a Movie**
   - Click the "Add Movie" button in the header
   - Type a movie title in the search field
   - Click "Search" to find movies
   - Click on a movie poster to add it to your list

2. **Interact with Movies**
   - **Like (👍)**: Click to mark movies you enjoyed
   - **Dislike (👎)**: Click to mark movies you didn't like
   - **Remove**: Click to delete a movie from your list

3. **View Movie Info**
   - **Poster**: High-quality movie poster image
   - **Title**: Movie name
   - **Genre**: One or more genres (displayed as tags)
   - **Runtime**: Duration in hours and minutes
   - **Rating**: IMDb rating (0-10 scale)

## 🏗️ Project Structure

```
mt-v3/
├── index.html          # Main HTML file
├── styles.css          # Complete styling with dark theme
├── script.js           # Frontend JavaScript (movie list management)
├── server.js           # Express backend (API proxy)
├── package.json        # Node.js dependencies
├── .env.example        # Environment variables template
└── README.md           # This file
```

## 🔧 Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **API**: OMDb API (IMDb data)
- **Storage**: Browser LocalStorage (frontend persistence)

## 📝 Data Structure

Each movie object stored contains:
```javascript
{
    id: "tt1234567",              // IMDb ID
    title: "Movie Title",          // Movie name
    poster: "https://...",         // Poster image URL
    genres: ["Action", "Drama"],   // Array of genres
    runtime: "2h 30min",           // Duration
    rating: 8.5,                   // IMDb rating
    liked: true,                   // null, true, or false
    addedAt: 1234567890            // Timestamp
}
```

## 🎯 Future Enhancements

- User authentication and cloud sync
- Advanced filtering and sorting
- Movie reviews and comments
- Watchlist categories
- Social sharing
- Integration with streaming services
- Recommendation engine

## 🐛 Troubleshooting

### Movies not showing up in search?
- Verify your OMDb API key is correct in `.env`
- Check that the backend server is running (http://localhost:5000)
- Check browser console for error messages

### "Failed to search movies" error
- Ensure Node server is running
- Verify `.env` file has valid API key
- Check network tab in browser DevTools for failed requests

### Port 5000 already in use?
- Change the PORT in `.env` file to another port (e.g., 3000)
- Update API calls in `script.js` if needed

## 📄 License

ISC

## 🤝 Support

For issues or questions, check the troubleshooting section above or review the console logs for detailed error messages.

---

Enjoy building your movie collection! 🍿🎬
