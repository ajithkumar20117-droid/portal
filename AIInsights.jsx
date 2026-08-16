import { Link } from "react-router-dom";

function AIInsights() {
  return (
    <div className="page-layout">

      <header className="page-header">

        <Link to="/" className="back-button">
          ← Dashboard
        </Link>

        <h1>AI Insights</h1>

      </header>


      <div className="page-card">

        <div className="ai-page-icon">
          AI
        </div>

        <h2>Academic Intelligence</h2>

        <p className="ai-description">
          Personalized academic recommendations
          will be generated from your attendance,
          marks, assignments and course data.
        </p>


        <div className="insight-placeholder">

          <h3>AI analysis coming soon</h3>

          <p>
            We will connect the AI analysis after
            the academic data layer is completed.
          </p>

        </div>

      </div>

    </div>
  );
}

export default AIInsights;