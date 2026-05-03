import MortgageCalculator from "./components/MortgageCalculator";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import MapView from "./components/MapView";
import Login from "./components/Login";
import Signup from "./components/Signup";

function App() {

  const properties = [
    {
      title: "2BHK Apartment",
      price: "₹45L",
      position: [17.385, 78.486],
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
      link: "https://www.aparnaconstructions.com/project/apartments"
    },
    {
      title: "Luxury Villa",
      price: "₹2.5Cr",
      position: [17.39, 78.48],
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      link: "https://www.mayureevillas.com/"
    }
  ];

  return (
    <Router>

      {/* NAVBAR */}
      <div style={{
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        borderBottom: "1px solid #eee",
        background: "white"
      }}>
        <h2>🏡 StayFinder</h2>

        <div>
          <Link to="/login">
            <button style={{ marginRight: "10px" }}>Login</button>
          </Link>

          <Link to="/signup">
            <button>Signup</button>
          </Link>
        </div>
      </div>

      <Routes>

        {/* HOME PAGE */}
        <Route path="/" element={
          <div style={{ background: "#f8f9fa" }}>

            {/* MAP */}
            <div style={{ padding: "20px" }}>
              <h2>Explore on Map</h2>
              <MapView />
            </div>

            {/* PROPERTIES */}
            <div style={{ padding: "20px" }}>
              <h2>Available Properties</h2>

              {properties.map((prop, index) => (
                <a
                  key={index}
                  href={prop.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: "none", color: "black" }}
                >
                  <div style={{
                    border: "1px solid #ddd",
                    padding: "10px",
                    marginBottom: "15px",
                    borderRadius: "10px",
                    background: "white",
                    cursor: "pointer",
                    boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
                  }}>
                    <img
                      src={prop.image}
                      alt="property"
                      style={{ width: "100%", maxWidth: "300px", borderRadius: "10px" }}
                    />
                    <h3>{prop.title}</h3>
                    <p>{prop.price}</p>
                  </div>
                </a>
              ))}

            </div>

            {/* EMI CALCULATOR */}
            <div style={{ padding: "20px" }}>
              <MortgageCalculator />
            </div>

          </div>
        } />

        {/* LOGIN PAGE */}
        <Route path="/login" element={<Login />} />

        {/* SIGNUP PAGE */}
        <Route path="/signup" element={<Signup />} />

      </Routes>

    </Router>
  );
}

export default App;