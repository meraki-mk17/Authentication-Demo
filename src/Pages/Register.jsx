import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleRegister(e) {
    e.preventDefault();
    setError("");

    if (!name || !email || !password) {
      setError("Please fill all fields");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      const { data: existing } = await axios.get("http://localhost:8001/users", {
        params: { email },
      });
      if (existing.length > 0) {
        setError("An account with this email already exists");
        return;
      }

      await axios.post("http://localhost:8001/users", { name, email, password });
      navigate("/login");
    } catch (err) {
      console.log(err);
      setError("Registration failed!");
    }
  }

  return (
    <div className="auth-page">
      <div className="card">
        <h1>Create Account</h1>
        <p className="subtitle">Join us in a few seconds</p>

        {error && <p className="error">{error}</p>}

        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password (min 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" className="btn">Register</button>
        </form>

        <p className="switch">
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;