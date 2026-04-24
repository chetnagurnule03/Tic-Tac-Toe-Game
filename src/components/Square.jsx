function Square({ value, onClick, isWinningSquare }) {
    return (
        <button
            className={`square ${value ? value.toLowerCase() : ''} ${isWinningSquare ? 'winning' : ''}`}
            onClick={onClick}
            disabled={!!value}
            aria-label={value ? `Square with ${value}` : 'Empty square'}
        >
            {value}
        </button>
    );
}

