import { useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useLocation
} from "react-router-dom";


function StudentDashboard() {

  const navigate = useNavigate();
  const location = useLocation();

  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {

    fetch(
      "http://localhost:5000/api/student/dashboard/1"
    )

      .then((response) => response.json())

      .then((result) => {

        console.log(
          "Dashboard response:",
          result
        );

        if (result.success) {

          setData(result);

        } else {

          setError(
            result.message ||
            "Unable to load dashboard"
          );

        }

      })

      .catch((error) => {

        console.error(error);

        setError(
          "Unable to connect to the backend."
        );

      });

  }, []);


  function logout() {

    localStorage.removeItem("user");

    navigate("/login");

  }


  function isActive(path) {

    return location.pathname === path;

  }


  if (error) {

    return (

      <div className="dashboard-loading">

        <div className="loading-card">

          <div className="loading-error-icon">
            !
          </div>

          <h2>
            Unable to load dashboard
          </h2>

          <p>
            {error}
          </p>

          <button
            onClick={() =>
              window.location.reload()
            }
          >
            Try again
          </button>

        </div>

      </div>

    );

  }


  if (!data) {

    return (

      <div className="dashboard-loading">

        <div className="loading-animation">

          <div className="loading-logo">
            AI
          </div>

          <div className="loading-bar"></div>

          <p>
            Loading your academic workspace...
          </p>

        </div>

      </div>

    );

  }


  const student = data.student;
  const stats = data.statistics;


  return (

    <div className="dashboard-app">


      {/* MOBILE OVERLAY */}

      {sidebarOpen && (

        <div
          className="sidebar-overlay"
          onClick={() =>
            setSidebarOpen(false)
          }
        ></div>

      )}


      {/* SIDEBAR */}

      <aside
        className={`dashboard-sidebar ${
          sidebarOpen
            ? "sidebar-visible"
            : ""
        }`}
      >

        <div className="sidebar-brand">

          <div className="sidebar-logo">
            AI
          </div>

          <div>

            <strong>
              Academic
            </strong>

            <span>
              Intelligence
            </span>

          </div>

        </div>


        <div className="sidebar-section-title">
          MAIN MENU
        </div>


        <nav className="dashboard-nav">

          <Link
            to="/dashboard"
            className={
              isActive("/dashboard")
                ? "nav-item active"
                : "nav-item"
            }
          >

            <span className="nav-icon">
              ▦
            </span>

            <span>
              Dashboard
            </span>

          </Link>


          <Link
            to="/profile"
            className={
              isActive("/profile")
                ? "nav-item active"
                : "nav-item"
            }
          >

            <span className="nav-icon">
              ◉
            </span>

            <span>
              My Profile
            </span>

          </Link>


          <Link
            to="/attendance"
            className={
              isActive("/attendance")
                ? "nav-item active"
                : "nav-item"
            }
          >

            <span className="nav-icon">
              ◔
            </span>

            <span>
              Attendance
            </span>

            <span className="nav-badge">
              {stats.attendance}%
            </span>

          </Link>


          <Link
            to="/courses"
            className={
              isActive("/courses")
                ? "nav-item active"
                : "nav-item"
            }
          >

            <span className="nav-icon">
              ◫
            </span>

            <span>
              My Courses
            </span>

          </Link>


          <Link
            to="/assignments"
            className={
              isActive("/assignments")
                ? "nav-item active"
                : "nav-item"
            }
          >

            <span className="nav-icon">
              ✓
            </span>

            <span>
              Assignments
            </span>

            <span className="nav-dot">
            </span>

          </Link>

        </nav>


        <div className="sidebar-section-title secondary">
          SMART TOOLS
        </div>


        <nav className="dashboard-nav">

          <Link
            to="/dashboard"
            className="nav-item"
          >

            <span className="nav-icon ai-nav-icon">
              ✦
            </span>

            <span>
              AI Insights
            </span>

            <span className="ai-label">
              AI
            </span>

          </Link>

        </nav>


        <div className="sidebar-bottom">


          <div className="sidebar-help">

            <div className="help-icon">
              ?
            </div>

            <div>

              <strong>
                Need help?
              </strong>

              <span>
                Contact support
              </span>

            </div>

          </div>


          <button
            className="logout-button"
            onClick={logout}
          >

            <span>
              ↪
            </span>

            Sign out

          </button>

        </div>

      </aside>


      {/* MAIN */}

      <main className="dashboard-main">


        {/* TOPBAR */}

        <header className="dashboard-topbar">

          <button
            className="mobile-menu"
            onClick={() =>
              setSidebarOpen(true)
            }
          >
            ☰
          </button>


          <div className="topbar-title">

            <div className="breadcrumb">
              Student Portal
              <span>
                /
              </span>
              Dashboard
            </div>

            <h1>
              Dashboard
            </h1>

          </div>


          <div className="topbar-actions">


            <button className="notification-button">

              <span>
                ♧
              </span>

              <i></i>

            </button>


            <div className="topbar-divider">
            </div>


            <div className="topbar-user">

              <div className="avatar">
                {student.full_name
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <div className="topbar-user-info">

                <strong>
                  {student.full_name}
                </strong>

                <span>
                  Student
                </span>

              </div>

              <span className="chevron">
                ▾
              </span>

            </div>

          </div>

        </header>


        {/* CONTENT */}

        <div className="dashboard-content">


          {/* WELCOME */}

          <section className="hero-card">

            <div className="hero-pattern"></div>

            <div className="hero-content">

              <div className="hero-tag">
                <span className="hero-live-dot"></span>
                Academic Year 2026
              </div>

              <h2>
                Good day,{" "}
                {student.full_name
                  .split(" ")[0]}
                !
              </h2>

              <p>
                Here's your academic overview.
                Stay consistent and keep
                progressing toward your goals.
              </p>

              <Link
                to="/profile"
                className="hero-button"
              >
                View my profile
                <span>
                  →
                </span>
              </Link>

            </div>


            <div className="hero-illustration">

              <div className="orbit orbit-one">
              </div>

              <div className="orbit orbit-two">
              </div>

              <div className="floating-card card-one">
                <span>
                  ✓
                </span>
                Attendance
                <strong>
                  {stats.attendance}%
                </strong>
              </div>

              <div className="floating-card card-two">
                <span>
                  ✦
                </span>
                Progress
                <strong>
                  On track
                </strong>
              </div>

              <div className="hero-circle">
                AI
              </div>

            </div>

          </section>


          {/* KPI HEADER */}

          <div className="section-heading">

            <div>

              <h2>
                Academic overview
              </h2>

              <p>
                Your current academic performance at a glance.
              </p>

            </div>

            <span className="updated-label">
              ● Updated just now
            </span>

          </div>


          {/* STAT CARDS */}

          <section className="kpi-grid">


            <div className="kpi-card">

              <div className="kpi-top">

                <div className="kpi-icon purple">
                  ◔
                </div>

                <span className="kpi-trend positive">
                  Healthy
                </span>

              </div>

              <span className="kpi-label">
                Attendance
              </span>

              <strong className="kpi-value">
                {stats.attendance}%
              </strong>

              <div className="progress-track">

                <div
                  className="progress-fill purple-fill"
                  style={{
                    width:
                      `${Math.min(
                        stats.attendance,
                        100
                      )}%`
                  }}
                ></div>

              </div>

              <span className="kpi-foot">
                Overall attendance
              </span>

            </div>


            <div className="kpi-card">

              <div className="kpi-top">

                <div className="kpi-icon blue">
                  ◫
                </div>

                <span className="kpi-trend neutral">
                  Active
                </span>

              </div>

              <span className="kpi-label">
                Enrolled courses
              </span>

              <strong className="kpi-value">
                {stats.courses}
              </strong>

              <span className="kpi-foot spaced">
                Courses this semester
              </span>

            </div>


            <div className="kpi-card">

              <div className="kpi-top">

                <div className="kpi-icon orange">
                  ✓
                </div>

                <span className="kpi-trend warning">
                  Pending
                </span>

              </div>

              <span className="kpi-label">
                Assignments
              </span>

              <strong className="kpi-value">
                {stats.assignments}
              </strong>

              <span className="kpi-foot spaced">
                Total assignments
              </span>

            </div>


            <div className="kpi-card">

              <div className="kpi-top">

                <div className="kpi-icon green">
                  ◈
                </div>

                <span className="kpi-trend positive">
                  Current
                </span>

              </div>

              <span className="kpi-label">
                Semester
              </span>

              <strong className="kpi-value">
                {student.semester}
              </strong>

              <span className="kpi-foot spaced">
                Academic semester
              </span>

            </div>

          </section>


          {/* LOWER GRID */}

          <section className="dashboard-columns">


            {/* QUICK ACTIONS */}

            <div className="content-card">

              <div className="card-header">

                <div>

                  <h3>
                    Quick access
                  </h3>

                  <p>
                    Jump to your most used academic tools.
                  </p>

                </div>

              </div>


              <div className="quick-action-grid">


                <Link
                  to="/attendance"
                  className="quick-action"
                >

                  <div className="quick-action-icon purple">
                    ◔
                  </div>

                  <div>

                    <strong>
                      Attendance
                    </strong>

                    <span>
                      Track your attendance
                    </span>

                  </div>

                  <span className="quick-arrow">
                    →
                  </span>

                </Link>


                <Link
                  to="/courses"
                  className="quick-action"
                >

                  <div className="quick-action-icon blue">
                    ◫
                  </div>

                  <div>

                    <strong>
                      Courses
                    </strong>

                    <span>
                      View enrolled subjects
                    </span>

                  </div>

                  <span className="quick-arrow">
                    →
                  </span>

                </Link>


                <Link
                  to="/assignments"
                  className="quick-action"
                >

                  <div className="quick-action-icon orange">
                    ✓
                  </div>

                  <div>

                    <strong>
                      Assignments
                    </strong>

                    <span>
                      Manage your work
                    </span>

                  </div>

                  <span className="quick-arrow">
                    →
                  </span>

                </Link>


                <Link
                  to="/profile"
                  className="quick-action"
                >

                  <div className="quick-action-icon green">
                    ◉
                  </div>

                  <div>

                    <strong>
                      Profile
                    </strong>

                    <span>
                      Manage your information
                    </span>

                  </div>

                  <span className="quick-arrow">
                    →
                  </span>

                </Link>


              </div>

            </div>


            {/* AI PANEL */}

            <div className="ai-card">

              <div className="ai-card-glow"></div>

              <div className="ai-card-header">

                <div className="ai-title-icon">
                  ✦
                </div>

                <div>

                  <span>
                    SMART INSIGHT
                  </span>

                  <h3>
                    AI Academic Assistant
                  </h3>

                </div>

              </div>


              <div className="ai-message">

                <p>
                  Your attendance is currently at{" "}
                  <strong>
                    {stats.attendance}%
                  </strong>.
                  Keep monitoring your attendance
                  to maintain a healthy academic
                  record.
                </p>

              </div>


              <div className="ai-suggestion">

                <span>
                  ✦
                </span>

                <div>

                  <strong>
                    Personalized insights
                  </strong>

                  <p>
                    More insights will appear as
                    your academic data grows.
                  </p>

                </div>

              </div>


              <button
                className="ai-button"
                onClick={() =>
                  alert(
                    "AI Insights module coming next."
                  )
                }
              >
                Explore AI Insights
                <span>
                  →
                </span>
              </button>

            </div>


          </section>


          {/* STUDENT INFO */}

          <section className="content-card student-summary">

            <div className="card-header">

              <div>

                <h3>
                  Student information
                </h3>

                <p>
                  Your registered academic details.
                </p>

              </div>

              <Link to="/profile">
                View profile →
              </Link>

            </div>


            <div className="student-info-grid">

              <div>
                <span>
                  Full name
                </span>

                <strong>
                  {student.full_name}
                </strong>
              </div>


              <div>
                <span>
                  Register number
                </span>

                <strong>
                  {student.register_number}
                </strong>
              </div>


              <div>
                <span>
                  Department
                </span>

                <strong>
                  {student.department_name}
                </strong>
              </div>


              <div>
                <span>
                  Email
                </span>

                <strong>
                  {student.email}
                </strong>
              </div>


            </div>

          </section>


          <footer className="dashboard-footer">

            <span>
              Academic Intelligence
            </span>

            <span>
              Built for smarter student success
            </span>

          </footer>


        </div>

      </main>

    </div>

  );

}


export default StudentDashboard;