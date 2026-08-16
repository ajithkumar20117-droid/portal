import { useEffect, useState } from "react";

function Profile() {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/student/profile/1")
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setStudent(data.student);
        }
      })
      .catch((error) => {
        console.error("Profile error:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const styles = `
    * {
      box-sizing: border-box;
    }

    .page-container {
      min-height: 100vh;
      padding: 40px 24px;
      font-family: "Segoe UI", Arial, sans-serif;
      color: #172033;
      background:
        radial-gradient(circle at top left, #dbeafe 0%, transparent 32%),
        linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%);
    }

    .page-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      max-width: 1050px;
      margin: 0 auto 24px;
    }

    .header-tag {
      display: inline-block;
      margin-bottom: 8px;
      padding: 6px 10px;
      border-radius: 20px;
      color: #4338ca;
      background: #e0e7ff;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1px;
    }

    .page-header h1 {
      margin: 0;
      color: #111827;
      font-size: clamp(28px, 4vw, 38px);
    }

    .page-header p {
      margin: 8px 0 0;
      color: #64748b;
      font-size: 15px;
    }

    .header-avatar,
    .large-avatar {
      display: grid;
      place-items: center;
      color: white;
      font-weight: 800;
      background: linear-gradient(135deg, #4f46e5, #7c3aed);
      box-shadow: 0 12px 24px rgba(79, 70, 229, 0.25);
    }

    .header-avatar {
      width: 54px;
      height: 54px;
      border-radius: 16px;
      font-size: 22px;
    }

    .profile-card {
      position: relative;
      max-width: 1050px;
      margin: auto;
      overflow: hidden;
      border: 1px solid rgba(226, 232, 240, 0.9);
      border-radius: 24px;
      background: rgba(255, 255, 255, 0.96);
      box-shadow: 0 20px 45px rgba(15, 23, 42, 0.1);
      animation: cardEnter 0.55s ease-out;
    }

    .profile-banner {
      height: 125px;
      background:
        radial-gradient(circle at 80% 25%, rgba(255, 255, 255, 0.28), transparent 22%),
        radial-gradient(circle at 20% 90%, rgba(196, 181, 253, 0.45), transparent 35%),
        linear-gradient(120deg, #312e81, #4f46e5, #7c3aed);
    }

    .profile-top {
      display: flex;
      align-items: center;
      gap: 20px;
      padding: 0 34px 28px;
      margin-top: -44px;
    }

    .large-avatar {
      flex-shrink: 0;
      width: 112px;
      height: 112px;
      border: 5px solid white;
      border-radius: 28px;
      font-size: 44px;
      transition: transform 0.25s ease;
    }

    .large-avatar:hover {
      transform: rotate(-4deg) scale(1.05);
    }

    .profile-details {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      width: 100%;
      padding-top: 54px;
    }

    .profile-details h2 {
      margin: 0;
      color: #111827;
      font-size: 25px;
    }

    .profile-details p {
      margin: 6px 0 0;
      color: #64748b;
      font-size: 14px;
    }

    .profile-role {
      padding: 8px 14px;
      border: 1px solid #c7d2fe;
      border-radius: 50px;
      color: #4338ca;
      background: #eef2ff;
      font-size: 13px;
      font-weight: 700;
      text-transform: capitalize;
    }

    .profile-divider {
      height: 1px;
      margin: 0 34px;
      background: #e2e8f0;
    }

    .section-title {
      padding: 28px 34px 16px;
    }

    .section-title h3 {
      margin: 0;
      color: #1e293b;
      font-size: 19px;
    }

    .section-title p {
      margin: 5px 0 0;
      color: #94a3b8;
      font-size: 14px;
    }

    .profile-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 16px;
      padding: 0 34px 34px;
    }

    .profile-item {
      display: flex;
      align-items: center;
      gap: 14px;
      min-height: 92px;
      padding: 18px;
      border: 1px solid #e2e8f0;
      border-radius: 16px;
      background: #f8fafc;
      transition: all 0.25s ease;
    }

    .profile-item:hover {
      border-color: #a5b4fc;
      background: white;
      box-shadow: 0 12px 25px rgba(79, 70, 229, 0.12);
      transform: translateY(-4px);
    }

    .profile-icon {
      display: grid;
      flex-shrink: 0;
      width: 42px;
      height: 42px;
      place-items: center;
      border-radius: 12px;
      background: #e0e7ff;
      font-size: 20px;
    }

    .profile-item label {
      display: block;
      margin-bottom: 5px;
      color: #64748b;
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.4px;
    }

    .profile-item strong {
      display: block;
      max-width: 290px;
      overflow: hidden;
      color: #1e293b;
      font-size: 15px;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .loading-container,
    .empty-profile {
      display: grid;
      min-height: 100vh;
      place-content: center;
      justify-items: center;
      color: #475569;
      text-align: center;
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

    .empty-icon {
      display: grid;
      width: 76px;
      height: 76px;
      margin-bottom: 16px;
      place-items: center;
      border-radius: 22px;
      background: #e0e7ff;
      font-size: 35px;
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

    @media (max-width: 700px) {
      .page-container {
        padding: 24px 16px;
      }

      .header-avatar {
        display: none;
      }

      .profile-top {
        align-items: flex-start;
        padding: 0 20px 24px;
      }

      .large-avatar {
        width: 86px;
        height: 86px;
        border-radius: 22px;
        font-size: 34px;
      }

      .profile-details {
        align-items: flex-start;
        flex-direction: column;
        padding-top: 38px;
      }

      .profile-details h2 {
        font-size: 21px;
      }

      .profile-divider {
        margin: 0 20px;
      }

      .section-title {
        padding: 24px 20px 14px;
      }

      .profile-grid {
        grid-template-columns: 1fr;
        padding: 0 20px 24px;
      }
    }
  `;

  if (loading) {
    return (
      <>
        <style>{styles}</style>
        <div className="page-container loading-container">
          <div className="loader" />
          <p>Loading your profile...</p>
        </div>
      </>
    );
  }

  if (!student) {
    return (
      <>
        <style>{styles}</style>
        <div className="page-container empty-profile">
          <div className="empty-icon">👤</div>
          <h2>Student not found</h2>
          <p>We could not find your profile information.</p>
        </div>
      </>
    );
  }

  const profileItems = [
    { label: "Register Number", value: student.register_number, icon: "🪪" },
    { label: "Department", value: student.department_name, icon: "🏛️" },
    { label: "Year", value: student.year, icon: "📚" },
    { label: "Semester", value: student.semester, icon: "🗓️" },
    { label: "Email", value: student.email, icon: "✉️" },
    { label: "Phone", value: student.phone || "Not provided", icon: "📞" },
  ];

  return (
    <>
      <style>{styles}</style>

      <div className="page-container">
        <div className="page-header">
          <div>
            <span className="header-tag">STUDENT PORTAL</span>
            <h1>My Profile</h1>
            <p>View your academic and personal information.</p>
          </div>

          <div className="header-avatar">
            {student.full_name?.charAt(0).toUpperCase()}
          </div>
        </div>

        <div className="profile-card">
          <div className="profile-banner" />

          <div className="profile-top">
            <div className="large-avatar">
              {student.full_name?.charAt(0).toUpperCase()}
            </div>

            <div className="profile-details">
              <div>
                <h2>{student.full_name}</h2>
                <p>{student.email}</p>
              </div>

              <span className="profile-role">{student.role}</span>
            </div>
          </div>

          <div className="profile-divider" />

          <div className="section-title">
            <h3>Profile Details</h3>
            <p>Your academic and contact information</p>
          </div>

          <div className="profile-grid">
            {profileItems.map((item) => (
              <div className="profile-item" key={item.label}>
                <span className="profile-icon">{item.icon}</span>

                <div>
                  <label>{item.label}</label>
                  <strong>{item.value}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Profile;