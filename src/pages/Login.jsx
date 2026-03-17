import React, { useState } from "react";
import { loginUser } from "../services/authService";
import { useNavigate } from "react-router-dom";
import Card from "../components/UI/Card";
import Button from "../components/UI/Button";
import Input from "../components/UI/Input";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await loginUser({
        email,
        password
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);
      if (res?.data?.user?.clinic?.name) {
        localStorage.setItem("clinicName", res.data.user.clinic.name);
      } else if (res?.data?.clinic?.name) {
        localStorage.setItem("clinicName", res.data.clinic.name);
      }

      const role = res.data.user.role;

      if (role === "admin") {
        navigate("/dashboard");
      }

      else if (role === "patient") {
        navigate("/patient-dashboard");
      }

      else if (role === "doctor") {
        navigate("/doctor-dashboard");
      }

      else if (role === "receptionist") {
        navigate("/receptionist-dashboard");
      }

    } catch (error) {
      setError(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          "Login failed. Please check your email/password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ui-page" style={{ display: "grid", placeItems: "center" }}>
      <div style={{ width: "min(520px, calc(100% - 48px))" }}>
        <Card paddedLg>
          <div style={{ marginBottom: "14px" }}>
            <h2 style={{ margin: 0, letterSpacing: "-0.02em" }}>Clinic Login</h2>
            <p style={{ margin: "8px 0 0", color: "var(--muted)" }}>
              Sign in to manage your clinic queue.
            </p>
          </div>

          {error ? <div className="ui-alert ui-alertError">{error}</div> : null}

          <div className="ui-stack" style={{ marginTop: "14px" }}>
            <Input
              label="Email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />

            <div>
              <label className="ui-label">Password</label>
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <input
                  className="ui-input"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setShowPassword((s) => !s)}
                  style={{ padding: "10px 12px", whiteSpace: "nowrap" }}
                >
                  {showPassword ? "Hide" : "Show"}
                </Button>
              </div>
            </div>

            <Button
              variant="primary"
              onClick={handleLogin}
              disabled={loading || !email || !password}
            >
              {loading ? "Signing in…" : "Login"}
            </Button>

            <div className="ui-help">
              Use the same account you registered with your clinic code.
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default Login;