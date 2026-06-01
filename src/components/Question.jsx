function Question({ data, onAnswer }) {
  return (
    <div>
      <h2 className="question">
        {data.question}
      </h2>

      <div className="options">
        {data.options.map((opt, i) => (
          <button key={i} onClick={() => onAnswer(opt)}>
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Question;