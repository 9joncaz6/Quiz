// ------------------------------
// MODEL : Gestion des favoris
// ------------------------------

const FavoritesModel = {

    // Récupérer tous les favoris
    getAll() {
        return JSON.parse(localStorage.getItem("favorites")) || [];
    },

    // Ajouter un favori
    add(movie) {
        const favorites = this.getAll();

        // éviter les doublons
        if (!favorites.some(f => f.id === movie.id)) {
            favorites.push(movie);
            localStorage.setItem("favorites", JSON.stringify(favorites));
            return true; // ajouté
        }

        return false; // déjà présent
    },

    // Supprimer un favori
    remove(id) {
        let favorites = this.getAll();
        favorites = favorites.filter(movie => movie.id !== id);
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }
};

export default FavoritesModel;
