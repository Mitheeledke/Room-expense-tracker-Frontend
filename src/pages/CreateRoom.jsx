import { useState } from "react";
import { apiPost } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function CreateRoom() {

  const [form, setForm] = useState({});
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = await apiPost("/auth/create-room", form);
    login(data.token);
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Room</h2>

      <input placeholder="Room Name"
             onChange={(e)=>setForm({...form, roomName:e.target.value})} />

      <input placeholder="Your Name"
             onChange={(e)=>setForm({...form, name:e.target.value})} />

      <input placeholder="Your Email"
             onChange={(e)=>setForm({...form, email:e.target.value})} />

      <input type="password"
             placeholder="Your Password"
             onChange={(e)=>setForm({...form, password:e.target.value})} />
        <input type="password"
             placeholder="Confirm Your Password"
             onChange={(e)=>setForm({...form, confirmPassword:e.target.value})} />
        {
            form.password !== form.confirmPassword && <p style={{color:"red"}}>Passwords do not match</p>
        }
      <button>Create</button>
    </form>
  );
}