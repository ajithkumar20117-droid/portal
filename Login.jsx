import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("student@test.com");
  const [password, setPassword] = useState("Student@123");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e) {

    e.preventDefault();

    setError("");
    setLoading(true);

    try {

      const response = await fetch(
        "/api/auth/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            email,
            password
          })
        }
      );

      const data = await response.json();

      console.log("Login response:", data);

      if (!response.ok || !data.success) {

        setError(
          data.message ||
          "Invalid email or password."
        );

        return;
      }

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      navigate("/dashboard");

    } catch (error) {

      console.error(error);

      setError(
        "Unable to connect to the server. Make sure the backend is running."
      );

    } finally {

      setLoading(false);

    }
  }


  return (

    <div className="login-screen">

      {/* LEFT SIDE */}

      <div className="login-visual">

        <div className="visual-background"></div>

        <div className="visual-content">

          <div className="brand-large">

            <div className="brand-symbol">
              AI
            </div>

            <span>
              Academic Intelligence
            </span>

          </div>


          <div className="hero-copy">

            <div className="eyebrow">
              SMART CAMPUS PLATFORM
            </div>

            <h1>
              Your academic
              <span> journey,</span>
              <br />
              intelligently managed.
            </h1>

            <p>
              A unified platform for students to track
              attendance, courses, assignments and
              academic performance in one intelligent
              workspace.
            </p>

          </div>


          <div className="feature-list">

            <div className="feature-item">

              <div className="feature-icon">
                ✓
              </div>

              <div>
                <strong>
                  Real-time Academic Tracking
                </strong>

                <span>
                  Monitor your academic progress instantly
                </span>
              </div>

            </div>


            <div className="feature-item">

              <div className="feature-icon">
                ✦
              </div>

              <div>
                <strong>
                  Intelligent Insights
                </strong>

                <span>
                  Turn academic data into useful insights
                </span>
              </div>

            </div>


            <div className="feature-item">

              <div className="feature-icon">
                ◈
              </div>

              <div>
                <strong>
                  One Student Workspace
                </strong>

                <span>
                  Everything you need in one place
                </span>
              </div>

            </div>

          </div>

        </div>


        <div className="visual-footer">

          <span>
            Academic Intelligence Platform
          </span>

          <span>
            •
          </span>

          <span>
            Student Portal
          </span>

        </div>

      </div>


      {/* RIGHT SIDE */}

      <div className="login-panel">

        <div className="login-wrapper">

          <div className="mobile-brand">

            <div className="brand-symbol">
              AI
            </div>

            <strong>
              Academic Intelligence
            </strong>

          </div>


          <div className="login-heading">

            <div className="welcome-badge">
              <span className="online-dot"></span>
              Student Portal
            </div>

            <h2>
              Welcome back
            </h2>

            <p>
              Sign in to continue to your academic
              dashboard.
            </p>

          </div>


          <form
            className="login-form"
            onSubmit={handleLogin}
          >

            <div className="form-group">

              <label>
                Email address
              </label>

              <div className="input-wrapper">

                <span className="input-icon">
                  @
                </span>

                <input
                  type="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />

              </div>

            </div>


            <div className="form-group">

              <div className="label-row">

                <label>
                  Password
                </label>

                <button
                  type="button"
                  className="forgot-button"
                  onClick={() =>
                    setError(
                      "Please contact your administrator to reset your password."
                    )
                  }
                >
                  Forgot password?
                </button>

              </div>


              <div className="input-wrapper">

                <span className="input-icon">
                  •
                </span>

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword
                    ? "Hide"
                    : "Show"}
                </button>

              </div>

            </div>


            {error && (

              <div className="login-error">

                <span>
                  !
                </span>

                <p>
                  {error}
                </p>

              </div>

            )}


            <button
              className="login-button"
              type="submit"
              disabled={loading}
            >

              {loading ? (

                <>
                  <span className="spinner"></span>
                  Signing in...
                </>

              ) : (

                <>
                  Sign in
                  <span className="arrow">
                    →
                  </span>
                </>

              )}

            </button>

          </form>


          <div className="demo-box">

            <div className="demo-icon">
              i
            </div>

            <div>

              <strong>
                Demo credentials
              </strong>

              <span>
                student@test.com
              </span>

              <span>
                Student@123
              </span>

            </div>

          </div>


          <div className="login-security">

            <span>
              🔒 Secure authentication
            </span>

            <span>
              •
            </span>

            <span>
              Protected student data
            </span>

          </div>


          <div className="copyright">

            © 2026 Academic Intelligence

          </div>

        </div>

      </div>

    </div>

  );
}

export default Login;