import React, { useState } from 'react';
import './TicTacToe.css';
import circle_icon from '../../Assets/circle.png';
import cross_icon from '../../Assets/cross.png';

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);
  const [winner, setWinner] = useState(null);

  const [playerX, setPlayerX] = useState("Player 1");
  const [playerO, setPlayerO] = useState("Player 2");
  const [gameStarted, setGameStarted] = useState(false);

  const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];

  const checkWinner = (newBoard) => {
    for (let pattern of winPatterns) {
      const [a, b, c] = pattern;
      if (newBoard[a] && newBoard[a] === newBoard[b] && newBoard[a] === newBoard[c]) {
        return newBoard[a];
      }
    }
    return null;
  };

  const handleClick = (index) => {
    if (!gameStarted || board[index] || winner) return;
    const newBoard = [...board];
    newBoard[index] = isXTurn ? 'X' : 'O';
    setBoard(newBoard);

    const win = checkWinner(newBoard);
    if (win) {
      setWinner(win);
    } else {
      setIsXTurn(!isXTurn);
    }
  };

  const handleReset = () => {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
    setWinner(null);
    setGameStarted(false);
  };

  const startGame = () => {
    if (playerX.trim() === "" || playerO.trim() === "") {
      alert("Both players must enter their names!");
      return;
    }
    setGameStarted(true);
  };

  return (
    <div className="container">
      <h1 className="title">
        Welcome To <span>Tic Tac Toe</span> Game
      </h1>

      {!gameStarted ? (
        <div className="player-setup">
          <input
            type="text"
            placeholder="Enter Player 1 Name (X)"
            value={playerX}
            onChange={(e) => setPlayerX(e.target.value)}
          />
          <input
            type="text"
            placeholder="Enter Player 2 Name (O)"
            value={playerO}
            onChange={(e) => setPlayerO(e.target.value)}
          />
          <button className="start-btn" onClick={startGame}>Start Game</button>
        </div>
      ) : (
        <>
          <h2 className="turn">
            {winner
              ? `🎉 Congratulations! ${
                  winner === 'X' ? playerX : playerO
                } wins!`
              : `👉 Turn: ${isXTurn ? playerX + " (X)" : playerO + " (O)"}`}
          </h2>

          <div className="board">
            {board.map((cell, index) => (
              <div
                key={index}
                className="box"
                onClick={() => handleClick(index)}
              >
                {cell === 'X' && <img src={cross_icon} alt="X" />}
                {cell === 'O' && <img src={circle_icon} alt="O" />}
              </div>
            ))}
          </div>

          <button className="reset" onClick={handleReset}>
            Reset
          </button>
        </>
      )}
    </div>
  );
};

export default TicTacToe;
