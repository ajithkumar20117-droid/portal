import { useEffect, useState } from "react";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/student/courses/1")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setCourses(data.courses);
        }
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  const styles = `
    * {
      box-sizing: border-box;
    }

    .courses-page {
      min-height: 100vh;
      padding: 40px 24px;
      font-family: "Segoe UI", Arial, sans-serif;
      color: #172033;
      background:
        radial-gradient(circle at top left, #dbeafe 0%, transparent 32%),
        radial-gradient(circle at bottom right, #ede9fe 0%, transparent 30%),
        linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%);
    }

    .courses-wrapper {
      max-width: 1150px;
      margin: auto;
    }

    .courses-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 28px;
    }

    .courses-tag {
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

    .courses-header h1 {
      margin: 0;
      color: #111827;
      font-size: clamp(28px, 4vw, 38px);
    }

    .courses-header p {
      margin: 8px 0 0;
      color: #64748b;
      font-size: 15px;
    }

    .courses-header-icon {
      display: grid;
      width: 56px;
      height: 56px;
      place-items: center;
      border-radius: 18px;
      color: white;
      background: linear-gradient(135deg, #4f46e5, #7c3aed);
      box-shadow: 0 12px 25px rgba(79, 70, 229, 0.25);
      font-size: 25px;
    }

    .courses-summary {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 22px;
      padding: 16px 20px;
      border: 1px solid #dbeafe;
      border-radius: 16px;
      color: #475569;
      background: rgba(255, 255, 255, 0.8);
    }

    .courses-summary-icon {
      display: grid;
      width: 38px;
      height: 38px;
      place-items: center;
      border-radius: 12px;
      background: #e0e7ff;
      font-size: 18px;
    }

    .courses-summary strong {
      color: #4f46e5;
    }

    .courses-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 20px;
    }

    .course-card {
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

    .course-card:hover {
      border-color: #a5b4fc;
      box-shadow: 0 20px 35px rgba(79, 70, 229, 0.15);
      transform: translateY(-7px);
    }

    .course-card::before {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 5px;
      background: linear-gradient(90deg, #4f46e5, #8b5cf6);
      content: "";
    }

    .course-card-top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 22px;
    }

    .course-card h3 {
      margin: 0;
      color: #1e293b;
      font-size: 19px;
      line-height: 1.4;
    }

    .course-icon {
      display: grid;
      flex-shrink: 0;
      width: 44px;
      height: 44px;
      place-items: center;
      border-radius: 14px;
      background: #eef2ff;
      font-size: 21px;
    }

    .course-code {
      display: inline-block;
      margin-top: 8px;
      padding: 6px 10px;
      border-radius: 8px;
      color: #4338ca;
      background: #eef2ff;
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 0.5px;
    }

    .course-info {
      display: grid;
      gap: 12px;
      padding-top: 17px;
      border-top: 1px solid #e2e8f0;
    }

    .course-info-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      color: #64748b;
      font-size: 13px;
    }

    .course-info-item span:first-child {
      display: flex;
      align-items: center;
      gap: 7px;
    }

    .course-info-item strong {
      color: #334155;
      font-size: 13px;
      text-align: right;
    }

    .empty-courses {
      padding: 65px 25px;
      border: 1px solid #e2e8f0;
      border-radius: 22px;
      color: #64748b;
      background: rgba(255, 255, 255, 0.9);
      box-shadow: 0 12px 30px rgba(15, 23, 42, 0.06);
      text-align: center;
    }

    .empty-courses-icon {
      display: grid;
      width: 70px;
      height: 70px;
      margin: 0 auto 16px;
      place-items: center;
      border-radius: 20px;
      background: #e0e7ff;
      font-size: 32px;
    }

    .empty-courses h2 {
      margin: 0;
      color: #1e293b;
      font-size: 21px;
    }

    .empty-courses p {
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
      .courses-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 600px) {
      .courses-page {
        padding: 24px 16px;
      }

      .courses-header-icon {
        display: none;
      }

      .courses-grid {
        grid-template-columns: 1fr;
      }

      .course-card {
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
          <p>Loading your courses...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{styles}</style>

      <div className="courses-page">
        <div className="courses-wrapper">
          <div className="courses-header">
            <div>
              <span className="courses-tag">STUDENT PORTAL</span>
              <h1>My Courses</h1>
              <p>View the courses you are currently enrolled in.</p>
            </div>

            <div className="courses-header-icon">📚</div>
          </div>

          {courses.length === 0 ? (
            <div className="empty-courses">
              <div className="empty-courses-icon">📖</div>
              <h2>No courses enrolled</h2>
              <p>Your enrolled courses will appear here.</p>
            </div>
          ) : (
            <>
              <div className="courses-summary">
                <div className="courses-summary-icon">🎓</div>
                <div>
                  You are enrolled in <strong>{courses.length}</strong>{" "}
                  {courses.length === 1 ? "course" : "courses"}.
                </div>
              </div>

              <div className="courses-grid">
                {courses.map((course, index) => (
                  <div
                    className="course-card"
                    key={course.course_id}
                    style={{ animationDelay: `${index * 0.08}s` }}
                  >
                    <div className="course-card-top">
                      <div>
                        <h3>{course.course_name}</h3>
                        <span className="course-code">
                          {course.course_code}
                        </span>
                      </div>

                      <div className="course-icon">📘</div>
                    </div>

                    <div className="course-info">
                      <div className="course-info-item">
                        <span>⭐ Credits</span>
                        <strong>{course.credits}</strong>
                      </div>

                      <div className="course-info-item">
                        <span>🏫 Class</span>
                        <strong>{course.class_name}</strong>
                      </div>

                      <div className="course-info-item">
                        <span>📅 Academic Year</span>
                        <strong>{course.academic_year}</strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default Courses;