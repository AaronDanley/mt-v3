const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const OMDB_API_KEY = process.env.OMDB_API_KEY;

app.use(cors());
app.use(express.json());

// Serve static files (HTML, CSS, JS) from the root directory
app.use(express.static(path.join(__dirname)));

// Search movies endpoint
app.get('/api/search', async (req, res) => {
    const query = req.query.q;

    if (!query) {
        return res.status(400).json({ error: 'Query parameter required' });
    }

    try {
        const searchUrl = `https://www.omdbapi.com/?s=${encodeURIComponent(query)}&type=movie&apikey=${OMDB_API_KEY}`;
        const searchResponse = await fetch(searchUrl);
        const searchData = await searchResponse.json();

        if (!searchData.Search) {
            return res.json([]);
        }

        // Fetch full details for each movie
        const movieDetails = await Promise.all(
            searchData.Search.slice(0, 10).map(movie =>
                fetch(`https://www.omdbapi.com/?i=${movie.imdbID}&apikey=${OMDB_API_KEY}`)
                    .then(r => r.json())
                    .catch(err => {
                        console.error('Error fetching movie details:', err);
                        return null;
                    })
            )
        );

        res.json(movieDetails.filter(m => m !== null));
    } catch (error) {
        console.error('Search error:', error);
        res.status(500).json({ error: 'Search failed' });
    }
});

// Get movie details endpoint
app.get('/api/movie/:imdbId', async (req, res) => {
    try {
        const response = await fetch(
            `https://www.omdbapi.com/?i=${req.params.imdbId}&apikey=${OMDB_API_KEY}`
        );
        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error('Error fetching movie:', error);
        res.status(500).json({ error: 'Failed to fetch movie' });
    }
});

// Serve index.html for any unmatched routes (SPA support)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`🎬 My Movies List server running on http://localhost:${PORT}`);
    console.log(`📝 Make sure you have set your OMDb API key in .env file`);
});
