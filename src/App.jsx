import { BrowserRouter , Routes, Route } from "react-router-dom";
import ProtectedRoute from "./Components/ProtectedRoute";
import Navbar from "./Components/Navbar"; 
import Login from "./pages/Login";
import CreateRoom from "./pages/CreateRoom";
import JoinRoom from "./pages/JoinRoom";

import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";
import Presence from "./pages/Presence";
import Settlement from "./pages/Settlement"; 

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/create-room" element={<CreateRoom />} />
        <Route path="/join-room" element={<JoinRoom />} />
        
        {/* Protected Routes */}

        {/* Public */}
        <Route path="/" element={
          <ProtectedRoute>
            <Navbar />
            <Dashboard />
          </ProtectedRoute>
        } />

        <Route path="/expenses" element={
          <ProtectedRoute>
            <Navbar />
            <Expenses />
          </ProtectedRoute>
        } />

        <Route path="/presence" element={
          <ProtectedRoute>
            <Navbar />
            <Presence />
          </ProtectedRoute>
        } />

        <Route path="/settlement" element={
          <ProtectedRoute>
            <Navbar />
            <Settlement />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}
export default App;