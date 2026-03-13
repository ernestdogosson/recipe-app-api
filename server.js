import express from "express";

const app = express();

app.use(express.json());

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});

const recipes = [
  {
    id: 1,
    name: "Breakfast Burrito",
    cuisine: "American",
    prepTime: "10 mins",
  },
  {
    id: 2,
    name: "Spaghetti Bolognese",
    cuisine: "Italian",
    prepTime: "30 mins",
  },
  {
    id: 3,
    name: "Jollof Rice",
    cuisine: "Nigerian",
    prepTime: "1hr 20min",
  },
  {
    id: 4,
    name: "Your New Recipe",
    cuisine: "Some Cuisine",
    prepTime: "Some time",
  },
];

app.get("/recipes", (req, res) => {
  res.json(recipes);
});

app.get("/recipes/:id", (req, res) => {
  const recipe = recipes.find((r) => r.id === parseInt(req.params.id));
  if (!recipe) {
    return res.status(404).json({ message: "Recipe not found" });
  }
  res.json(recipe);
});

app.post("/recipes", (req, res) => {
  const newRecipe = {
    id: recipes.length + 1,
    name: req.body.name,
    cuisine: req.body.cuisine,
    prepTime: req.body.prepTime,
  };
  recipes.push(newRecipe);
  res.json({ message: "Recipe added successfully", recipe: newRecipe });
});

app.put("/recipes/:id", (req, res) => {
  const recipeId = parseInt(req.params.id);

  const recipe = recipes.find((r) => r.id === recipeId);
  if (!recipe) {
    return res.status(404).json({ message: "Recipe not found." });
  }
  recipe.name = req.body.name || recipe.name;
  recipe.cuisine = req.body.cuisine || recipe.cuisine;
  recipe.prepTime = req.body.prepTime || recipe.prepTime;

  res.json({ message: "Recipe updated successfully.", recipe });
});

app.delete("/recipes/:id", (req, res) => {
  const recipeId = parseInt(req.params.id);

  const index = recipes.findIndex((r) => r.id === recipeId);
  if (index === -1) {
    return res.status(404).json({ message: "Recipe not found." });
  }
  recipes.splice(index, 1);
  res.json({ message: "Recipe deleted successfully." });
});
