function App() {
    const {
        board,
        winner,
        winningLine,
        gameOver,
        status,
        scores,
        handleSquareClick,
        resetGame,
    } = useGameState();

    return (
        <div className="game-container">
            <h1>Tic Tac Toe</h1>
            <div className="score-board">
                <span className="score-x">X: {scores.X}</span>
                <span className="score-o">O: {scores.O}</span>
            </div>
            <div className={`status ${status.type}`}>
                {status.message}
            </div>
            <Board
                squares={board}
                onSquareClick={handleSquareClick}
                winningLine={winningLine}
            />
            <button className="restart-btn" onClick={resetGame}>
                Restart Game
            </button>
        </div>
    );
}

