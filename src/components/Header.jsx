function Header({ setPage }) {
  return (
    <header className="header">
      <div className="logo" onClick={() => setPage("home")} style={{ cursor: 'pointer' }}>
        <span className="logo-icon">⚡</span> QuizPro
      </div>

      <nav>
        <button className="nav-link" onClick={() => setPage("home")}>Home</button>
        <button className="nav-link" onClick={() => setPage("quiz")}>Quiz</button>
        <button className="nav-link" onClick={() => setPage("result")}>Result</button>
      </nav>
    </header>
  );
}

export default Header;