import React from "react";

function Sign({ onGoBackToLogin }) {
  return (
    <>
      <nav className="navbar" style={{ backgroundColor: "#e3f2fd" }}>
        <div className="container-fluid">
          <a className="navbar-brand mb-lg h1" href="#">
            ShopIt.Com
          </a>
        </div>
      </nav>

      <div style={styles.body}>
        <div style={styles.container}>
          <h2>Sign-Up</h2>
          <form>
            <input
              type="text"
              placeholder="Username"
              style={styles.input}
              required
            />
            <input
              type="email"
              placeholder="Email-Id"
              style={styles.input}
              required
            />
            <input
              type="number"
              placeholder="Phone Number"
              style={styles.input}
              required
            />
            <input
              type="text"
              placeholder="Address"
              style={styles.input}
              required
            />
            <input
              type="password"
              placeholder="Password"
              style={styles.input}
              required
            />
            <input
              type="password"
              placeholder="Confirm Password"
              style={styles.input}
              required
            />
            <button type="submit" style={styles.button}>
              Submit
            </button>
          </form>
          <a
    
            onClick={onGoBackToLogin}
          >
            Go Back to Login
          </a>
        </div>
      </div>
    </>
  );
}

const styles = {
  body: {
    margin: 0,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundColor: "#f0f0f0",
    fontFamily: "Arial, sans-serif",
  },
  container: {
    backgroundColor: "#e3f2fd",
    border: "2px solid #ccc",
    borderRadius: "8px",
    padding: "20px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    width: "500px",
    textAlign: "center",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    border: "1px solid #ccc",
    borderRadius: "4px",
  },
  button: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer"
  },
};

export default Sign;
