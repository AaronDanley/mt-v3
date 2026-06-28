// Movie List Application
class MovieList {
    constructor() {
        this.movies = this.loadFromLocalStorage();
        this.selectedGenres = new Set();
        this.sortMethod = 'A-Z'; // Default sort
        this.sortOptions = ['A-Z', 'Z-A', 'Date Added', 'Release Date'];
        this.minRating = null; // null means no rating filter
        this.ratingOptions = ['9+', '8+', '7+', '6+', '5+', '4+'];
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
        this.genreDropdownBtn = document.getElementById('genreDropdownBtn');
        this.genreDropdownMenu = document.getElementById('genreDropdownMenu');
        this.genreOptionsList = document.getElementById('genreOptionsList');
        this.sortDropdownBtn = document.getElementById('sortDropdownBtn');
        this.sortDropdownMenu = document.getElementById('sortDropdownMenu');
        this.sortOptionsList = document.getElementById('sortOptionsList');
        this.ratingDropdownBtn = document.getElementById('ratingDropdownBtn');
        this.ratingDropdownMenu = document.getElementById('ratingDropdownMenu');
        this.ratingOptionsList = document.getElementById('ratingOptionsList');
        this.clearFiltersLink = document.getElementById('clearFiltersLink');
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
        // Search as user types (with debounce to avoid too many API calls)
        this.searchInput.addEventListener('input', () => {
            clearTimeout(this.searchTimeout);
            const query = this.searchInput.value.trim();
            if (query.length > 0) {
                this.searchTimeout = setTimeout(() => this.searchMovies(), 500);
            } else {
                this.searchResults.innerHTML = '';
                this.searchResults.classList.remove('active');
            }
        });

        // Genre dropdown toggle
        this.genreDropdownBtn.addEventListener('click', () => this.toggleGenreDropdown());

        // Sort dropdown toggle
        this.sortDropdownBtn.addEventListener('click', () => this.toggleSortDropdown());

        // Rating dropdown toggle
        this.ratingDropdownBtn.addEventListener('click', () => this.toggleRatingDropdown());

        // Clear filters link
        this.clearFiltersLink.addEventListener('click', (e) => {
            e.preventDefault();
            this.clearFilters();
        });

        // Close dropdowns when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.genre-dropdown-wrapper')) {
                this.closeGenreDropdown();
            }
            if (!e.target.closest('.sort-dropdown-wrapper')) {
                this.closeSortDropdown();
            }
            if (!e.target.closest('.rating-dropdown-wrapper')) {
                this.closeRatingDropdown();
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
        this.searchResults.classList.remove('active');
    }

    async searchMovies() {
        const query = this.searchInput.value.trim();
        if (!query) return;

        this.showLoading();

        try {
            // Use backend API for secure movie search
            const apiUrl = 'http://localhost:3000/api/search?q=' + encodeURIComponent(query);
            const response = await fetch(apiUrl);
            
            if (!response.ok) throw new Error('Network response failed');
            
            const movies = await response.json();
            this.displaySearchResults(movies);
        } catch (error) {
            console.error('Search error:', error);
            this.searchResults.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #ef4444; padding: 2rem;">Failed to search movies. Make sure the server is running on http://localhost:3000</p>';
        }
    }

    displaySearchResults(movies) {
        if (movies.length === 0) {
            this.searchResults.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No movies found. Try a different search.</p>';
            this.searchResults.classList.add('active');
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

        this.searchResults.classList.add('active');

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
        this.searchResults.classList.add('active');
    }

    formatRuntime(runtimeString) {
        if (runtimeString === 'N/A' || !runtimeString) return 'N/A';
        
        // Extract the number from strings like "169 min"
        const minutes = parseInt(runtimeString);
        if (isNaN(minutes)) return runtimeString;
        
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        
        if (hours === 0) return `${mins}m`;
        if (mins === 0) return `${hours}h`;
        return `${hours}h ${mins}m`;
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
            year: movieData.Year || 'N/A',
            rated: movieData.Rated || 'N/A',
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

    getUniqueGenres() {
        const genreSet = new Set();
        this.movies.forEach(movie => {
            movie.genres.forEach(genre => genreSet.add(genre));
        });
        return Array.from(genreSet).sort();
    }

    toggleGenreDropdown() {
        if (this.genreDropdownMenu.hidden) {
            this.openGenreDropdown();
        } else {
            this.closeGenreDropdown();
        }
    }

    openGenreDropdown() {
        this.genreDropdownMenu.hidden = false;
        this.genreDropdownBtn.classList.add('open');
    }

    closeGenreDropdown() {
        this.genreDropdownMenu.hidden = true;
        this.genreDropdownBtn.classList.remove('open');
    }

    renderGenreFilter() {
        const genres = this.getUniqueGenres();
        
        // Clear existing options
        this.genreOptionsList.innerHTML = '';

        // Add checkboxes for each genre
        genres.forEach(genre => {
            const label = document.createElement('label');
            label.className = 'genre-option';
            
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.value = genre;
            checkbox.checked = this.selectedGenres.has(genre);
            checkbox.addEventListener('change', () => {
                this.updateSelectedGenres();
            });
            
            const genreText = document.createElement('span');
            genreText.textContent = genre;
            
            label.appendChild(checkbox);
            label.appendChild(genreText);
            this.genreOptionsList.appendChild(label);
        });

        // Update button text based on selected genres
        this.updateButtonText();
    }

    updateSelectedGenres() {
        const checkboxes = this.genreOptionsList.querySelectorAll('input[type="checkbox"]');
        this.selectedGenres = new Set(
            Array.from(checkboxes)
                .filter(cb => cb.checked)
                .map(cb => cb.value)
        );
        this.render();
    }

    updateButtonText() {
        const count = this.selectedGenres.size;
        if (count === 0) {
            this.genreDropdownBtn.innerHTML = 'Select Genres';
        } else {
            this.genreDropdownBtn.innerHTML = `${count} Genre${count !== 1 ? 's' : ''} Selected`;
        }
    }

    toggleSortDropdown() {
        if (this.sortDropdownMenu.hidden) {
            this.openSortDropdown();
        } else {
            this.closeSortDropdown();
        }
    }

    openSortDropdown() {
        this.sortDropdownMenu.hidden = false;
        this.sortDropdownBtn.classList.add('open');
    }

    closeSortDropdown() {
        this.sortDropdownMenu.hidden = true;
        this.sortDropdownBtn.classList.remove('open');
    }

    renderSortFilter() {
        // Clear existing options
        this.sortOptionsList.innerHTML = '';

        // Add buttons for each sort option
        this.sortOptions.forEach(option => {
            const button = document.createElement('button');
            button.className = 'sort-option';
            if (option === this.sortMethod) {
                button.classList.add('active');
            }
            button.textContent = option;
            button.addEventListener('click', () => {
                this.sortMethod = option;
                this.render();
                this.closeSortDropdown();
            });
            this.sortOptionsList.appendChild(button);
        });

        // Update button text
        this.sortDropdownBtn.innerHTML = this.sortMethod;
    }

    sortMovies(movies) {
        const sortedMovies = [...movies]; // Create a copy to avoid mutating original

        switch(this.sortMethod) {
            case 'A-Z':
                sortedMovies.sort((a, b) => a.title.localeCompare(b.title));
                break;
            case 'Z-A':
                sortedMovies.sort((a, b) => b.title.localeCompare(a.title));
                break;
            case 'Date Added':
                sortedMovies.sort((a, b) => b.addedAt - a.addedAt);
                break;
            case 'Release Date':
                sortedMovies.sort((a, b) => {
                    const yearA = parseInt(a.year) || 0;
                    const yearB = parseInt(b.year) || 0;
                    return yearB - yearA;
                });
                break;
            default:
                sortedMovies.sort((a, b) => a.title.localeCompare(b.title));
        }

        return sortedMovies;
    }

    toggleRatingDropdown() {
        if (this.ratingDropdownMenu.hidden) {
            this.openRatingDropdown();
        } else {
            this.closeRatingDropdown();
        }
    }

    openRatingDropdown() {
        this.ratingDropdownMenu.hidden = false;
        this.ratingDropdownBtn.classList.add('open');
    }

    closeRatingDropdown() {
        this.ratingDropdownMenu.hidden = true;
        this.ratingDropdownBtn.classList.remove('open');
    }

    renderRatingFilter() {
        // Clear existing options
        this.ratingOptionsList.innerHTML = '';

        // Add "All Ratings" option
        const allButton = document.createElement('button');
        allButton.className = 'rating-option';
        if (this.minRating === null) {
            allButton.classList.add('active');
        }
        allButton.textContent = 'All Ratings';
        allButton.addEventListener('click', () => {
            this.minRating = null;
            this.render();
            this.closeRatingDropdown();
        });
        this.ratingOptionsList.appendChild(allButton);

        // Add buttons for each rating option
        this.ratingOptions.forEach(option => {
            const button = document.createElement('button');
            button.className = 'rating-option';
            const ratingValue = parseInt(option);
            if (this.minRating === ratingValue) {
                button.classList.add('active');
            }
            button.textContent = option;
            button.addEventListener('click', () => {
                this.minRating = ratingValue;
                this.render();
                this.closeRatingDropdown();
            });
            this.ratingOptionsList.appendChild(button);
        });

        // Update button text
        this.ratingDropdownBtn.innerHTML = this.minRating === null ? 'IMDb Rating' : `${this.minRating}+ Rating`;
    }

    clearFilters() {
        this.selectedGenres = new Set();
        this.minRating = null;
        this.render();
    }

    getFilteredMovies() {
        let filtered = this.movies;

        // Apply genre filter
        if (this.selectedGenres.size > 0) {
            filtered = filtered.filter(movie => {
                return movie.genres.some(genre => this.selectedGenres.has(genre));
            });
        }

        // Apply rating filter
        if (this.minRating !== null) {
            filtered = filtered.filter(movie => {
                return movie.rating >= this.minRating;
            });
        }

        return filtered;
    }

    render() {
        // Render genre filter
        this.renderGenreFilter();

        // Render sort filter
        this.renderSortFilter();

        // Render rating filter
        this.renderRatingFilter();

        const moviesToDisplay = this.getFilteredMovies();

        if (moviesToDisplay.length === 0) {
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
                    <p>${this.movies.length === 0 ? 'No movies yet.' : 'No movies match this filter.'}</p>
                    <p class="text-muted">${this.movies.length === 0 ? 'Click "Add Movie" to start building your list!' : 'Try selecting different genres.'}</p>
                </div>
            `;
            return;
        }

        // Sort the movies
        const sortedMovies = this.sortMovies(moviesToDisplay);

        this.moviesGrid.innerHTML = sortedMovies
            .map(movie => this.createMovieCard(movie))
            .join('');

        // Attach event listeners to buttons
        this.attachMovieCardListeners();
    }

    createMovieCard(movie) {
        const posterImg = movie.poster
            ? `<img src="${movie.poster}" alt="${movie.title}" class="movie-poster">`
            : `<div style="width: 100%; height: 100%; background: var(--tertiary-bg); display: flex; align-items: center; justify-content: center; color: var(--text-muted);">No Image</div>`;

        const genresString = movie.genres.length > 0 ? movie.genres.join(', ') : 'N/A';

        // Rating icon SVGs from Tabler Icons
        let ratingIcon = '';
        if (movie.liked === true) {
            // Tabler Icons: thumb-up-filled
            ratingIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M13 3a3 3 0 0 1 2.995 2.824l.005 .176v4h2a3 3 0 0 1 2.98 2.65l.015 .174l.005 .176l-.02 .196l-1.006 5.032c-.381 1.626 -1.502 2.796 -2.81 2.78l-.164 -.008h-8a1 1 0 0 1 -.993 -.883l-.007 -.117l.001 -9.536a1 1 0 0 1 .5 -.865a2.998 2.998 0 0 0 1.492 -2.397l.007 -.202v-1a3 3 0 0 1 3 -3z"/><path d="M5 10a1 1 0 0 1 .993 .883l.007 .117v9a1 1 0 0 1 -.883 .993l-.117 .007h-1a2 2 0 0 1 -1.995 -1.85l-.005 -.15v-7a2 2 0 0 1 1.85 -1.995l.15 -.005h1z"/></svg>`;
        } else if (movie.liked === false) {
            // Tabler Icons: thumb-down-filled
            ratingIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M13 21.008a3 3 0 0 0 2.995 -2.823l.005 -.177v-4h2a3 3 0 0 0 2.98 -2.65l.015 -.173l.005 -.177l-.02 -.196l-1.006 -5.032c-.381 -1.625 -1.502 -2.796 -2.81 -2.78l-.164 .008h-8a1 1 0 0 0 -.993 .884l-.007 .116l.001 9.536a1 1 0 0 0 .5 .866a2.998 2.998 0 0 1 1.492 2.396l.007 .202v1a3 3 0 0 0 3 3z"/><path d="M5 14.008a1 1 0 0 0 .993 -.883l.007 -.117v-9a1 1 0 0 0 -.883 -.993l-.117 -.007h-1a2 2 0 0 0 -1.995 1.852l-.005 .15v7a2 2 0 0 0 1.85 1.994l.15 .005h1z"/></svg>`;
        } else {
            // Tabler Icons: mood-empty-filled
            ratingIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M17 3.34a10 10 0 1 1 -14.995 8.984l-.005 -.324l.005 -.324a10 10 0 0 1 14.995 -8.336zm-2 10.66h-6l-.117 .007a1 1 0 0 0 0 1.986l.117 .007h6l.117 -.007a1 1 0 0 0 0 -1.986l-.117 -.007zm-5.99 -5l-.127 .007a1 1 0 0 0 0 1.986l.117 .007l.127 -.007a1 1 0 0 0 0 -1.986l-.117 -.007zm6 0l-.127 .007a1 1 0 0 0 0 1.986l.117 .007l.127 -.007a1 1 0 0 0 0 -1.986l-.117 -.007z"/></svg>`;
        }

        return `
            <div class="movie-card">
                <div class="movie-poster-container">
                    ${posterImg}
                    <div class="poster-overlay">
                        <div class="poster-actions">
                            <button class="btn btn-rating ${movie.liked === true ? 'liked' : movie.liked === false ? 'disliked' : 'neutral'}" data-id="${movie.id}" data-action="rate" title="Rate this movie">
                                <span class="rating-icon">${ratingIcon}</span>
                            </button>
                        </div>
                    </div>
                </div>
                <div class="movie-info">
                    <h3 class="movie-title">${movie.title}</h3>
                    <div class="movie-genre">${genresString}</div>
                    <div class="movie-rating-row">
                        <span class="movie-rating-star">★</span>
                        <span class="movie-rating-star">${movie.rating > 0 ? movie.rating : 'N/A'}</span>
                    </div>
                    ${(movie.rated && movie.rated !== 'N/A') || (movie.year && movie.year !== 'N/A') || movie.runtime !== 'N/A' ? `
                        <div class="movie-metadata-row">
                            ${movie.rated && movie.rated !== 'N/A' ? `<span class="movie-mpaa-badge">${movie.rated}</span>` : ''}
                            ${movie.year && movie.year !== 'N/A' ? `<span>${movie.year}</span>` : ''}
                            ${(movie.year && movie.year !== 'N/A') && (movie.runtime !== 'N/A') ? `<span>•</span>` : ''}
                            ${movie.runtime !== 'N/A' ? `
                                <span>${this.formatRuntime(movie.runtime)}</span>
                            ` : ''}
                        </div>
                    ` : ''}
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

                if (action === 'rate') {
                    this.cycleMovieRating(movieId);
                } else if (action === 'remove') {
                    this.removeMovie(movieId);
                }
            });
        });
    }

    cycleMovieRating(movieId) {
        const movie = this.movies.find(m => m.id === movieId);
        if (movie) {
            // Cycle: null → true → false → null
            if (movie.liked === null || movie.liked === undefined) {
                movie.liked = true;
            } else if (movie.liked === true) {
                movie.liked = false;
            } else {
                movie.liked = null;
            }
            this.saveToLocalStorage();
            this.render();
        }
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
