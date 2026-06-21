import FavoritesModel from "../models/favorisModel.js";

const favoritesContainer = document.getElementById("favoritesList");

function loadFavorites() {
    const favorites = FavoritesModel.getAll();

    if (favorites.length === 0) {
        favoritesContainer.innerHTML = "<p>Aucun favori pour le moment.</p>";
        return;
    }

    favoritesContainer.innerHTML = favorites.map(movie => `
        <article class="fav-card">
            <img src="${movie.poster}" alt="">
            <h3>${movie.title}</h3>
            <button data-id="${movie.id}" class="remove-btn">Supprimer</button>
        </article>
    `).join("");

    document.querySelectorAll(".remove-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            FavoritesModel.remove(btn.dataset.id);
            loadFavorites();
        });
    });
}

loadFavorites();
