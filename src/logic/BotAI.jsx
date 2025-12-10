
export default class BotAI {

    // עמודות חוקיות
    static getValidLocations(board) {
        let valid = [];
        for (let col = 0; col < 7; col++) {
            if (board[0][col] === 0) valid.push(col);
        }
        return valid;
    }

    // האם יש ניצחון על הלוח
    static checkWinBoard(board, player) {
        // אופקי
        for (let r = 0; r < 6; r++) {
            for (let c = 0; c < 4; c++) {
                if (
                    board[r][c] === player &&
                    board[r][c+1] === player &&
                    board[r][c+2] === player &&
                    board[r][c+3] === player
                ) return true;
            }
        }

        // אנכי
        for (let c = 0; c < 7; c++) {
            for (let r = 0; r < 3; r++) {
                if (
                    board[r][c] === player &&
                    board[r+1][c] === player &&
                    board[r+2][c] === player &&
                    board[r+3][c] === player
                ) return true;
            }
        }

        // אלכסון יורד
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 4; c++) {
                if (
                    board[r][c] === player &&
                    board[r+1][c+1] === player &&
                    board[r+2][c+2] === player &&
                    board[r+3][c+3] === player
                ) return true;
            }
        }

        // אלכסון עולה
        for (let r = 3; r < 6; r++) {
            for (let c = 0; c < 4; c++) {
                if (
                    board[r][c] === player &&
                    board[r-1][c+1] === player &&
                    board[r-2][c+2] === player &&
                    board[r-3][c+3] === player
                ) return true;
            }
        }

        return false;
    }

    // ניקוד מקצועי לכל window
    static evaluateWindow(windowArr, player) {
        const opp = player === 1 ? 2 : 1;

        let score = 0;
        let my = windowArr.filter(v => v === player).length;
        let empty = windowArr.filter(v => v === 0).length;
        let oppPieces = windowArr.filter(v => v === opp).length;

        if (my === 4) score += 1000000;
        else if (my === 3 && empty === 1) score += 8000;
        else if (my === 2 && empty === 2) score += 100;

        if (oppPieces === 3 && empty === 1) score -= 9000;

        return score;
    }

    // ניקוד מלא ללוח (עם אלכסונים!)
    static scorePosition(board, player) {
        let score = 0;

        // בונוס למרכז
        for (let r = 0; r < 6; r++) {
            if (board[r][3] === player) score += 6;
        }

        // אופקי
        for (let r = 0; r < 6; r++) {
            for (let c = 0; c < 4; c++) {
                let win = [
                    board[r][c],
                    board[r][c+1],
                    board[r][c+2],
                    board[r][c+3],
                ];
                score += BotAI.evaluateWindow(win, player);
            }
        }

        // אנכי
        for (let c = 0; c < 7; c++) {
            for (let r = 0; r < 3; r++) {
                let win = [
                    board[r][c],
                    board[r+1][c],
                    board[r+2][c],
                    board[r+3][c],
                ];
                score += BotAI.evaluateWindow(win, player);
            }
        }

        // אלכסון יורד
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 4; c++) {
                let win = [
                    board[r][c],
                    board[r+1][c+1],
                    board[r+2][c+2],
                    board[r+3][c+3],
                ];
                score += BotAI.evaluateWindow(win, player);
            }
        }

        // אלכסון עולה
        for (let r = 3; r < 6; r++) {
            for (let c = 0; c < 4; c++) {
                let win = [
                    board[r][c],
                    board[r-1][c+1],
                    board[r-2][c+2],
                    board[r-3][c+3],
                ];
                score += BotAI.evaluateWindow(win, player);
            }
        }

        return score;
    }

    // העתקה
    static copyBoard(board) {
        return board.map(row => [...row]);
    }

    // מינימקס חכם עם זיהוי ניצחונות
    static minimax(board, depth, alpha, beta, maximizing, bot, findEmptyRow) {

        const human = bot === 1 ? 2 : 1;

        // ניצחון מיידי → החזר ניקוד מקסימלי
        if (BotAI.checkWinBoard(board, bot)) return { score: 999999 };
        if (BotAI.checkWinBoard(board, human)) return { score: -999999 };

        if (depth === 0) return { score: BotAI.scorePosition(board, bot) };

        let valid = BotAI.getValidLocations(board);

        if (valid.length === 0) return { score: 0 };

        // מקסימום (הבוט)
        if (maximizing) {
            let maxEval = -Infinity;
            let bestCol = valid[0];

            for (let col of valid) {
                let row = findEmptyRow(board, col);
                let temp = BotAI.copyBoard(board);
                temp[row][col] = bot;

                let evalScore = BotAI.minimax(temp, depth - 1, alpha, beta, false, bot, findEmptyRow).score;

                if (evalScore > maxEval) {
                    maxEval = evalScore;
                    bestCol = col;
                }

                alpha = Math.max(alpha, evalScore);
                if (alpha >= beta) break;
            }

            return { col: bestCol, score: maxEval };
        }

        // מינימום (השחקן)
        else {
            let minEval = Infinity;
            let bestCol = valid[0];

            for (let col of valid) {
                let row = findEmptyRow(board, col);
                let temp = BotAI.copyBoard(board);
                temp[row][col] = human;

                let evalScore = BotAI.minimax(temp, depth - 1, alpha, beta, true, bot, findEmptyRow).score;

                if (evalScore < minEval) {
                    minEval = evalScore;
                    bestCol = col;
                }

                beta = Math.min(beta, evalScore);
                if (alpha >= beta) break;
            }

            return { col: bestCol, score: minEval };
        }
    }

    // עומק 7 → חזק מאוד. אפשר לעדכן ל־8 אם המחשב שלך עומד בזה
    static getBestMove(board, player, findEmptyRow) {
        let result = BotAI.minimax(board, 7, -Infinity, Infinity, true, player, findEmptyRow);
        return result.col;
    }
}
