
import React, { useState } from "react";
import { foods } from "./FoodData";
import {
  Search,
  Heart,
  Sparkles,
  Leaf,
  X,
  ArrowLeft
} from "lucide-react";
import "./Encyclopedia.css";

function Encyclopedia() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedFood, setSelectedFood] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const categories = [
    "All",
    "Fruit",
    "Vegetable",
    "Leafy Green",
    "Berry",
    "Root"
  ];

  const filteredFoods = foods.filter((food) => {
    const matchesSearch = food.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || food.category === category;

    return matchesSearch && matchesCategory;
  });

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="encyclopedia">

      <header className="ency-header">
        <a href="/" className="back-home">
          <ArrowLeft size={18} /> NutriKids Home
        </a>

        <span className="ency-badge">
          <Sparkles size={15} /> Food Explorer
        </span>

        <h1>
          Discover Food <span>Superpowers!</span>
        </h1>

        <p>
          Every fruit and veggie has a special power.
          Let's discover them together!
        </p>

        <div className="search-box">
          <Search size={22} />

          <input
            type="text"
            placeholder="Search apple, banana, carrot..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <button onClick={() => setSearch("")}>
              <X size={18} />
            </button>
          )}
        </div>
      </header>

      <div className="category-filters">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? "active" : ""}
            onClick={() => setCategory(item)}
          >
            {item === "All" ? "🌈" :
             item === "Fruit" ? "🍎" :
             item === "Vegetable" ? "🥕" :
             item === "Leafy Green" ? "🥬" :
             item === "Berry" ? "🍓" : "🍠"}
            {" "}{item}
          </button>
        ))}
      </div>

      <div className="food-count">
        <Leaf size={18} />
        Showing {filteredFoods.length} magical foods
      </div>

      <div className="food-grid">
        {filteredFoods.map((food) => (
          <div className="food-card" key={food.id}>

            <button
              className="favorite-btn"
              onClick={() => toggleFavorite(food.id)}
            >
              <Heart
                size={20}
                fill={favorites.includes(food.id) ? "#ff5c8a" : "none"}
                color={favorites.includes(food.id) ? "#ff5c8a" : "#777"}
              />
            </button>

            <div
              className="food-image"
              onClick={() => setSelectedFood(food)}
            >
              <img
                src={food.image}
                alt={food.name}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />

              <span className="food-emoji">{food.emoji}</span>
            </div>

            <div className="food-info">
              <span className="food-category">{food.category}</span>

              <h3>{food.name}</h3>

              <div className="vitamin-tag">
                ✨ {food.vitamin}
              </div>

              <button
                className="discover-btn"
                onClick={() => setSelectedFood(food)}
              >
                Discover Power →
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredFoods.length === 0 && (
        <div className="empty-result">
          <span>🥺</span>
          <h2>No food found!</h2>
          <p>Try searching another fruit or vegetable.</p>
        </div>
      )}

      {selectedFood && (
        <div
          className="food-modal-overlay"
          onClick={() => setSelectedFood(null)}
        >
          <div
            className="food-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedFood(null)}
            >
              <X />
            </button>

            <div className="modal-food-image">
              <img src={selectedFood.image} alt={selectedFood.name} />
              <span>{selectedFood.emoji}</span>
            </div>

            <h2>{selectedFood.name}</h2>

            <span className="food-category">
              {selectedFood.category} • {selectedFood.color}
            </span>

            <div className="superpower-box">
              <Sparkles color="#e5a200" />
              <h3>My Superpower!</h3>
              <p>{selectedFood.benefit}</p>
            </div>

            <h3 className="nutrition-title">
              Nutrition per 100g
            </h3>

            <div className="nutrition-grid">
              <div>
                <span>🔥</span>
                <strong>{selectedFood.calories}</strong>
                <p>Calories (kcal)</p>
              </div>

              <div>
                <span>💪</span>
                <strong>{selectedFood.protein}g</strong>
                <p>Protein</p>
              </div>

              <div>
                <span>🌿</span>
                <strong>{selectedFood.fiber}g</strong>
                <p>Fiber</p>
              </div>

              <div>
                <span>🌈</span>
                <strong>{selectedFood.vitamin}</strong>
                <p>Key vitamin</p>
              </div>
            </div>

            <button
              className="modal-favorite"
              onClick={() => toggleFavorite(selectedFood.id)}
            >
              <Heart
                fill={favorites.includes(selectedFood.id) ? "white" : "none"}
              />
              {favorites.includes(selectedFood.id)
                ? "Added to Favorites!"
                : "Add to Favorites"}
            </button>
          </div>
        </div>
      )}

      <footer className="ency-footer">
        🍎 NutriKids — Eat the Rainbow, Grow with Joy! 🌈
      </footer>

    </div>
  );
}

export default Encyclopedia;
