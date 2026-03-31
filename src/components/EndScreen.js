import "./EndScreen.css";

const EndScreen = ({ restartGame }) => {
    return (
        <div className="end">
            <h1>Secret Word</h1>
            <p>Clique no botão abaixo para começar a jogar</p>
            <button onClick={restartGame}>Restart</button>
        </div>
    )
};

export default EndScreen;