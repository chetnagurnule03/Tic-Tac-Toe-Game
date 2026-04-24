function Board({ squares, onSquareClick, winningLine }) {
    return (
        <div className="board">
            {squares.map((value, index) => (
                <Square
                    key={index}
                    value={value}
                    onClick={() => onSquareClick(index)}
                    isWinningSquare={winningLine ? winningLine.includes(index) : false}
                />
            ))}
        </div>
    );
}

