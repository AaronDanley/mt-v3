// Movie List Application
class MovieList {
    constructor() {
        this.movies = this.loadFromLocalStorage();
        this.init();
    }

    init() {
        this.cacheElements();
        this.attachEventListeners();
        this.render();
    }

    cacheElements() {
        this.addMovieBtn = document.getElementById('addMovieBtn');
        this.searchModal = document.getElementById('searchModal');
        this.closeModalBtn = document.getElementById('closeModal');
        this.searchInput = document.getElementById('searchInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.searchResults = document.getElementById('searchResults');
        this.moviesGrid = document.getElementById('moviesGrid');
    }

    attachEventListeners() {
        this.addMovieBtn.addEventListener('click', () => this.openSearchModal());
        this.closeModalBtn.addEventListener('click', () => this.closeSearchModal());
        this.searchModal.addEventListener('click', (e) => {
            if (e.target === this.searchModal) {
                this.closeSearchModal();
            }
        });
        this.searchBtn.addEventListener('click', () => this.searchMovies());
        this.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.searchMovies();
            }
        });
    }

    openSearchModal() {
        this.searchModal.classList.add('active');
        this.searchInput.focus();
    }

    closeSearchModal() {
        this.searchModal.classList.remove('active');
        this.searchInput.value = '';
        this.searchResults.innerHTML = '';
    }

    async searchMovies() {
        const query = this.searchInput.value.trim();
        if (!query) return;

        this.showLoading();

        try {
            // Use backend API for secure movie search
            const apiUrl = '/api/search?q=' + encodeURIComponent(query);
            const response = await fetch(apiUrl);
            
            if (!response.ok) throw new Error('Network response failed');
            
            const movies = await response.json();
            this.displaySearchResults(movies);
        } catch (error) {
            console.error('Search error:', error);
            this.searchResults.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #ef4444; padding: 2rem;">Failed to search movies. Make sure the server is running on http://localhost:5000</p>';
        }
    }

    displaySearchResults(movies) {
        if (movies.length === 0) {
            this.searchResults.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No movies found. Try a different search.</p>';
            return;
        }

        this.searchResults.innerHTML = movies
            .filter(movie => movie && movie.Poster !== 'N/A')
            .map(movie => `
                <div class="search-result-card" data-imdbid="${movie.imdbID}">
                    <img src="${movie.Poster}" alt="${movie.Title}" class="search-poster">
                    <div class="search-result-info">
                        <div class="search-result-title">${movie.Title}</div>
                        <div class="search-result-year">${movie.Year}</div>
                    </div>
                </div>
            `)
            .join('');

        // Add click listeners to search results
        document.querySelectorAll('.search-result-card').forEach(card => {
            card.addEventListener('click', () => {
                const imdbId = card.dataset.imdbid;
                const movieIndex = movies.findIndex(m => m && m.imdbID === imdbId);
                if (movieIndex !== -1) {
                    this.addMovieToList(movies[movieIndex]);
                }
            });
        });
    }

    showLoading() {
        this.searchResults.innerHTML = '<div class="loading"><div class="spinner"></div></div>';
    }

    addMovieToList(movieData) {
        if (!movieData || !movieData.imdbID) return;

        const movie = {
            id: movieData.imdbID,
            title: movieData.Title,
            poster: movieData.Poster !== 'N/A' ? movieData.Poster : null,
            genres: movieData.Genre ? movieData.Genre.split(', ') : [],
            runtime: movieData.Runtime !== 'N/A' ? movieData.Runtime : 'N/A',
            rating: movieData.imdbRating !== 'N/A' ? parseFloat(movieData.imdbRating) : 0,
            liked: null,
            addedAt: Date.now()
        };

        // Check if movie already exists
        if (this.movies.some(m => m.id === movie.id)) {
            alert('This movie is already in your list!');
            return;
        }

        this.movies.unshift(movie);
        this.saveToLocalStorage();
        this.render();
        this.closeSearchModal();
    }

    removeMovie(id) {
        this.movies = this.movies.filter(m => m.id !== id);
        this.saveToLocalStorage();
        this.render();
    }

    toggleLike(id) {
        const movie = this.movies.find(m => m.id === id);
        if (movie) {
            movie.liked = movie.liked === true ? null : true;
            this.saveToLocalStorage();
            this.render();
        }
    }

    toggleDislike(id) {
        const movie = this.movies.find(m => m.id === id);
        if (movie) {
            movie.liked = movie.liked === false ? null : false;
            this.saveToLocalStorage();
            this.render();
        }
    }

    render() {
        if (this.movies.length === 0) {
            this.moviesGrid.innerHTML = `
                <div class="empty-state">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect>
                        <line x1="7" y1="2" x2="7" y2="22"></line>
                        <line x1="17" y1="2" x2="17" y2="22"></line>
                        <line x1="2" y1="12" x2="22" y2="12"></line>
                        <line x1="2" y1="7" x2="7" y2="7"></line>
                        <line x1="2" y1="17" x2="7" y2="17"></line>
                        <line x1="17" y1="17" x2="22" y2="17"></line>
                        <line x1="17" y1="7" x2="22" y2="7"></line>
                    </svg>
                    <p>No movies yet.</p>
                    <p class="text-muted">Click "Add Movie" to start building your list!</p>
                </div>
            `;
            return;
        }

        this.moviesGrid.innerHTML = this.movies
            .map(movie => this.createMovieCard(movie))
            .join('');

        // Attach event listeners to buttons
        this.attachMovieCardListeners();
    }

    createMovieCard(movie) {
        const posterImg = movie.poster
            ? `<img src="${movie.poster}" alt="${movie.title}" class="movie-poster">`
            : `<div style="width: 100%; height: 100%; background: var(--tertiary-bg); display: flex; align-items: center; justify-content: center; color: var(--text-muted);">No Image</div>`;

        return `
            <div class="movie-card">
                <div class="movie-poster-container">
                    ${posterImg}
                    <div class="poster-overlay"></div>
                    <div class="movie-rating">
                        <span>★</span>
                        <span>${movie.rating > 0 ? movie.rating : 'N/A'}</span>
                    </div>
                </div>
                <div class="movie-info">
                    <h3 class="movie-title">${movie.title}</h3>
                    <div class="movie-meta">
                        ${movie.genres.length > 0 ? `
                            <div class="movie-genre">
                                ${movie.genres.map(g => `<span class="movie-genre-tag">${g}</span>`).join('')}
                            </div>
                        ` : ''}
                        <div class="movie-runtime">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"></circle>
                                <polyline points="12 6 12 12 16 14"></polyline>
                            </svg>
                            ${movie.runtime}
                        </div>
                    </div>
                    <div class="movie-actions">
                        <button class="btn btn-like ${movie.liked === true ? 'active' : ''}" data-id="${movie.id}" data-action="like">
                            <span>👍</span>
                        </button>
                        <button class="btn btn-dislike ${movie.liked === false ? 'active' : ''}" data-id="${movie.id}" data-action="dislike">
                            <span>👎</span>
                        </button>
                        <button class="btn btn-remove" data-id="${movie.id}" data-action="remove">Remove</button>
                    </div>
                </div>
            </div>
        `;
    }

    attachMovieCardListeners() {
        document.querySelectorAll('[data-action]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const movieId = btn.dataset.id;
                const action = btn.dataset.action;

                if (action === 'like') {
                    this.toggleLike(movieId);
                } else if (action === 'dislike') {
                    this.toggleDislike(movieId);
                } else if (action === 'remove') {
                    this.removeMovie(movieId);
                }
            });
        });
    }

    saveToLocalStorage() {
        localStorage.setItem('myMoviesList', JSON.stringify(this.movies));
    }

    loadFromLocalStorage() {
        const stored = localStorage.getItem('myMoviesList');
        return stored ? JSON.parse(stored) : [];
    }
}

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new MovieList();
});
