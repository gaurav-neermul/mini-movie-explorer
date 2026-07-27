const detailsOutput = document.getElementById("detailsOutput");
const detailsMessage = document.getElementById("detailsMessage");

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

async function loadMovieDetails() {
    if (!id) {
        detailsMessage.textContent = "No movie selected.";
        return;
    }
    try {
        const response = await fetch(`/api/movies/${id}`);
        if (!response.ok) {
            throw new Error("Movie not found.");
        }
        const movie = await response.json();

        detailsOutput.innerHTML = `
            <div class="movie-card">
                <h2>${movie.title}</h2>
                <p><strong>ID:</strong> ${movie.id}</p>
                <p><strong>Genre:</strong> ${movie.genre}</p>
                <p><strong>Year:</strong> ${movie.year}</p>
                <p><strong>Rating:</strong> ${movie.rating}</p>
            </div>
        `;

        detailsMessage.textContent = "";

    } catch (error) {

        detailsOutput.innerHTML = "";
        detailsMessage.textContent = error.message;

    }

}

loadMovieDetails();