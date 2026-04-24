const { useState, useCallback } = React;

function useGameState() {
    const [board, setBoard] = useState(Array(9).fill(null));
    const [currentPlayer, setCurrentPlayer] = useState('X');
    const [scores, setScores] = useState({ X: 0, O: 0 });

    const { winner, line } = calculateWinner(board);
    const boardFull = isBoardFull(board);
    const gameOver = winner !== null || boardFull;

    const handleSquareClick = useCallback((index) => {
        if (board[index] || gameOver) return;

        const newBoard = [...board];
        newBoard[index] = currentPlayer;
        setBoard(newBoard);

        const result = calculateWinner(newBoard);
        if (result.winner) {
            setScores((prev) => ({
                ...prev,
                [result.winner]: prev[result.winner] + 1,
            }));
        }

        setCurrentPlayer((prev) => (prev === 'X' ? 'O' : 'X'));
    }, [board, currentPlayer, gameOver]);

    const resetGame = useCallback(() => {
        setBoard(Array(9).fill(null));
        setCurrentPlayer('X');
    }, []);

    const status = getStatus(board, currentPlayer);

    return {
        board,
        currentPlayer,
        winner,
        winningLine: line,
        gameOver,
        status,
        scores,
        handleSquareClick,
        resetGame,
    };
}

