import { useState } from "react";
import "./App.css";

function App() {
  // Choices with emoji
  const choices = [
    { name: "rock", icon: "🪨" },
    { name: "paper", icon: "📄" },
    { name: "scissors", icon: "✂️" }
  ];

  // State variables
  const [userChoice, setUserChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState("");
  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);
  const [draws, setDraws] = useState(0);
  const [history, setHistory] = useState([]);

  // Play game
  const playGame = (choiceName) => {
    const computer = choices[Math.floor(Math.random() * choices.length)].name;
    setUserChoice(choiceName);
    setComputerChoice(computer);
    checkWinner(choiceName, computer);
  };

  // Check winner and update score
  const checkWinner = (user, computer) => {
    let outcome = "";
    if (user === computer) {
      outcome = "Draw 🤝";
      setDraws(draws + 1);
    } else if (
      (user === "rock" && computer === "scissors") ||
      (user === "paper" && computer === "rock") ||
      (user === "scissors" && computer === "paper")
    ) {
      outcome = "Win 🎉";
      setWins(wins + 1);
    } else {
      outcome = "Lose 😢";
      setLosses(losses + 1);
    }

    setResult(outcome);
    setHistory(prev => [
      { user, computer, outcome },
      ...prev.slice(0, 4) // keep last 5 games
    ]);
  };

  // Reset game
  const resetGame = () => {
    setUserChoice(null);
    setComputerChoice(null);
    setResult("");
    setWins(0);
    setLosses(0);
    setDraws(0);
    setHistory([]);
  };

  return (
    <div className="App">
      <h1>🪨📄✂️ Rock Paper Scissors</h1>

      <div className="buttons">
        {choices.map((choice) => (
          <button key={choice.name} onClick={() => playGame(choice.name)}>
            {choice.icon} {choice.name.toUpperCase()}
          </button>
        ))}
      </div>

      {userChoice && (
        <div className="results">
          <p>
            You chose: <b>{choices.find(c => c.name === userChoice)?.icon} {userChoice}</b>
          </p>
          <p>
            Computer chose: <b>{choices.find(c => c.name === computerChoice)?.icon} {computerChoice}</b>
          </p>
          <h2>{result}</h2>
        </div>
      )}

      <div className="scoreboard">
        <h3>Scoreboard</h3>
        <p>Wins: {wins}</p>
        <p>Losses: {losses}</p>
        <p>Draws: {draws}</p>
      </div>

      {history.length > 0 && (
        <div className="history">
          <h3>Last 5 Games</h3>
          <ul>
            {history.map((game, index) => (
              <li key={index}>
                You: {choices.find(c => c.name === game.user)?.icon} {game.user} | 
                Computer: {choices.find(c => c.name === game.computer)?.icon} {game.computer} → {game.outcome}
              </li>
            ))}
          </ul>
        </div>
      )}

      <button className="reset-button" onClick={resetGame}>
        🔄 Reset Game
      </button>
    </div>
  );
}

export default App;
