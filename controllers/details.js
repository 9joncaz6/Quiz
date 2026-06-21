import FavoritesModel from "../models/favorisModel.js";

const API_KEY = "9aac4370";
const detailsContainer = document.getElementById("movieDetails");

const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");

async function loadDetails() {
    try {
        const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${movieId}&plot=full`);
        const movie = await res.json();
        displayDetails(movie);
    } catch (error) {
        detailsContainer.innerHTML = "<p>Erreur lors du chargement.</p>";
    }
}

loadDetails();

function displayDetails(movie) {
    detailsContainer.innerHTML = `
        <div class="details">
            <img class="details__poster" src="${movie.Poster}" alt="">
            <div class="details__info">
                <h2>${movie.Title} (${movie.Year})</h2>
                <p><strong>Genre :</strong> ${movie.Genre}</p>
                <p><strong>Durée :</strong> ${movie.Runtime}</p>
                <p><strong>Note IMDB :</strong> ⭐ ${movie.imdbRating}</p>
                <p><strong>Résumé :</strong> ${movie.Plot}</p>

                <button class="details__btn" id="addFavBtn">
                    ⭐ Ajouter aux favoris
                </button>
            </div>
        </div>
    `;


    document.getElementById("addFavBtn").addEventListener("click", () => {
        const added = FavoritesModel.add({
            id: movie.imdbID,
            title: movie.Title,
            poster: movie.Poster
        });

        showModal(added ? "Film ajouté aux favoris !" : "Ce film est déjà dans vos favoris.");
    });
}

// MODALE
function showModal(message) {
    const modal = document.getElementById("modal");
    const modalMessage = document.getElementById("modalMessage");

    modalMessage.textContent = message;
    modal.style.display = "flex";

    document.getElementById("modalClose").onclick = () => {
        modal.style.display = "none";
    };

    modal.onclick = (e) => {
        if (e.target === modal) modal.style.display = "none";
    };
}
