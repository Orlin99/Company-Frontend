import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./components/dashboard/Dashboard";
import ContactDetails from "./components/contact-details/ContactDetails";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/project-quote" element={<ContactDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
