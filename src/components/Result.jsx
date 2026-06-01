function Result({ score, total, onRestart }) {
  return (
    <div className="result">
      <h1>🎉 Quiz Completed</h1>
      <h2>
        Score: {score} / {total}
      </h2>

      <button onClick={onRestart}>
        Restart Quiz
      </button>
    </div>
  );
}

export default Result;