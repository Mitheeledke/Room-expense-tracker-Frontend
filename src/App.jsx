import { BrowserRouter , Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";
import Presence from "./pages/Presence";
import Settlement from "./pages/Settlement"; 

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/expenses" element={<Expenses />}/>
        <Route path="/presence" element={<Presence />}/>
        <Route path="/settlement" element={<Settlement />}/>
      </Routes>
    </BrowserRouter>
  );
}
export default App;