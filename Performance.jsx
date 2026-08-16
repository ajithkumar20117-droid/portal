import { Link } from "react-router-dom";

function Performance() {
  return (
    <div className="page-layout">

      <header className="page-header">

        <Link to="/" className="back-button">
          ← Dashboard
        </Link>

        <h1>Performance</h1>

      </header>


      <div className="page-card">

        <h2>Academic Performance</h2>

        <div className="empty-state">

          <div className="empty-icon">
            📊
          </div>

          <h3>Performance data coming soon</h3>

          <p>
            Marks and academic performance analysis
            will appear here.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Performance;