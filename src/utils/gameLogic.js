const WINNING_COMBINATIONS = [
    [0, 1, 2], // Top row
    [3, 4, 5], // Middle row
    [6, 7, 8], // Bottom row
    [0, 3, 6], // Left column
    [1, 4, 7], // Middle column
    [2, 5, 8], // Right column
    [0, 4, 8], // Main diagonal
    [2, 4, 6], // Anti-diagonal
];

function calculateWinner(board) {
    for (const [a, b, c] of WINNING_COMBINATIONS) {
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return {
                winner: board[a],
                line: [a, b, c],
            };
        }
    }
    return { winner: null, line: null };
}

function isBoardFull(board) {
    return board.every((square) => square !== null);
}

function getStatus(board, currentPlayer) {
    const { winner } = calculateWinner(board);
    if (winner) {
        return { type: `winner-${winner.toLowerCase()}`, message: `Player ${winner} Wins!` };
    }
    if (isBoardFull(board)) {
        return { type: 'draw', message: "It's a Draw!" };
    }
    return { type: `turn-${currentPlayer.toLowerCase()}`, message: `Player ${currentPlayer}'s Turn` };
}

