import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import useAuth from "../Hooks/useAuth";

function Login() {
  const navigate = useNavigate();
  const { dispatch } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleLogin(e) {
    e.preventDefault();
    setError("");

    try {
      const { data } = await axios.get("http://localhost:8001/users", {
        params: { email },
      });

      const user = data.find((u) => u.password === password);

      if (!user) {
        setError("Invalid email or password");
        return;
      }

      const { password: _pw, ...safeUser } = user;
      dispatch({ type: "LOGIN", payload: safeUser });
      localStorage.setItem("loggedUser", JSON.stringify(safeUser));
      navigate("/dashboard");
    } catch (err) {
      console.log(err);
      setError("Something went wrong. Is JSON Server running?");
    }
  }

  return (
    <div className="auth-page">
      <div className="card">
        <h1>Welcome Back</h1>
        <p className="subtitle">Login to your account</p>

        {error && <p className="error">{error}</p>}

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="btn">Login</button>
        </form>

        <p className="switch">
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;