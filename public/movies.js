const loadBtn = document.getElementById("loadBtn");
const genreFilter = document.getElementById("genreFilter");
const movieList = document.getElementById("movieList");
const message = document.getElementById("message");

loadBtn.addEventListener("click", loadMovies);

async function loadMovies() {
    message.textContent = "Loading movies...";

    const genre = genreFilter.value;
    let url = "/api/movies"
    if (genre !== "all") {
        url += `?genre=${genre}`;
    }
    movieList.innerHTML = "";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Unable to load movies.");
        }
        const movies = await response.json();
        message.textContent = "";
        if (movies.length === 0) {
            message.textContent = "No movies found.";
            return;
        }
        movies.forEach(movie => {

            movieList.innerHTML += `
                <div class="movie-card">
                    <h3>${movie.title}</h3>
                    <p><strong>Genre:</strong> ${movie.genre}</p>
                    <p><strong>Year:</strong> ${movie.year}</p>
                    <p><strong>Rating:</strong> ${movie.rating}</p>
                    <a href="movie-details.html?id=${movie.id}">View Details</a>
                </div>
            `;

        });

    } catch (error) {

        message.textContent = error.message;

    }

}

