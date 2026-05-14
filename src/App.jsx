import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import "./App.css";

function Header() {
  return (
    <header className="header">
      <h1>🌍 Country Peek</h1>
    </header>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Routes path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;