import { useState, useEffect } from "react";
import quizData from "./data/quizData";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);

  const total = quizData.length;

  useEffect(() => {
    if (page !== "quiz") return;

    if (timeLeft <= 0) {
      handleNext();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, page]);

  const startQuiz = () => {
    setPage("quiz");
    setCurrent(0);
    setScore(0);
    setTimeLeft(15);
  };

  const handleAnswer = (option) => {
    if (option === quizData[current].answer) {
      setScore((prev) => prev + 1);
    }
    handleNext();
  };

  const handleNext = () => {
    const next = current + 1;

    if (next < total) {
      setCurrent(next);
      setTimeLeft(15);
    } else {
      setPage("result");
    }
  };

  const restart = () => {
    setPage("home");
    setCurrent(0);
    setScore(0);
    setTimeLeft(15);
  };

  return (
    <div className="app-wrapper">
      <Header setPage={setPage} />

      {/* HOME PAGE */}
      {page === "home" && (
        <div className="home-container">
          {/* HERO SECTION */}
          <section className="hero-section">
            <div className="hero-card">
              <span className="badge">Smart Assessment v2.0</span>
              <div className="main-title-container">
                <h1 className="hero-title">Quiz Management System</h1>
              </div>
              <p className="hero-subtitle">
                Test your knowledge, challenge your mind, and track your analytical performance with our real-time smart quiz engine.
              </p>
              <button className="btn-primary" onClick={startQuiz}>Start Assessment</button>
            </div>
          </section>

          {/* ADDED FEATURE: LIVE CATEGORIES SELECTOR */}
          <section className="categories-section">
            <h2 className="section-title">Available Topics</h2>
            <div className="categories-grid">
              <div className="category-pill">💻 Web Development</div>
              <div className="category-pill">🧠 Computer Science</div>
              <div className="category-pill">📊 Data Structures</div>
              <div className="category-pill">⚡ General Knowledge</div>
            </div>
          </section>

          {/* FEATURES SECTION */}
          <section className="features-section">
            <h2 className="section-title">Platform Features</h2>
            <div className="features-grid">
              <div className="feature-item">
                <div className="feature-icon">⏱️</div>
                <h3>Time-Bound</h3>
                <p>15 seconds countdown per question keeps you sharp and focused.</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">📊</div>
                <h3>Instant Analytics</h3>
                <p>Get immediate performance metrics and absolute score distribution instantly.</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">🎯</div>
                <h3>Precision Engine</h3>
                <p>Clean interactive components built to prevent accidental option selection.</p>
              </div>
            </div>
          </section>

          {/* HOW IT WORKS SECTION */}
          <section className="steps-section">
            <h2 className="section-title">Assessment Steps</h2>
            <div className="steps-timeline">
              <div className="step-node">
                <div className="step-number">1</div>
                <h4>Launch Quiz</h4>
                <p>Click start to initialize your custom interactive questionnaire.</p>
              </div>
              <div className="step-node">
                <div className="step-number">2</div>
                <h4>Evaluate Options</h4>
                <p>Analyze and pick the correct option before the countdown hits zero.</p>
              </div>
              <div className="step-node">
                <div className="step-number">3</div>
                <h4>Review Output</h4>
                <p>View calculated summary percentages on completion.</p>
              </div>
            </div>
          </section>

          {/* ADDED FEATURE: ASSESSMENT RULES FAQ */}
          <section className="faq-section">
            <h2 className="section-title">Important Guidelines</h2>
            <div className="faq-box">
              <div className="faq-item">
                <strong>Can I pause the timer?</strong>
                <p>No, once started, each question has an active 15s absolute limit to ensure structural integrity.</p>
              </div>
              <div className="faq-item">
                <strong>How is the score calculated?</strong>
                <p>Each correct choice yields +1 mark. No negative marking is configured for this session.</p>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* QUIZ PAGE */}
      {page === "quiz" && (
        <div className="page">
          <div className="card">
            <div className="topbar">
              <span className="meta-tag">Question: <strong>{current + 1} / {total}</strong></span>
              <span className="meta-tag timer-tag">⏱️ <strong>{timeLeft}s</strong></span>
              <span className="meta-tag score-tag">Score: <strong>{score}</strong></span>
            </div>

            <h2 className="question">{quizData[current].question}</h2>

            <div className="options">
              {quizData[current].options.map((opt, i) => (
                <button key={i} className="option-btn" onClick={() => handleAnswer(opt)}>
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* RESULT PAGE */}
      {page === "result" && (
        <div className="page">
          <div className="card result-card">
            <div className="result-icon">🎉</div>
            <h1>Quiz Completed</h1>
            <div className="score-box">
              <h2>Score: {score} / {total}</h2>
              <div className="percentage-circle">
                {((score / total) * 100).toFixed(0)}%
              </div>
            </div>
            <button className="btn-primary" onClick={restart}>Go to Dashboard</button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default App;