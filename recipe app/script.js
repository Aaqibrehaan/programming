const searchbox = document.querySelector(".searchbox");
const searchbtn = document.querySelector(".searchbtn");
const recipecontainer = document.querySelector(".recipe-container");
const recipedetailscontent = document.querySelector(".recipe-details-content");
const recipeclosebtn = document.querySelector(".recipe-close-btn");

// function to get recipes
const fetchRecipes = async (query) => {
  recipecontainer.innerHTML = "<h2>Fetching Recipes...</h2>";
  try {
    const data = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );
    const response = await data.json();

    recipecontainer.innerHTML = "";
    response.meals.forEach((meal) => {
      const recipeDiv = document.createElement("div");
      recipeDiv.classList.add("recipe");
      recipeDiv.innerHTML = `
    <img src="${meal.strMealThumb}">
    <h3>${meal.strMeal}</h3>
    <p><span>${meal.strArea}</span> Dish</p>
    <p>Belongs to <span>${meal.strCategory}</span> Category</p>
    `;
      const button = document.createElement("button");
      button.textContent = "View Recipe";
      recipeDiv.appendChild(button);

      // adding EventListener to recipe button
      button.addEventListener("click", () => {
        openRecipePopup(meal);
      });

      recipecontainer.appendChild(recipeDiv);
    });
  } catch (error) {
    recipecontainer.innerHTML = "<h2>Error in fetching Recipes...</h2>";
  }
};

// function to fetch ingredients and measurements
const fetchIngredients = (meal) => {
  let ingredientsList = "";
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    if (ingredient) {
      const measure = meal[`strMeasure${i}`];
      ingredientsList += `<li>${measure} ${ingredient}</li>`;
    } else {
      break;
    }
  }
  return ingredientsList;
};

const openRecipePopup = (meal) => {
  recipedetailscontent.innerHTML = `
    <h2 class="recipeName">${meal.strMeal}</h2>
    <h3>Ingredients</h3>
    <ul class="ingredientList">${fetchIngredients(meal)}</ul>
     <div class="recipeInstructions">
        <h3>Intructions:</h3>
        <p>${meal.strInstructions}</p>
      </div>
  `;
  recipedetailscontent.parentElement.style.display = "block";
};

recipeclosebtn.addEventListener("click", () => {
  recipedetailscontent.parentElement.style.display = "none";
});
searchbtn.addEventListener("click", (e) => {
  e.preventDefault();
  const searchInput = searchbox.value.trim();
  if (!searchInput) {
    recipecontainer.innerHTML = `<h2>Type the meal in the search box.</h2>`;
    return;
  }
  fetchRecipes(searchInput);
});
