import { useState } from "react";

function App() {
  const [mood, setMood] = useState("😊 Happy");

  const moods = [
    { name: "😊 Happy", color: "#fff8dc" },
    { name: "😢 Sad", color: "#d6eaf8" },
    { name: "😡 Angry", color: "#fadbd8" },
    { name: "🤩 Excited", color: "#d5f5e3" }
  ];

  const currentMood = moods.find(m => m.name === mood);

  return (
    <div
      className="container"
      style={{ backgroundColor: currentMood.color }}
    >
      <h1>Mood Selector</h1>

      <div className="buttons">
        {moods.map((m, index) => (
          <button key={index} onClick={() => setMood(m.name)}>
            {m.name}
          </button>
        ))}
      </div>

      <h2>Current Mood: {mood}</h2>
    </div>
  );
}

export default App;