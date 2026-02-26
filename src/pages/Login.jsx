import { useState } from "react";
import { apiPost } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const [form, setForm] = useState({});
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = await apiPost("/auth/login", form);
    login(data.token);
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <input placeholder="Email"
             onChange={(e)=>setForm({...form, email:e.target.value})} />

      <input type="password"
             placeholder="Password"
             onChange={(e)=>setForm({...form, password:e.target.value})} />

      <button>Login</button>
    </form>
  );
}