import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./Navbar";
import Content from "./Content";
import Footer from "./Footer";
import Show from "./Show";

function App() {
  return (
    <div className="app-container">
      <Router>
        <Navbar />

        <div className="content-wrap">
          <Routes>
            <Route path="/" element={<Content />} />
            <Route path="/listing/:id" element={<Show />} />
          </Routes>
        </div>

        <Footer />
      </Router>
    </div>
  );
}

export default App;
