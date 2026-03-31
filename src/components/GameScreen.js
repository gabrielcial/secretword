import "./GameScreen.css";

const GameScreen = ({ verifyLetter }) => {
    return (
        <div className="game">
            <h1>Secret Word</h1>
            <p>Clique no botão abaixo para começar a jogar</p>
            <button onClick={verifyLetter}>End Game</button>
        </div>
    )
};

export default GameScreen;