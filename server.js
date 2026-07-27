const express = require("express") //create a constant called express and oad the Express package into it 
//require means go and find this package and give it to me
const path = require("node:path")
const app = express() //create a new express application and store it inside var app
const PORT = 3000

app.use(express.static("public"))
app.use(express.json())

const movies = [
    {
        id: 1,
        title: "Dhurandhar",
        genre: "Action",
        year: 2025,
        rating: 8.3
    },
    {
        id: 2,
        title: "Dhurandhar The Revenge",
        genre: "Action",
        year: 2026,
        rating: 8.2
    },
    {
        id: 3,
        title: "Hera Pheri",
        genre: "Comedy",
        year: 2000,
        rating: 8.2
    },
    {
        id: 4,
        title: "Welcome",
        genre: "Comedy",
        year: 2007,
        rating: 7.2
    },
    {
        id: 5,
        title: "3 Idiots",
        genre: "Drama",
        year: 2009,
        rating: 8.4
    },
    {
        id: 6,
        title: "Baghban",
        genre: "Drama",
        year: 2003,
        rating: 7.4
    },
    {
        id: 7,
        title: "The  Family Plan",
        genre: "Action",
        year: 2023,
        rating: 6.3
    }
];
app.get("/api/movies", (req, res) => {
    const genre = req.query.genre;
    if (genre && genre.toLowerCase() !== "all") {
        const filteredMovies = movies.filter(movie =>
            movie.genre.toLowerCase() === genre.toLowerCase()
        );
        return res.json(filteredMovies);
    }
    res.json(movies);
});

app.get("/api/movies/:id", (req, res) => {
    const id = Number(req.params.id);
    const movie = movies.find(movie => movie.id === id);
    if (!movie) {
        return res.status(404).json({
            message: "Movie not found."
        });
    }
    res.json(movie);
});

app.post("/api/movies", (req, res) => {
    const { title, genre, year, rating } = req.body;
    if (!title || !genre || !year || !rating) {
        return res.status(400).json({
            message: "Please fill in all fields."
        });
    }
    const newMovie = {
        id: movies.length + 1,
        title,
        genre,
        year: Number(year),
        rating: Number(rating)
    };
    movies.push(newMovie);
    res.status(201).json({
        message: "Movie added successfully.",
        movie: newMovie
    });
});

app.put("/api/movies/:id", (req, res) => {
    const id = Number(req.params.id);
    const { title, genre, year, rating } = req.body;
    const movie = movies.find(movie => movie.id === id);
    if (!movie) {
        return res.status(404).json({
            message: "Movie not found."
        });
    }
    movie.title = title;
    movie.genre = genre;
    movie.year = Number(year);
    movie.rating = Number(rating);
    res.json({
        message: "Movie updated successfully.",
        movie
    });
});


app.delete("/api/movies/:id", (req, res) => {
    const id = Number(req.params.id);
    const movieIndex = movies.findIndex(movie => movie.id === id);
    if (movieIndex === -1) {
        return res.status(404).json({
            message: "Movie not found."
        });
    }
    movies.splice(movieIndex, 1);
    res.json({
        message: "Movie deleted successfully."
    });
});

app.listen(PORT, () => { //start listening for incoming requests 
    console.log(`Server is running on http://localhost:${PORT}`)
})