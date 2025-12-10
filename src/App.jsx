import {useState} from 'react';
import Board from "./components/Board.jsx";
import {checkWin, findEmptyRow, insertDisk} from "./logic/gameLogic.jsx";
import {useEffect} from "react";
import Confetti from "react-confetti";
import BotAI from "./logic/BotAI.jsx"


import './App.css'

function App() {
    const emptyMatrix = [
        [0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0]
    ]

    const [board, setBoard] = useState(emptyMatrix);
    const [currentPlayer, setCurrentPlayer] = useState(1);
    const [movesCount, setMovesCount] = useState(0);
    const [winner, setWinner] = useState(null);
    const [player1Color, setPlayer1Color] = useState("#ff0000");
    const [player2Color, setPlayer2Color] = useState("#ffff00");
    const [timer, setTimer] = useState(10);
    const [lastMove, setLastMove] = useState(null);
    const [playWithBot, setPlayWithBot] = useState(false);

    function getBotMove(board, player) {
        return BotAI.getBestMove(board, player, findEmptyRow);
    }

    function handleColumnClick(colIndex) {
        if (winner !== null) {
            return;
        }

        const row = findEmptyRow(board, colIndex);
        if (row === -1) {
            return;
        }

        const newBoard = insertDisk(board, row, colIndex, currentPlayer);
        setBoard(newBoard);//עדכון לוח

        setLastMove({row: row, col: colIndex});

        const newMovesCount = movesCount + 1;//כמות מהלכים
        setMovesCount(newMovesCount)


        //board, player, movesCount
        if (checkWin(newBoard, currentPlayer, newMovesCount)) {
            setWinner(currentPlayer)
            return;
        }
        setCurrentPlayer(currentPlayer === 1 ? 2 : 1);
        //func -> count10seconds(currentPlayer)

    }

    function restartGame() {
        setBoard(emptyMatrix);
        setCurrentPlayer(1);
        setMovesCount(0);
        setWinner(null);
        setTimer(10);
        setLastMove(null);
    }

    useEffect(() => {
        if (!playWithBot) return;
        if (winner !== null) return;
        if (currentPlayer !== 2) return;
        if (movesCount === 0) return;

        setTimeout(() => {
            const botCol = getBotMove(board, 2);
            handleColumnClick(botCol);
        }, 500);
    }, [currentPlayer, playWithBot, movesCount, board, winner]);

<<<<<<< HEAD
    useEffect(() => {


        if (winner !== null) {
            return;
        }

=======

    useEffect(() => {
        if (winner !== null) {
            return;
        }
>>>>>>> 49c2eefbe106da2be2b25c2f9a1849e3a5d7662d
        if (movesCount === 0) {
            return;
        }

<<<<<<< HEAD
=======
        setTimer(10);


>>>>>>> 49c2eefbe106da2be2b25c2f9a1849e3a5d7662d
        const interval = setInterval(() => {
            setTimer(prev => {
                if (prev === 1) {
                    setCurrentPlayer(p => (p === 1 ? 2 : 1));
                    return 10;
                }
                return prev - 1;
<<<<<<< HEAD
=======

>>>>>>> 49c2eefbe106da2be2b25c2f9a1849e3a5d7662d
            });

        }, 1000);

        return () => clearInterval(interval);
<<<<<<< HEAD
    }, [currentPlayer, movesCount, winner]);
=======
    }, [currentPlayer, winner]);
>>>>>>> 49c2eefbe106da2be2b25c2f9a1849e3a5d7662d


    return (
        <div>
            <button className="restart-btn" onClick={restartGame}>
                Restart 🔄
            </button>

            <div>
                <button className="bot-toggle"
                        onClick={() => setPlayWithBot(p => !p)}
                        disabled={movesCount > 0}>
                    {playWithBot ? "Play vs Player" : "Play vs Bot 🤖"}

                </button>
            </div>
            <div className="timer">
                {timer}
            </div>

            <div>
                <h3>Choose colors for players</h3>

                <label>Player 1 color:</label>
                <input
                    type="color"
                    value={player1Color}
                    disabled={movesCount > 0}
                    onChange={(e) => {
                        const newColor = e.target.value;
                        if (newColor === player2Color) {
                            alert("תבחר צבע אחר");
                            return;
                        }
                        setPlayer1Color(newColor)
                    }}
                />

<<<<<<< HEAD
                <label>Player 2 color:</label>
=======
                <label>Player 2 color: </label>
>>>>>>> 49c2eefbe106da2be2b25c2f9a1849e3a5d7662d
                <input
                    type="color"
                    value={player2Color}
                    disabled={movesCount > 0}
                    onChange={(e) => {
                        const newColor = e.target.value;
                        if (newColor === player1Color) {
<<<<<<< HEAD
                            alert("תבחר צבע אחר")
=======
                            alert("תבחר צבע אחר");
>>>>>>> 49c2eefbe106da2be2b25c2f9a1849e3a5d7662d
                            return;
                        }
                        setPlayer2Color(newColor);
                    }}
                />
            </div>


            {
                currentPlayer === 1 ?
                    (<div><h2> Player 1 </h2></div>) : (<div><h2> Player 2 </h2></div>)
            }

            <Board board={board}
                   onColumnClick={handleColumnClick}
                   player1Color={player1Color}
                   player2Color={player2Color}
                   lastMove={lastMove}
            />


            {winner && (
                <div className="winner">
                    winner: Player {winner}! 🎉
                </div>
            )}
            {winner && (
                <Confetti numberOfPieces={500} gravity={0.2}/>
            )}


        </div>
    )
}


export default App

