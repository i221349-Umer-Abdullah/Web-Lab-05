// Task 3 - Movie Collection Manager
// Initial movie collection
let movies = [
    { title: 'Inception', director: 'Christopher Nolan', genre: 'Sci-Fi', year: 2010 },
    { title: 'The Dark Knight', director: 'Christopher Nolan', genre: 'Action', year: 2008 },
    { title: 'Interstellar', director: 'Christopher Nolan', genre: 'Sci-Fi', year: 2014 },
    { title: 'Pulp Fiction', director: 'Quentin Tarantino', genre: 'Crime', year: 1994 },
    { title: 'The Godfather', director: 'Francis Ford Coppola', genre: 'Crime', year: 1972 },
];

// Adds a new movie object to the collection
function addMovie(title, director, genre, year) {
    movies.push({ title: title, director: director, genre: genre, year: year });
    log('addMovie("' + title + '", "' + director + '", "' + genre + '", ' + year + ') => Added. Total: ' + movies.length);
}

// Displays all movies using map (to format each one) and join (to combine into a string)
function listMovies() {
    let formatted = movies
        .map(function (m, i) {
            return '  [' + (i + 1) + '] "' + m.title + '" | ' + m.director + ' | ' + m.genre + ' | ' + m.year;
        })
        .join('\n');
    log('listMovies() =>\n' + formatted);
}

// Returns movies by a given director - case-insensitive using filter and toLowerCase
function searchByDirector(director) {
    let results = movies.filter(function (m) {
        return m.director.toLowerCase().includes(director.toLowerCase());
    });
    log('searchByDirector("' + director + '") => ' + results.length + ' result(s)');
    return results;
}

// Returns movies by a given genre - case-insensitive using filter and toLowerCase
function searchByGenre(genre) {
    let results = movies.filter(function (m) {
        return m.genre.toLowerCase().includes(genre.toLowerCase());
    });
    log('searchByGenre("' + genre + '") => ' + results.length + ' result(s)');
    return results;
}

// --- UI helpers ---

function log(msg) {
    let pre = document.getElementById('output');
    pre.textContent += msg + '\n';
    pre.scrollTop = pre.scrollHeight;
}

function renderTable(list) {
    let tbody = document.getElementById('movie-tbody');
    if (list.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5">No movies found.</td></tr>';
        return;
    }
    tbody.innerHTML = list.map(function (m, i) {
        return '<tr><td>' + (i + 1) + '</td><td>' + m.title + '</td><td>' + m.director + '</td><td>' + m.genre + '</td><td>' + m.year + '</td></tr>';
    }).join('');
}

function handleSearch() {
    let query = document.getElementById('search-input').value.trim();
    let type = document.getElementById('search-type').value;
    let results;

    if (type === 'director' && query) {
        results = searchByDirector(query);
        log('---');
    } else if (type === 'genre' && query) {
        results = searchByGenre(query);
        log('---');
    } else {
        results = movies.slice(); // show all
    }
    renderTable(results);
}

function handleAdd() {
    let title = document.getElementById('inp-title').value.trim();
    let director = document.getElementById('inp-director').value.trim();
    let genre = document.getElementById('inp-genre').value.trim();
    let year = parseInt(document.getElementById('inp-year').value);
    let msgEl = document.getElementById('add-msg');

    if (!title || !director || !genre || isNaN(year)) {
        msgEl.style.color = 'red';
        msgEl.textContent = 'Please fill in all fields.';
        return;
    }

    addMovie(title, director, genre, year);
    listMovies();
    log('---');
    msgEl.style.color = 'green';
    msgEl.textContent = '"' + title + '" added to collection.';
    ['inp-title', 'inp-director', 'inp-genre', 'inp-year'].forEach(function (id) {
        document.getElementById(id).value = '';
    });
    handleSearch();
}

// --- Initialize ---
log('Movie Collection Manager initialized.');
listMovies();
log('---');
renderTable(movies);
