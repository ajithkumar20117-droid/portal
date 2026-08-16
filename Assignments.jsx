import { useEffect, useState } from "react";

function Assignments() {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/student/assignments/1")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setAssignments(data.assignments);
        }
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  const styles = `
    * {
      box-sizing: border-box;
    }

    .assignments-page {
      min-height: 100vh;
      padding: 40px 24px;
      font-family: "Segoe UI", Arial, sans-serif;
      color: #172033;
      background:
        radial-gradient(circle at top right, #fce7f3 0%, transparent 30%),
        radial-gradient(circle at bottom left, #ddd6fe 0%, transparent 28%),
        linear-gradient(135deg, #f8fafc 0%, #f5f3ff 100%);
    }

    .assignments-wrapper {
      max-width: 1150px;
      margin: auto;
    }

    .assignments-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 28px;
    }

    .assignments-tag {
      display: inline-block;
      margin-bottom: 8px;
      padding: 6px 11px;
      border-radius: 20px;
      color: #7e22ce;
      background: #f3e8ff;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1px;
    }

    .assignments-header h1 {
      margin: 0;
      color: #111827;
      font-size: clamp(28px, 4vw, 38px);
    }

    .assignments-header p {
      margin: 8px 0 0;
      color: #64748b;
      font-size: 15px;
    }

    .assignments-header-icon {
      display: grid;
      width: 56px;
      height: 56px;
      place-items: center;
      border-radius: 18px;
      color: white;
      background: linear-gradient(135deg, #7c3aed, #db2777);
      box-shadow: 0 12px 25px rgba(124, 58, 237, 0.25);
      font-size: 25px;
    }

    .assignment-summary {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 22px;
      padding: 16px 20px;
      border: 1px solid #e9d5ff;
      border-radius: 16px;
      color: #475569;
      background: rgba(255, 255, 255, 0.8);
    }

    .summary-icon {
      display: grid;
      width: 38px;
      height: 38px;
      place-items: center;
      border-radius: 12px;
      background: #f3e8ff;
      font-size: 18px;
    }

    .assignment-summary strong {
      color: #7e22ce;
    }

    .assignments-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 20px;
    }

    .assignment-card {
      position: relative;
      overflow: hidden;
      padding: 24px;
      border: 1px solid rgba(226, 232, 240, 0.95);
      border-radius: 22px;
      background: rgba(255, 255, 255, 0.96);
      box-shadow: 0 12px 30px rgba(15, 23, 42, 0.07);
      transition: transform 0.25s ease, box-shadow 0.25s ease;
      animation: cardEnter 0.45s ease-out both;
    }

    .assignment-card:hover {
      border-color: #d8b4fe;
      box-shadow: 0 20px 35px rgba(124, 58, 237, 0.16);
      transform: translateY(-7px);
    }

    .assignment-card::before {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 5px;
      background: linear-gradient(90deg, #7c3aed, #db2777);
      content: "";
    }

    .assignment-card-top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 14px;
      margin-bottom: 18px;
    }

    .assignment-card h3 {
      margin: 0;
      color: #1e293b;
      font-size: 19px;
      line-height: 1.4;
    }

    .assignment-icon {
      display: grid;
      flex-shrink: 0;
      width: 44px;
      height: 44px;
      place-items: center;
      border-radius: 14px;
      background: #f3e8ff;
      font-size: 21px;
    }

    .course-badge {
      display: inline-block;
      margin-top: 9px;
      padding: 6px 10px;
      border-radius: 8px;
      color: #7e22ce;
      background: #faf5ff;
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 0.5px;
    }

    .assignment-info {
      display: grid;
      gap: 12px;
      padding-top: 17px;
      border-top: 1px solid #e2e8f0;
    }

    .assignment-info-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      color: #64748b;
      font-size: 13px;
    }

    .assignment-info-item span:first-child {
      display: flex;
      align-items: center;
      gap: 7px;
    }

    .assignment-info-item strong {
      color: #334155;
      font-size: 13px;
      text-align: right;
    }

    .status-badge {
      display: inline-block;
      padding: 7px 11px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.3px;
    }

    .status-badge.submitted {
      color: #15803d;
      background: #dcfce7;
    }

    .status-badge.pending {
      color: #b45309;
      background: #fef3c7;
    }

    .empty-assignments {
      padding: 65px 25px;
      border: 1px solid #e2e8f0;
      border-radius: 22px;
      color: #64748b;
      background: rgba(255, 255, 255, 0.9);
      box-shadow: 0 12px 30px rgba(15, 23, 42, 0.06);
      text-align: center;
    }

    .empty-icon {
      display: grid;
      width: 70px;
      height: 70px;
      margin: 0 auto 16px;
      place-items: center;
      border-radius: 20px;
      background: #f3e8ff;
      font-size: 32px;
    }

    .empty-assignments h2 {
      margin: 0;
      color: #1e293b;
      font-size: 21px;
    }

    .empty-assignments p {
      margin: 8px 0 0;
    }

    .loading-container {
      display: grid;
      min-height: 100vh;
      place-content: center;
      justify-items: center;
      font-family: "Segoe UI", Arial, sans-serif;
      color: #475569;
      background: #f8fafc;
    }

    .loader {
      width: 46px;
      height: 46px;
      margin-bottom: 16px;
      border: 4px solid #e9d5ff;
      border-top-color: #7c3aed;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    @keyframes cardEnter {
      from {
        opacity: 0;
        transform: translateY(18px);
      }

      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @media (max-width: 950px) {
      .assignments-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 600px) {
      .assignments-page {
        padding: 24px 16px;
      }

      .assignments-header-icon {
        display: none;
      }

      .assignments-grid {
        grid-template-columns: 1fr;
      }

      .assignment-card {
        padding: 20px;
      }
    }
  `;

  if (loading) {
    return (
      <>
        <style>{styles}</style>

        <div className="loading-container">
          <div className="loader" />
          <p>Loading assignments...</p>
        </div>
      </>
    );
  }

  const submittedCount = assignments.filter(
    (item) => item.submitted_at
  ).length;

  const pendingCount = assignments.length - submittedCount;

  return (
    <>
      <style>{styles}</style>

      <div className="assignments-page">
        <div className="assignments-wrapper">
          <div className="assignments-header">
            <div>
              <span className="assignments-tag">STUDENT PORTAL</span>
              <h1>Assignments</h1>
              <p>Stay organised and track your assignment submissions.</p>
            </div>

            <div className="assignments-header-icon">📝</div>
          </div>

          {assignments.length === 0 ? (
            <div className="empty-assignments">
              <div className="empty-icon">📋</div>
              <h2>No assignments available</h2>
              <p>Your upcoming assignments will appear here.</p>
            </div>
          ) : (
            <>
              <div className="assignment-summary">
                <div className="summary-icon">📌</div>

                <div>
                  <strong>{assignments.length}</strong> total assignments ·{" "}
                  <strong>{submittedCount}</strong> submitted ·{" "}
                  <strong>{pendingCount}</strong> pending
                </div>
              </div>

              <div className="assignments-grid">
                {assignments.map((item, index) => {
                  const isSubmitted = Boolean(item.submitted_at);

                  return (
                    <div
                      className="assignment-card"
                      key={item.assignment_id}
                      style={{ animationDelay: `${index * 0.08}s` }}
                    >
                      <div className="assignment-card-top">
                        <div>
                          <h3>{item.title}</h3>
                          <span className="course-badge">
                            {item.course_code}
                          </span>
                        </div>

                        <div className="assignment-icon">📝</div>
                      </div>

                      <div className="assignment-info">
                        <div className="assignment-info-item">
                          <span>📅 Due Date</span>
                          <strong>
                            {item.due_date
                              ? new Date(item.due_date).toLocaleDateString()
                              : "Not specified"}
                          </strong>
                        </div>

                        <div className="assignment-info-item">
                          <span>🏆 Maximum Marks</span>
                          <strong>{item.max_marks}</strong>
                        </div>

                        <div className="assignment-info-item">
                          <span>📤 Submission Status</span>

                          <span
                            className={`status-badge ${
                              isSubmitted ? "submitted" : "pending"
                            }`}
                          >
                            {isSubmitted ? "SUBMITTED" : "PENDING"}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default Assignments;