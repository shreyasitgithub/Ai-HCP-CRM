import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      padding: "15px",
      background: "#1f2937",
      display: "flex",
      gap: "20px"
    }}>

      <Link style={{color:"white"}} to="/">
        Dashboard
      </Link>

      <Link style={{color:"white"}} to="/log">
        Log Interaction
      </Link>

      <Link style={{color:"white"}} to="/history">
        History
      </Link>

    </nav>
  );
}

export default Navbar;