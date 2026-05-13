import { BrowserRouter, Routes, Route } from "react-router-dom";

function Header() {
  return (
    <div
      style={{
        background: "black",
        color: "white",
        padding: "20px",
        textAlign: "center",
      }}
    >
      <h1>🌍 Country Peek</h1>
    </div>
  );
}

function Home() {
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
      }}
    >
      <h2>Home Page Working ✅</h2>

      <input
        type="text"
        placeholder="Search countries..."
        style={{
          padding: "10px",
          width: "300px",
          marginTop: "20px",
          borderRadius: "5px",
          border: "1px solid gray",
          fontSize: "16px",
        }}
      />

      <div
        style={{
          marginTop: "40px",
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            width: "200px",
            padding: "20px",
            background: "white",
            borderRadius: "10px",
            boxShadow: "0 0 10px rgba(0,0,0,0.1)",
          }}
        >
          <h3>🇮🇳 India</h3>
          <p>Capital: New Delhi</p>
        </div>

        <div
          style={{
            width: "200px",
            padding: "20px",
            background: "white",
            borderRadius: "10px",
            boxShadow: "0 0 10px rgba(0,0,0,0.1)",
          }}
        >
          <h3>🇺🇸 USA</h3>
          <p>Capital: Washington D.C.</p>
        </div>

        <div
          style={{
            width: "200px",
            padding: "20px",
            background: "white",
            borderRadius: "10px",
            boxShadow: "0 0 10px rgba(0,0,0,0.1)",
          }}
        >
          <h3>🇯🇵 Japan</h3>
          <p>Capital: Tokyo</p>
        </div>
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>404 Page Not Found</h1>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;