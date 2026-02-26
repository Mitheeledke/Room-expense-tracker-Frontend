import { useState } from "react";
import { apiPost } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function JoinRoom() {

  const [form, setForm] = useState({});
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = await apiPost("/auth/join-room", form);
    login(data.token);
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Join Room</h2>

      <input placeholder="Join Code"
             onChange={(e)=>setForm({...form, joinCode:e.target.value})} />

      <input placeholder="Name"
             onChange={(e)=>setForm({...form, name:e.target.value})} />

      <input placeholder="Email"
             onChange={(e)=>setForm({...form, email:e.target.value})} />

      <input type="password"
             placeholder="Password"
             onChange={(e)=>setForm({...form, password:e.target.value})} />

      <button>Join</button>
    </form>
  );
}