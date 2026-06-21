// ------------------------------
// CONFIG
// ------------------------------
const API_KEY = "9aac4370"; // Remplace par ta clé OMDb
const resultsContainer = document.getElementById("results");
const form = document.getElementById("searchForm");
const input = document.getElementById("searchInput");

// ------------------------------
// RECHERCHE FILMS
// ------------------------------
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const query = input.value.trim();
    if (!query) return;

    resultsContainer.innerHTML = "<p>Recherche en cours...</p>";

    try {
        const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`);
        const data = await res.json();

        if (!data.Search) {
            resultsContainer.innerHTML = "<p>Aucun film trouvé.</p>";
            return;
    }

        displayResults(data.Search);

    } catch (error) {
        resultsContainer.innerHTML = "<p>Erreur lors de la recherche.</p>";
    }
});

// ------------------------------
// AFFICHAGE DES RESULTATS
// ------------------------------
function displayResults(movies) {
    resultsContainer.innerHTML = movies.map(movie => `
    <div class="card">
      <img src="${movie.Poster !== "N/A" ? movie.Poster : "assets/placeholder.jpg"}" alt="">
      <h3>${movie.Title}</h3>
      <p>${movie.Year}</p>
      <a href="details.html?id=${movie.imdbID}">Voir détails</a>
    </div>
  `).join("");
}
