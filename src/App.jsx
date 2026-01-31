import React, { useState } from 'react';
import './App.css';

function App() {
  // Состояние игры
  const [secretNumber, setSecretNumber] = useState(null);
  const [guess, setGuess] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [message, setMessage] = useState('Добро пожаловать! Нажмите "Начать игру", чтобы начать.');
  const [gameOver, setGameOver] = useState(false);

  // Генерация случайного числа
  const startGame = () => {
    const randomNum = Math.floor(Math.random() * 100) + 1;
    setSecretNumber(randomNum);
    setGuess('');
    setAttempts(0);
    setMessage('Угадайте число от 1 до 100!');
    setGameOver(false);
  };

  // Обработка ввода пользователя
  const handleGuess = () => {
    if (gameOver) return;

    const userGuess = parseInt(guess);
    
    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
      setMessage('Введите число от 1 до 100!');
      return;
    }

    setAttempts(attempts + 1);

    if (userGuess === secretNumber) {
      setMessage(`Победа! Вы угадали число ${secretNumber} за ${attempts + 1} попыток.`);
      setGameOver(true);
    } else if (userGuess < secretNumber) {
      setMessage('Слишком мало! Попробуйте больше.');
    } else {
      setMessage('Слишком много! Попробуйте меньше.');
    }
  };

  return (
    <div className="app">
      <h1>Угадай число!</h1>
      
      <div className="game-container">
        <p className="message">{message}</p>
        
        {!gameOver && (
          <div className="input-group">
            <input
              type="number"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              placeholder="Ваше число"
              disabled={!secretNumber}
            />
            <button onClick={handleGuess}>Проверить</button>
          </div>
        )}
        
        <button onClick={startGame}>
          {secretNumber ? 'Начать заново' : 'Начать игру'}
        </button>
        
        {secretNumber && !gameOver && (
          <p className="attempts">Попытки: {attempts}</p>
        )}
      </div>
    </div>
  );
}

export default App;
