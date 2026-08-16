import { useEffect, useState } from "react";

function Attendance() {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/student/attendance/1")
      .then((res) => res.json())
      .then((data) => {
        console.log("Attendance API:", data);

        if (data.success) {
          setAttendance(data.attendance);
        }
      })
      .catch((error) => {
        console.error("Attendance error:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const styles = `
    * {
      box-sizing: border-box;
    }

    .attendance-page {
      min-height: 100vh;
      padding: 40px 24px;
      font-family: "Segoe UI", Arial, sans-serif;
      color: #172033;
      background:
        radial-gradient(circle at top right, #dbeafe 0%, transparent 30%),
        linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%);
    }

    .attendance-wrapper {
      max-width: 1150px;
      margin: auto;
    }

    .attendance-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 28px;
    }

    .attendance-tag {
      display: inline-block;
      margin-bottom: 8px;
      padding: 6px 11px;
      border-radius: 20px;
      color: #4338ca;
      background: #e0e7ff;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1px;
    }

    .attendance-header h1 {
      margin: 0;
      color: #111827;
      font-size: clamp(28px, 4vw, 38px);
    }

    .attendance-header p {
      margin: 8px 0 0;
      color: #64748b;
      font-size: 15px;
    }

    .calendar-icon {
      display: grid;
      width: 56px;
      height: 56px;
      place-items: center;
      border-radius: 18px;
      color: white;
      background: linear-gradient(135deg, #4f46e5, #7c3aed);
      box-shadow: 0 12px 25px rgba(79, 70, 229, 0.25);
      font-size: 24px;
    }

    .cards-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 18px;
      margin-bottom: 28px;
    }

    .dashboard-card {
      border: 1px solid rgba(226, 232, 240, 0.9);
      border-radius: 20px;
      background: rgba(255, 255, 255, 0.95);
      box-shadow: 0 12px 30px rgba(15, 23, 42, 0.07);
    }

    .summary-card {
      position: relative;
      overflow: hidden;
      padding: 22px;
      transition: transform 0.25s ease, box-shadow 0.25s ease;
    }

    .summary-card:hover {
      box-shadow: 0 18px 35px rgba(79, 70, 229, 0.14);
      transform: translateY(-5px);
    }

    .summary-card::after {
      position: absolute;
      top: -25px;
      right: -20px;
      width: 85px;
      height: 85px;
      border-radius: 50%;
      background: rgba(99, 102, 241, 0.08);
      content: "";
    }

    .card-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .summary-card h3 {
      margin: 0;
      color: #64748b;
      font-size: 13px;
      font-weight: 700;
    }

    .card-icon {
      display: grid;
      width: 38px;
      height: 38px;
      place-items: center;
      border-radius: 12px;
      background: #eef2ff;
      font-size: 18px;
    }

    .attendance-number {
      margin-top: 16px;
      color: #1e293b;
      font-size: 31px;
      font-weight: 800;
    }

    .percentage-card .attendance-number {
      color: #4f46e5;
    }

    .present-card .attendance-number {
      color: #16a34a;
    }

    .absent-card .attendance-number {
      color: #dc2626;
    }

    .late-card .attendance-number {
      color: #d97706;
    }

    .progress-track {
      width: 100%;
      height: 7px;
      margin-top: 14px;
      overflow: hidden;
      border-radius: 20px;
      background: #e2e8f0;
    }

    .progress-fill {
      height: 100%;
      border-radius: inherit;
      background: linear-gradient(90deg, #4f46e5, #7c3aed);
      transition: width 0.7s ease;
    }

    .attendance-table-card {
      overflow: hidden;
      animation: cardEnter 0.5s ease-out;
    }

    .table-heading {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 25px 28px;
      border-bottom: 1px solid #e2e8f0;
    }

    .table-heading h2 {
      margin: 0;
      color: #1e293b;
      font-size: 21px;
    }

    .record-count {
      padding: 7px 12px;
      border-radius: 20px;
      color: #4338ca;
      background: #eef2ff;
      font-size: 12px;
      font-weight: 700;
    }

    .table-container {
      overflow-x: auto;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      min-width: 700px;
    }

    th {
      padding: 15px 28px;
      color: #64748b;
      background: #f8fafc;
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 0.4px;
      text-align: left;
      text-transform: uppercase;
    }

    td {
      padding: 18px 28px;
      border-top: 1px solid #f1f5f9;
      color: #334155;
      font-size: 14px;
    }

    tbody tr {
      transition: background 0.2s ease;
    }

    tbody tr:hover {
      background: #f8faff;
    }

    .course-code {
      color: #4f46e5;
      font-weight: 800;
    }

    .attendance-status {
      display: inline-block;
      min-width: 76px;
      padding: 7px 11px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.4px;
      text-align: center;
    }

    .attendance-status.present {
      color: #15803d;
      background: #dcfce7;
    }

    .attendance-status.absent {
      color: #b91c1c;
      background: #fee2e2;
    }

    .attendance-status.late {
      color: #b45309;
      background: #fef3c7;
    }

    .empty-attendance {
      padding: 55px 25px;
      color: #64748b;
      text-align: center;
    }

    .empty-attendance-icon {
      display: grid;
      width: 60px;
      height: 60px;
      margin: 0 auto 14px;
      place-items: center;
      border-radius: 18px;
      background: #eef2ff;
      font-size: 27px;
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
      border: 4px solid #c7d2fe;
      border-top-color: #4f46e5;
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
      .cards-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 600px) {
      .attendance-page {
        padding: 24px 16px;
      }

      .calendar-icon {
        display: none;
      }

      .cards-grid {
        grid-template-columns: 1fr;
      }

      .table-heading {
        padding: 22px 20px;
      }

      th,
      td {
        padding: 15px 20px;
      }
    }
  `;

  if (loading) {
    return (
      <>
        <style>{styles}</style>
        <div className="loading-container">
          <div className="loader" />
          <p>Loading attendance records...</p>
        </div>
      </>
    );
  }

  const total = attendance.length;

  const present = attendance.filter(
    (item) => item.status?.toLowerCase() === "present"
  ).length;

  const absent = attendance.filter(
    (item) => item.status?.toLowerCase() === "absent"
  ).length;

  const late = attendance.filter(
    (item) => item.status?.toLowerCase() === "late"
  ).length;

  const percentage = total > 0 ? Math.round((present / total) * 100) : 0;

  return (
    <>
      <style>{styles}</style>

      <div className="attendance-page">
        <div className="attendance-wrapper">
          <div className="attendance-header">
            <div>
              <span className="attendance-tag">STUDENT PORTAL</span>
              <h1>Attendance</h1>
              <p>Track and monitor your class attendance.</p>
            </div>

            <div className="calendar-icon">📅</div>
          </div>

          <div className="cards-grid">
            <div className="dashboard-card summary-card percentage-card">
              <div className="card-top">
                <h3>Attendance Percentage</h3>
                <div className="card-icon">📊</div>
              </div>

              <div className="attendance-number">{percentage}%</div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>

            <div className="dashboard-card summary-card present-card">
              <div className="card-top">
                <h3>Present</h3>
                <div className="card-icon">✅</div>
              </div>
              <div className="attendance-number">{present}</div>
            </div>

            <div className="dashboard-card summary-card absent-card">
              <div className="card-top">
                <h3>Absent</h3>
                <div className="card-icon">❌</div>
              </div>
              <div className="attendance-number">{absent}</div>
            </div>

            <div className="dashboard-card summary-card late-card">
              <div className="card-top">
                <h3>Late</h3>
                <div className="card-icon">⏰</div>
              </div>
              <div className="attendance-number">{late}</div>
            </div>
          </div>

          <div className="dashboard-card attendance-table-card">
            <div className="table-heading">
              <h2>Attendance History</h2>
              <span className="record-count">{total} Records</span>
            </div>

            {attendance.length === 0 ? (
              <div className="empty-attendance">
                <div className="empty-attendance-icon">📋</div>
                <strong>No attendance records available.</strong>
                <p>Your attendance history will appear here.</p>
              </div>
            ) : (
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Course Code</th>
                      <th>Course Name</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {attendance.map((item) => (
                      <tr key={item.attendance_id}>
                        <td>
                          {new Date(
                            item.attendance_date
                          ).toLocaleDateString()}
                        </td>

                        <td className="course-code">{item.course_code}</td>

                        <td>{item.course_name}</td>

                        <td>
                          <span
                            className={`attendance-status ${item.status?.toLowerCase()}`}
                          >
                            {item.status?.toUpperCase()}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Attendance;