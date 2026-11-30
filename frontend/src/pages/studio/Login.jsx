import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiPost, setToken } from "../../lib/auth.js";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    setError("");
    try {
      const response = await apiPost("/auth/login", { email, password });
      setToken(response.token);
      navigate("/studio");
    } catch {
      setError("Invalid email or password.");
    }
  }

  return (
    <main className="studio-login">
      <form className="studio-login__card" onSubmit={submit}>
        <img src="/brand/vb-logo.svg" alt="Velvet Bloom Deluxe" />
        <h1>Velvet Bloom Studio</h1>
        <input type="email" placeholder="Email address" value={email} onChange={(event) => setEmail(event.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        <button className="btn" type="submit">Sign In</button>
        {error && <p className="studio-error">{error}</p>}
      </form>
    </main>
  );
}
