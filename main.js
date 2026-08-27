const API_URL = "https://dummyjson.com/recipes";

const types = [
  "Pizza",
  "Pasta",
  "Chicken",
  "Cake",
  "Tacos",
  "Sushi",
  "Steak",
  "Burger",
  "Curry",
  "Salad",
  "Soup",
  "Chocolate",
  "Salami",
  "Bacon",
  "Fish",
  "Ice Cream",
];

const filtersElement = document.querySelector("#filters");
const gridElement = document.querySelector("#recipe-grid");
const statusElement = document.querySelector("#status");

function createFilters() {
  types.forEach((type, index) => {
    const button = document.createElement("button");
    button.className = `filter-button${index === 0 ? " active" : ""}`;
    button.type = "button";
    button.textContent = type;
    button.addEventListener("click", () => {
      document.querySelector(".filter-button.active")?.classList.remove("active");
      button.classList.add("active");
      loadRecipes(type);
    });
    filtersElement.append(button);
  });
}

function renderRecipes(recipes) {
  gridElement.replaceChildren();

  if (recipes.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No recipes found for this type.";
    gridElement.append(empty);
    return;
  }

  recipes.forEach((recipe) => {
    const card = document.createElement("article");
    card.className = "recipe-card";
    card.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.name}" loading="lazy">
      <div class="recipe-content">
        <h3 class="recipe-title">${recipe.name}</h3>
        <p class="recipe-source">${recipe.cuisine || "Recipe Collection"}</p>
      </div>
    `;
    gridElement.append(card);
  });
}

async function loadRecipes(type) {
  statusElement.textContent = "Loading recipes...";
  gridElement.replaceChildren();

  try {
    const response = await fetch(`${API_URL}/tag/${encodeURIComponent(type)}`);
    if (!response.ok) {
      throw new Error(`Recipe API returned ${response.status}`);
    }

    const data = await response.json();
    renderRecipes(data.recipes || []);
    statusElement.textContent = `${data.total || data.recipes.length} recipes`;
  } catch (error) {
    statusElement.textContent = "Unable to load recipes. Please try again.";
    const message = document.createElement("p");
    message.className = "empty-state";
    message.textContent = error.message;
    gridElement.append(message);
  }
}

createFilters();
loadRecipes(types[0]);