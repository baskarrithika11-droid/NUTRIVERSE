
import React, { useState } from "react";
import "./App.css";

const foods = [
  { name: "Apple", emoji: "🍎", type: "Fruit", color: "#fff0ed", benefit: "Supports a healthy body and provides fiber." },
  { name: "Banana", emoji: "🍌", type: "Fruit", color: "#fff9d9", benefit: "Provides energy and potassium." },
  { name: "Carrot", emoji: "🥕", type: "Vegetable", color: "#fff0df", benefit: "Contains nutrients that support healthy vision." },
  { name: "Broccoli", emoji: "🥦", type: "Vegetable", color: "#e7f9e8", benefit: "Provides vitamins, minerals, and fiber." },
  { name: "Avocado", emoji: "🥑", type: "Fruit", color: "#e8f8df", benefit: "Contains healthy fats and fiber." },
  { name: "Orange", emoji: "🍊", type: "Fruit", color: "#fff0df", benefit: "Provides vitamin C." },
  { name: "Strawberry", emoji: "🍓", type: "Fruit", color: "#ffe9ef", benefit: "Contains vitamin C and antioxidants." },
  { name: "Spinach", emoji: "🥬", type: "Vegetable", color: "#e5f8e5", benefit: "Provides iron, folate, and other nutrients." },
  { name: "Watermelon", emoji: "🍉", type: "Fruit", color: "#ffe8ec", benefit: "Helps provide hydration." },
  { name: "Mango", emoji: "🥭", type: "Fruit", color: "#fff0d9", benefit: "Provides vitamins and fiber." },
  { name: "Milk", emoji: "🥛", type: "Dairy", color: "#eaf3ff", benefit: "Provides calcium and protein." },
  { name: "Egg", emoji: "🥚", type: "Protein", color: "#fff8e5", benefit: "Provides protein for growth." },
];

const stories = [
  {
    title: "The Magical Rainbow Garden",
    emoji: "🌈",
    text: "One sunny morning, Mia discovered a magical garden. Every colorful fruit had a special gift. The apple helped her learn about fiber, the orange taught her about vitamin C, and the banana shared its energy. Mia learned that eating a variety of foods helps her grow, learn, and play!"
  },
  {
    title: "The Carrot Superhero",
    emoji: "🥕",
    text: "Captain Carrot loved helping his friends. He taught them that colorful vegetables provide important nutrients. His friends started exploring new foods and discovered that healthy eating can be fun and delicious!"
  },
  {
    title: "The Little Seed",
    emoji: "🌱",
    text: "A tiny seed dreamed of becoming a big tree. With sunlight, water, and care, it slowly grew. The seed reminded everyone that little healthy habits every day can help us grow strong!"
  }
];

const games = [
  { name: "Fruit Quiz", emoji: "🍓", description: "Test your healthy food knowledge!" },
  { name: "Rainbow Food Challenge", emoji: "🌈", description: "Discover different colorful foods!" },
  { name: "Healthy Habits", emoji: "⭐", description: "Learn everyday healthy habits!" },
];

export default function App() {
  const [page, setPage] = useState("Home");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedFood, setSelectedFood] = useState(null);
  const [selectedStory, setSelectedStory] = useState(null);
  const [topic, setTopic] = useState("");
  const [language, setLanguage] = useState("English");
  const [videoIdea, setVideoIdea] = useState("");
  const [gameIndex, setGameIndex] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState("");
  const [quizResult, setQuizResult] = useState("");
  const [storyText, setStoryText] = useState("");

  const filteredFoods = foods.filter((food) => {
    const matchesSearch = food.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || food.type === category;
    return matchesSearch && matchesCategory;
  });

  const menu = [
    { name: "Home", emoji: "🏡" },
    { name: "Food Explorer", emoji: "🍓" },
    { name: "AI Video Studio", emoji: "🎬" },
    { name: "Mini Games", emoji: "🎮" },
    { name: "Stories", emoji: "📚" },
  ];

  function generateVideoIdea() {
    if (!topic.trim()) {
      setVideoIdea("Please enter a topic first!");
      return;
    }

    setVideoIdea(
      `🎬 Video Idea: ${topic}\n\n` +
      `Welcome to NutriKids! Let's discover ${topic} in a fun way!\n\n` +
      `1. Introduction with colorful animations.\n` +
      `2. Discover interesting facts about ${topic}.\n` +
      `3. Learn how it supports a healthy lifestyle.\n` +
      `4. Play a fun guessing game.\n` +
      `5. Finish with a healthy challenge!\n\n` +
      `Language: ${language}\n\n` +
      `This is a generated video script idea, not an actual video.`
    );
  }

  function checkQuiz(answer) {
    setQuizAnswer(answer);
    setQuizResult(
      answer === "Banana"
        ? "🎉 Correct! Bananas provide energy and potassium."
        : "🌟 Good try! The correct answer is Banana."
    );
  }

  function readStory(text) {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const speech = new SpeechSynthesisUtterance(text);
      speech.lang = "en-US";
      window.speechSynthesis.speak(speech);
    }
  }

  return (
    <div className="nutri-app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">🥗</div>
          <div>
            <h2>NutriKids</h2>
            <p>Learn · Play · Grow</p>
          </div>
        </div>

        <p className="menu-label">WORKSPACE</p>

        <nav className="navigation">
          {menu.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${page === item.name ? "active" : ""}`}
              onClick={() => setPage(item.name)}
            >
              <span>{item.emoji}</span>
              <span>{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-card">
          <span className="sparkle">✨</span>
          <h3>Little Steps, Big Healthy Goals!</h3>
          <p>Explore something new every day. Discover healthy foods and fun activities.</p>
          <button className="primary-button" onClick={() => setPage("Food Explorer")}>
            Start Exploring →
          </button>
          <div className="sidebar-fruits">🍓 🍌 🍎 🥑</div>
        </div>

        <div className="sidebar-bottom">
          <span>🌟</span>
          <div>
            <strong>Little Explorer</strong>
            <p>Keep learning every day!</p>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="breadcrumb">NutriKids</span>
            <span className="breadcrumb-divider"> / </span>
            <strong>{page}</strong>
          </div>
          <div className="learning-status">
            <span>🟢</span> Learning Universe
          </div>
        </header>

        {page === "Home" && (
          <>
            <section className="hero">
              <div className="hero-text">
                <span className="eyebrow">✨ YOUR HAPPY HEALTHY WORLD</span>
                <h1>Eat Well.<br />Play More. Grow Happy! 🌈</h1>
                <p>
                  A magical journey to discover healthy foods, fun activities,
                  and amazing little lessons.
                </p>
                <div className="hero-buttons">
                  <button className="light-button" onClick={() => setPage("Food Explorer")}>
                    Explore Foods →
                  </button>
                  <button className="transparent-button" onClick={() => setPage("AI Video Studio")}>
                    ▶ Watch & Learn
                  </button>
                </div>
                <div className="hero-stats">
                  <div><strong>300+</strong><span>Food Adventures</span></div>
                  <div><strong>3</strong><span>Fun Games</span></div>
                  <div><strong>∞</strong><span>Ways to Learn</span></div>
                </div>
              </div>
              <div className="hero-art">
                <div className="fruit fruit-one">🍎</div>
                <div className="fruit fruit-two">🥑</div>
                <div className="fruit fruit-three">🍌</div>
                <div className="fruit fruit-four">🥗</div>
                <span className="art-star star-one">✨</span>
                <span className="art-star star-two">⭐</span>
                <div className="rainbow">🌈</div>
              </div>
            </section>

            <section className="daily-section">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">YOUR DAILY ADVENTURE</span>
                  <h2>What shall we explore today? 🌈</h2>
                  <p>Discover something fun, healthy, and magical!</p>
                </div>
                <span className="daily-badge">🌟 Happy Day!</span>
              </div>

              <div className="feature-grid">
                <button className="feature-card food-feature" onClick={() => setPage("Food Explorer")}>
                  <div className="feature-emoji">🍓</div>
                  <h3>Food Explorer</h3>
                  <p>Discover colorful foods and their amazing benefits.</p>
                  <span>Explore Foods →</span>
                </button>

                <button className="feature-card video-feature" onClick={() => setPage("AI Video Studio")}>
                  <div className="feature-emoji">🎬</div>
                  <h3>AI Video Studio</h3>
                  <p>Learn with fun educational video ideas.</p>
                  <span>Create Video Ideas →</span>
                </button>

                <button className="feature-card game-feature" onClick={() => setPage("Mini Games")}>
                  <div className="feature-emoji">🎮</div>
                  <h3>Mini Games</h3>
                  <p>Play, discover, and test your knowledge.</p>
                  <span>Play Now →</span>
                </button>

                <button className="feature-card story-feature" onClick={() => setPage("Stories")}>
                  <div className="feature-emoji">📚</div>
                  <h3>Healthy Stories</h3>
                  <p>Enjoy little stories with big lessons.</p>
                  <span>Read Stories →</span>
                </button>
              </div>
            </section>

            <section className="tip-banner">
              <div className="tip-emoji">💡</div>
              <div>
                <h3>Today's Healthy Tip</h3>
                <p>Try eating a variety of colorful fruits and vegetables throughout the week!</p>
              </div>
            </section>
          </>
        )}

        {page === "Food Explorer" && (
          <section className="page-section">
            <div className="page-title">
              <span className="eyebrow">DISCOVER & LEARN</span>
              <h1>Food Explorer 🍓</h1>
              <p>Discover colorful foods and learn what makes them special!</p>
            </div>

            <input
              className="search-input"
              placeholder="🔍 Search for a food..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="category-buttons">
              {["All", "Fruit", "Vegetable", "Dairy", "Protein"].map((type) => (
                <button
                  key={type}
                  className={category === type ? "category-active" : ""}
                  onClick={() => setCategory(type)}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="food-grid">
              {filteredFoods.map((food) => (
                <button
                  className="food-card"
                  key={food.name}
                  style={{ backgroundColor: food.color }}
                  onClick={() => setSelectedFood(food)}
                >
                  <span className="food-emoji">{food.emoji}</span>
                  <h3>{food.name}</h3>
                  <p>{food.type}</p>
                  <span className="learn-link">Learn More →</span>
                </button>
              ))}
            </div>

            {filteredFoods.length === 0 && <p>No foods found. Try another search!</p>}

            {selectedFood && (
              <div className="detail-box">
                <button className="close-button" onClick={() => setSelectedFood(null)}>✕</button>
                <span className="food-emoji">{selectedFood.emoji}</span>
                <h2>{selectedFood.name}</h2>
                <p>{selectedFood.benefit}</p>
                <span className="tag">{selectedFood.type}</span>
              </div>
            )}
          </section>
        )}

        {page === "AI Video Studio" && (
          <section className="page-section">
            <div className="page-title">
              <span className="eyebrow">CREATE & IMAGINE</span>
              <h1>AI Video Studio 🎬</h1>
              <p>Create fun educational video ideas for kids!</p>
            </div>

            <div className="studio-card">
              <div className="studio-icon">🎥</div>
              <h2>What would you like to learn today?</h2>
              <p>Enter a topic to create an educational video script idea.</p>

              <input
                className="search-input"
                placeholder="Enter a topic (e.g. Fruits, Healthy Foods)"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />

              <select className="language-select" value={language} onChange={(e) => setLanguage(e.target.value)}>
                {["English", "Kannada", "Hindi", "Tamil", "Telugu", "Japanese", "Korean"].map((lang) => (
                  <option key={lang}>{lang}</option>
                ))}
              </select>

              <button className="primary-button" onClick={generateVideoIdea}>
                ✨ Generate Video Idea
              </button>

              {videoIdea && <div className="generated-content">{videoIdea}</div>}
            </div>
          </section>
        )}

        {page === "Mini Games" && (
          <section className="page-section">
            <div className="page-title">
              <span className="eyebrow">PLAY & LEARN</span>
              <h1>Mini Games 🎮</h1>
              <p>Learn about healthy foods through fun little games!</p>
            </div>

            <div className="feature-grid">
              {games.map((game) => (
                <div className="feature-card game-feature" key={game.name}>
                  <div className="feature-emoji">{game.emoji}</div>
                  <h3>{game.name}</h3>
                  <p>{game.description}</p>
                  <button className="primary-button" onClick={() => {
                    setGameIndex(games.indexOf(game));
                    setQuizAnswer("");
                    setQuizResult("");
                  }}>
                    Play →
                  </button>
                </div>
              ))}
            </div>

            <div className="studio-card">
              <span className="eyebrow">⭐ GAME TIME</span>
              <h2>{games[gameIndex].emoji} {games[gameIndex].name}</h2>
              {gameIndex === 0 ? (
                <>
                  <h3>Which fruit is a good source of energy and potassium?</h3>
                  {["Apple", "Banana", "Carrot"].map((answer) => (
                    <button className="answer-button" key={answer} onClick={() => checkQuiz(answer)}>
                      {answer}
                    </button>
                  ))}
                  {quizResult && <div className="generated-content">{quizResult}</div>}
                </>
              ) : (
                <>
                  <p>{games[gameIndex].description}</p>
                  <p>Challenge: Find three colorful foods you enjoy eating!</p>
                  <button className="primary-button" onClick={() => setGameIndex(0)}>Try Fruit Quiz →</button>
                </>
              )}
            </div>
          </section>
        )}

        {page === "Stories" && (
          <section className="page-section">
            <div className="page-title">
              <span className="eyebrow">READ & IMAGINE</span>
              <h1>Healthy Stories 📚</h1>
              <p>Enjoy magical stories with healthy habits and little lessons!</p>
            </div>

            <div className="story-grid">
              {stories.map((story) => (
                <button className="story-card" key={story.title} onClick={() => setSelectedStory(story)}>
                  <span className="story-emoji">{story.emoji}</span>
                  <h3>{story.title}</h3>
                  <p>A fun little story with a healthy message.</p>
                  <span className="learn-link">Read Story →</span>
                </button>
              ))}
            </div>

            {selectedStory && (
              <div className="detail-box story-detail">
                <button className="close-button" onClick={() => setSelectedStory(null)}>✕</button>
                <span className="story-emoji">{selectedStory.emoji}</span>
                <h2>{selectedStory.title}</h2>
                <p>{selectedStory.text}</p>
                <button className="primary-button" onClick={() => readStory(selectedStory.text)}>🔊 Read Aloud</button>
                <button className="secondary-button" onClick={() => window.speechSynthesis?.cancel()}>Stop</button>
              </div>
            )}

            <div className="studio-card">
              <h2>✨ Create Your Own Story</h2>
              <p>Write a little story about healthy food, nature, or healthy habits.</p>
              <textarea
                className="story-input"
                placeholder="Once upon a time..."
                value={storyText}
                onChange={(e) => setStoryText(e.target.value)}
              />
              <button className="primary-button" onClick={() => readStory(storyText)}>🔊 Read My Story</button>
            </div>
          </section>
        )}

        <footer className="footer">
          <div className="footer-logo">🥗 NutriKids</div>
          <p>Eat Well. Play More. Grow Happy! 🌈</p>
          <span>Learn · Play · Grow</span>
        </footer>
      </main>
    </div>
  );
}
