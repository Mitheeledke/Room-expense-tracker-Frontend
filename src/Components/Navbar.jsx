import { useAuth } from "../context/AuthContext";

export default function Navbar() {

  const { user, logout } = useAuth();

  return (
    <div style={{ background: "#eee", padding: "10px" }}>
      <strong>Room Expense Tracker</strong>

      {user && (
        <span style={{ float: "right" }}>
          Room: {user.roomName} (ID: {user.roomId}) |
          Join Code: {user.joinCode} |
          User: {user.name} (ID: {user.userId}) |
          <button onClick={logout}>Logout</button>
        </span>
      )}
    </div>
  );
}