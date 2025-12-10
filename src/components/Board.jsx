import React from "react";
import "../styles/Board.css";
import "../styles/button.css"

function Board({board, onColumnClick, player1Color, player2Color, lastMove}) {

    return (
        <div className="board-wrapper">
            <div className="column-buttons-overlay">
                {[...Array(7)].map((_, colIndex) => (
                    <button
                        key={colIndex}
                        className="column-button"
                        onClick={() => onColumnClick(colIndex)}
                    ></button>
                ))}
            </div>


            <div className="board">
                {board.map((row, r) =>
                    row.map((cell, c) => {
                        let className = "hole";
                        let diskColor = 'white';

                        if (cell === 1) {
                            diskColor = player1Color;
                        } else if (cell === 2) {
                            diskColor = player2Color;
                        }

                        if(diskColor!== 'white'){
                            className += ' filled';
                            if((lastMove && lastMove.row === r && lastMove.col === c)) {
                                className += ' falling';
                            }
                        }

                        return (
                            <div
                                key={r + "-" + c}
                                className={className}
                                style={{
                                    backgroundColor: diskColor
                                }}
                            ></div>
                        );
                    })
                )}

            </div>
        </div>
    );
}


export default Board




