import { useState } from "react";

<link href="https://fonts.googleapis.com/css2?family=Bangers&family=Nunito:wght@700;900&display=swap" rel="stylesheet"></link>

function App() {
  const [playerCount, setPlayerCount] = useState(null);
  const [names, setNames] = useState([]);
  const [nameInput, setNameInput] = useState("");
  const [currentTurn, setCurrentTurn] = useState(0);
  const [choices, setChoices] = useState({});
  const [activePlayers, setActivePlayers] = useState([]);

  const addName = () => {
    if (nameInput.trim() === "") return;
     if (names.includes(nameInput.trim())) {
    alert(`"${nameInput}" est déjà pris ! Choisis un autre nom.`);
    return;
  }

    const updatedNames = [...names, nameInput];
    setNames(updatedNames);
    setNameInput("");
    if (updatedNames.length === playerCount) {
      setActivePlayers(updatedNames);
    }
  };

  const pickChoice = (choice) => {
    const newChoices = { ...choices, [activePlayers[currentTurn]]: choice };
    setChoices(newChoices);
    setCurrentTurn(currentTurn + 1);
  };

  const getWinner = (choices) => {
    const allChoices = Object.values(choices);
    if (allChoices.every(c => c === allChoices[0])) return "draw";
    if (allChoices.includes("Rock") && allChoices.includes("Scissors") && !allChoices.includes("Paper"))
      return activePlayers.filter(name => choices[name] === "Rock");
    if (allChoices.includes("Paper") && allChoices.includes("Rock") && !allChoices.includes("Scissors"))
      return activePlayers.filter(name => choices[name] === "Paper");
    if (allChoices.includes("Scissors") && allChoices.includes("Paper") && !allChoices.includes("Rock"))
      return activePlayers.filter(name => choices[name] === "Scissors");
    return "draw";
  };

  const rejouer = () => {
    setActivePlayers(names);
    setChoices({});
    setCurrentTurn(0);
  };

  const retourDebut = () => {
    setPlayerCount(null);
    setNames([]);
    setNameInput("");
    setActivePlayers([]);
    setChoices({});
    setCurrentTurn(0);
  };

  const containerStyle = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "100vh",
  textAlign: "center",
  fontFamily: "'Nunito', sans-serif",
  background: "linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)",
  color: "#fff",
  padding: "20px",
};

const titleStyle = {
  fontFamily: "'Bangers', cursive",
  fontSize: "4rem",
  letterSpacing: "4px",
  margin: "0 0 10px 0",
  background: "linear-gradient(90deg, #ff6b6b, #ffd93d, #6bcb77, #4d96ff)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  textShadow: "none",
};

const cardStyle = {
  background: "rgba(255,255,255,0.07)",
  borderRadius: "20px",
  padding: "32px 40px",
  border: "1px solid rgba(255,255,255,0.1)",
  backdropFilter: "blur(10px)",
};

const buttonStyle = {
  margin: "8px",
  padding: "12px 28px",
  fontSize: "1.1rem",
  fontFamily: "'Nunito', sans-serif",
  fontWeight: "900",
  cursor: "pointer",
  borderRadius: "50px",
  border: "none",
  background: "linear-gradient(135deg, #ff6b6b, #ffd93d)",
  color: "#1a1a2e",
  transition: "transform 0.2s",
  boxShadow: "0 4px 15px rgba(255,107,107,0.4)",
};

const inputStyle = {
  padding: "10px 18px",
  fontSize: "1rem",
  fontFamily: "'Nunito', sans-serif",
  fontWeight: "700",
  borderRadius: "50px",
  border: "2px solid #ffd93d",
  background: "rgba(255,255,255,0.1)",
  color: "#fff",
  marginRight: "8px",
  outline: "none",
};

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Rock Paper Scissors</h1>

      {/* Screen 1 - Pick player count */}
      {playerCount === null && (
        <div style={cardStyle}>
          
          <h2>How many players?</h2>
          <button style={buttonStyle} onClick={() => setPlayerCount(2)}>2 Players</button>
          <button style={buttonStyle} onClick={() => setPlayerCount(3)}>3 Players</button>
          <button style={buttonStyle} onClick={() => setPlayerCount(4)}>4 Players</button>
        </div>
      )}

      {/* Screen 2 - Enter names */}
      {playerCount !== null && names.length < playerCount && (
        <div>
          <h2>Player {names.length + 1}, enter your name:</h2>
          <input
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") addName(); }}
            placeholder="Your name..."
            style={{ padding: "8px", fontSize: "1rem", marginRight: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
          />
          <button style={buttonStyle} onClick={addName}>Next</button>
          <p>Players added: {names.join(", ")}</p>
        </div>
      )}

      {/* Screen 3 - Each player picks */}
      {playerCount !== null && names.length === playerCount && currentTurn < activePlayers.length && (
        <div>
          <h2>{activePlayers[currentTurn]}, pick your choice!</h2>
          <button style={buttonStyle} onClick={() => pickChoice("Rock")}> Rock</button>
          <button style={buttonStyle} onClick={() => pickChoice("Paper")}> Paper</button>
          <button style={buttonStyle} onClick={() => pickChoice("Scissors")}> Scissors</button>
        </div>
      )}

      {/* Screen 4 - Results */}
      {playerCount !== null && names.length === playerCount && currentTurn === activePlayers.length && (
        <div>
          <h2>Everyone has picked!</h2>
          {activePlayers.map((name, index) => (
            <p key={index}>{name} chose: {choices[name]}</p>
          ))}

          {(() => {
            const result = getWinner(choices);

            if (result === "draw") {
              return (
                <div>
                  <h2> Égalité entre {activePlayers.join(", ")} !</h2>
                  <button style={buttonStyle} onClick={() => {
                    setChoices({});
                    setCurrentTurn(0);
                  }}>Continuer </button>
                </div>
              );
            }

            if (result.length === 1) {
              return (
                <div>
                  <h2>🏆 {result[0]} a gagné !</h2>
                  <button style={buttonStyle} onClick={rejouer}>Rejouer </button>
                  <button style={buttonStyle} onClick={retourDebut}>Retour au début 🏠</button>
                </div>
              );
            }

            return (
              <div>
                <h2>⚔️ {result.join(", ")} continuent !</h2>
                <button style={buttonStyle} onClick={() => {
                  setActivePlayers(result);
                  setChoices({});
                  setCurrentTurn(0);
                }}>Continuer </button>
              </div>
            );
          })()}
        </div>
      )}

    </div>
  );
}

export default App;