
import React, { useState, useEffect } from "react";
import "./AIVideoStudio.css";

export default function AIVideoStudio() {
  const [topic, setTopic] = useState("Fruits");
  const [language, setLanguage] = useState("English");
  const [playing, setPlaying] = useState(false);
  const [scene, setScene] = useState(0);

  const scenes = [
    { emoji: "🍎🍌🍓", title: "Welcome to NutriKids!", text: "Let's explore the magical world of healthy fruits!" },
    { emoji: "🍎", title: "Meet the Apple!", text: "Apples contain fiber that helps keep our tummy happy." },
    { emoji: "🍌", title: "Banana Power!", text: "Bananas provide energy for playing and learning." },
    { emoji: "🍓", title: "Strawberry Fun!", text: "Strawberries contain vitamin C, which supports our health." },
    { emoji: "🥝", title: "Kiwi Adventure!", text: "Kiwi fruits are full of nutrients and fiber." },
    { emoji: "🌈", title: "Healthy Challenge!", text: "Can you try a new fruit today? Eat well, play more, grow happy!" }
  ];

  const [customScenes, setCustomScenes] = useState(scenes);

  useEffect(() => {
    if (playing) {
      const timer = setInterval(() => {
        setScene((prev) => {
          if (prev >= customScenes.length - 1) {
            setPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 5000);

      return () => clearInterval(timer);
    }
  }, [playing, customScenes.length]);

  function generateVideo() {
    const t = topic.toLowerCase();

    let newScenes;

    if (t.includes("vegetable")) {
      newScenes = [
        { emoji: "🥕🥦🌽", title: "Vegetable Adventure!", text: "Welcome to the colorful world of vegetables!" },
        { emoji: "🥕", title: "Carrot Power!", text: "Carrots contain beta-carotene, which our body uses to make vitamin A." },
        { emoji: "🥦", title: "Broccoli Fun!", text: "Broccoli contains vitamins and fiber." },
        { emoji: "🌽", title: "Meet Corn!", text: "Corn gives our body energy." },
        { emoji: "🥗", title: "Healthy Challenge!", text: "Try adding different vegetables to your meals!" }
      ];
    } else if (t.includes("water")) {
      newScenes = [
        { emoji: "💧🌊", title: "Water Adventure!", text: "Water helps our body stay hydrated." },
        { emoji: "🚰", title: "Drink Water!", text: "Our body needs water every day." },
        { emoji: "🏃", title: "Stay Active!", text: "Drink water when you feel thirsty, especially during activity." },
        { emoji: "🌈", title: "Healthy Challenge!", text: "Remember to drink water throughout your day!" }
      ];
    } else {
      newScenes = scenes.map((s) => ({
        ...s,
        title: s.title.replace("Fruits", topic),
        text: s.text
      }));
    }

    setCustomScenes(newScenes);
    setScene(0);
    setPlaying(false);
  }

  function speak() {
    if (!("speechSynthesis" in window)) {
      alert("Speech is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();

    const current = customScenes[scene];
    const speech = new SpeechSynthesisUtterance(
      current.title + ". " + current.text
    );

    const languageCodes = {
      English: "en-US",
      Hindi: "hi-IN",
      Kannada: "kn-IN",
      Japanese: "ja-JP",
      Korean: "ko-KR"
    };

    speech.lang = languageCodes[language] || "en-US";
    window.speechSynthesis.speak(speech);
  }

  return (
    <div className="video-studio">
      <h1>🎬 AI Video Studio</h1>
      <p>Learn healthy habits through fun animated stories!</p>

      <div className="video-controls">
        <input
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter a topic"
        />

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option>English</option>
          <option>Hindi</option>
          <option>Kannada</option>
          <option>Japanese</option>
          <option>Korean</option>
        </select>

        <button onClick={generateVideo}>
          ✨ Generate Video
        </button>
      </div>

      <div className="animated-video">
        <div className="video-emoji">{customScenes[scene].emoji}</div>

        <h2>{customScenes[scene].title}</h2>

        <p>{customScenes[scene].text}</p>

        <div className="video-progress">
          {customScenes.map((_, i) => (
            <span
              key={i}
              className={i === scene ? "active" : ""}
            />
          ))}
        </div>
      </div>

      <div className="video-buttons">
        <button onClick={() => setPlaying(!playing)}>
          {playing ? "⏸ Pause" : "▶ Play Video"}
        </button>

        <button onClick={speak}>
          🔊 Read Aloud
        </button>

        <button
          onClick={() => {
            setScene(0);
            setPlaying(false);
          }}
        >
          🔄 Restart
        </button>

        <button
          onClick={() =>
            setScene((scene + 1) % customScenes.length)
          }
        >
          ⏭ Next Scene
        </button>
      </div>
    </div>
  );
}
