function searchRecipe() {
    const query = document.getElementById("searchInput").value;
    const container = document.getElementById("recipeContainer");

    if (query.trim() === "") {
        alert("Please enter a recipe name!");
        return;
    }

    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
        .then(response => response.json())
        .then(data => {
            container.innerHTML = ""; // Clear previous results

            if (!data.meals) {
                container.innerHTML = "<h2>No recipes found!</h2>";
                return;
            }

            data.meals.forEach(meal => {
                const card = document.createElement("div");
                card.className = "recipe-card";

                card.innerHTML = `
                    <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                    <h3>${meal.strMeal}</h3>
                    <button onclick="viewRecipe('${meal.idMeal}')">View Recipe</button>
                `;

                container.appendChild(card);
            });
        });
}

function viewRecipe(id) {
    window.open(`https://www.themealdb.com/meal/${id}`, "_blank");
}
