const addBtn = document.getElementById("addBtn");
const updateBtn = document.getElementById("updateBtn");
const deleteBtn = document.getElementById("deleteBtn");
const manageMessage = document.getElementById("manageMessage");
const addTitle = document.getElementById("addTitle")
const addGenre = document.getElementById("addGenre")
const addYear = document.getElementById("addYear")
const addRating = document.getElementById("addRating")
const updateId = document.getElementById("updateId")
const updateTitle = document.getElementById("updateTitle")
const updateGenre = document.getElementById("updateGenre")
const updateYear = document.getElementById("updateYear")
const updateRating = document.getElementById("updateRating")
const deleteId = document.getElementById("deleteId")

addBtn.addEventListener("click", addMovie);
updateBtn.addEventListener("click", updateMovie);
deleteBtn.addEventListener("click", deleteMovie);


async function addMovie() {
    const title = addTitle.value;
    const genre = addGenre.value;
    const year = addYear.value;
    const rating = addRating.value;

    try {
        const response = await fetch("/api/movies", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title,
                genre,
                year,
                rating
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        manageMessage.textContent = data.message;
        addTitle.value = ""
        addGenre.value = ""
        addYear.value = ""
        addRating.value = ""
    } catch (error) {
        manageMessage.textContent = error.message;
    }
}

async function updateMovie() {
    const id = updateId.value;
    const title = updateTitle.value;
    const genre = updateGenre.value;
    const year = updateYear.value;
    const rating = updateRating.value;

    try {
        const response = await fetch(`/api/movies/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title,
                genre,
                year,
                rating
            })
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error("update failed")
        }
        manageMessage.textContent = data.message;
        updateId.value = ""
        updateTitle.value = ""
        updateGenre.value = ""
        updateYear.value = ""
        updateRating.value = ""
    } catch (error) {
        manageMessage.textContent = error.message;
    }
}

async function deleteMovie() {
    const id = deleteId.value;
    try {
        const response = await fetch(`/api/movies/${id}`, {
            method: "DELETE"
        });
        const data = await response.json();
                if (!response.ok) {
            throw new Error("delete failed")
        }
        manageMessage.textContent = data.message;
        deleteId.value = ""
    } catch (error) {
        manageMessage.textContent = error.message;
    }
}

