import './App.css';
import StartScreen from './components/StartScreen';
import GameScreen from './components/GameScreen';
import EndScreen from './components/EndScreen';

import { useCallback, useEffect, useState } from 'react';

import { wordsList } from './data/words';

const Stages = [
  { id: 1, name: "start" },
  { id: 2, name: "game" },
  { id: 3, name: "end" }
];


function App() {
  const [gameStage, setGameStage] = useState(Stages[0].name);
  const [words] = useState(wordsList);
  
  // Start the secret word game
  const startGame = () => {
    setGameStage(Stages[1].name)
  };

  // Process the secret word
  const verifyLetter = () => {
    setGameStage(Stages[2].name)
  };

  // Restarts the game
  const restartGame = () => {
    setGameStage(Stages[0].name)
  };



  return (
    <div className="App">

      {gameStage === 'start' && <StartScreen startGame={startGame} />}
      {gameStage === 'game' && <GameScreen verifyLetter={verifyLetter} />}
      {gameStage === 'end' && <EndScreen restartGame={restartGame} />}

    </div>
  );
}

export default App;
