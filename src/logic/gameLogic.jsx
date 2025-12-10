export function findEmptyRow(board, colIndex) { //למצוא גובה שאפשר להכניס דיסקית
    for (let i = board.length - 1; i >= 0; i--) {
        if (board[i][colIndex] === 0) {
            return i;

        }
    }
    return -1;
}

export function insertDisk(board, row, colIndex, player) {
    const newBoard = board.map(row => [...row]); //ליצור עותק של הלוח
    newBoard[row][colIndex] = player;
    return newBoard;
}

//אורך
export function vilidateVertical(board, player) {
    for (let i = 0; i < board.length - 3; i++) {
        for (let j = 0; j < board[0].length; j++) {
            if (board[i][j] === player &&
                board[i + 1][j] === player &&
                board[i + 2][j] === player &&
                board[i + 3][j] === player) {
                return true;
            }
        }
    }
    return false
}

//רוחב
export function checkRowWin(board, player) {
    for (let i = 0; i < board.length; i++) {
        for (let j = 0; j < board[0].length - 3; j++) {
            if (board[i][j] === player &&
                board[i][j + 1] === player &&
                board[i][j + 2] === player &&
                board[i][j + 3] === player) {
                return true;
            }
        }
    }
    return false
}

//אלכסון כלפי מטה
export function checkDiagonalDown(board, player) {
    for (let i = 0; i < board.length - 3; i++) {
        for (let j = 0; j < board[i].length - 3; j++) {
            if (board[i][j] === player &&
                board[i + 1][j + 1] === player &&
                board[i + 2][j + 2] === player &&
                board[i + 3][j + 3] === player) {
                return true;

            }
        }
    }
    return false;
}

//אלכסון כלפי מעלה
export function checkDiagonalUp(board, player) {
    for (let i = 0; i < board.length - 3; i++) {
        for (let j = 3; j < board[0].length; j++) {
            if (board[i][j] === player &&
                board[i + 1][j - 1] === player &&
                board[i + 2][j - 2] === player &&
                board[i + 3][j - 3] === player) {
                return true;

            }
        }
    }
    return false;
}

export function checkWin(board, player, movesCount) {
    if (movesCount < 7) {
        return false;
    }
    return (
        vilidateVertical(board, player) ||
        checkRowWin(board, player) ||
        checkDiagonalDown(board, player) ||
        checkDiagonalUp(board, player)

    )

}


