
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import { Navbar, Container, Nav } from "react-bootstrap";

export default function App() {
  const { accessToken } = useContext(AuthContext);

  return (
    <Router>
      {/* Navigation Bar */}
      <Navbar bg="light" expand="lg" className="shadow-sm mb-4" fixed="top">
        <Container>
          <Navbar.Brand href="/">Expense Tracker</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              {!accessToken && (
                <>
                  <Nav.Link as={NavLink} to="/login">
                    Login
                  </Nav.Link>
                  <Nav.Link as={NavLink} to="/signup">
                    Signup
                  </Nav.Link>
                </>
              )}
              {accessToken && (
                <Nav.Link as={NavLink} to="/">
                  Dashboard
                </Nav.Link>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Routes */}
      <Container>
        <Routes>
        
          <Route path="/login" element={accessToken ? <Dashboard /> : <Login />} />
          <Route path="/signup" element={accessToken ? <Dashboard /> : <Signup />} />
          <Route path="/" element={accessToken ? <Dashboard /> : <Login />} />
        </Routes>
      </Container>
    </Router>
  );
}










// import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
// import { useContext } from "react";
// import { AuthContext } from "./context/AuthContext";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import Dashboard from "./pages/Dashboard";




// export default function App() {
//   const { accessToken } = useContext(AuthContext);

//   return (
//     <Router>
//       <nav>
//         <Link to="/login">Login</Link> | <Link to="/signup">Signup</Link>
//       </nav>
//       <Routes>
//         <Route path="/login" element={accessToken ? <Dashboard /> : <Login />} />
//         <Route path="/signup" element={<Signup />} />
//         <Route path="/" element={accessToken ? <Dashboard /> : <Login />} />
//       </Routes>
//     </Router>
//   );
// }






// import { useContext, useState } from "react";
// import { AuthContext } from "./context/AuthContext";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";

// function Dashboard() {
//   const { user, logout } = useContext(AuthContext);
//   return (
//     <div>
//       <h2>Welcome {user?.email}</h2>
//       <button onClick={logout}>Logout</button>
//     </div>
//   );
// }

// export default function App() {
//   const { accessToken } = useContext(AuthContext);
//   const [showSignup, setShowSignup] = useState(false);

//   if (accessToken) {
//     return <Dashboard />;
//   }

//   return (
//     <div>
//       {showSignup ? <Signup /> : <Login />}
//       <button onClick={() => setShowSignup(!showSignup)}>
//         {showSignup ? "Already have an account? Login" : "No account? Signup"}
//       </button>
//     </div>
//   );
// }









// import { useContext } from "react";
// import { AuthContext } from "./context/AuthContext";
// import Login from "./pages/Login";

// function Dashboard() {
//   const { user, logout } = useContext(AuthContext);
//   return (
//     <div>
//       <h2>Welcome {user?.email}</h2>
//       <button onClick={logout}>Logout</button>
//     </div>
//   );
// }

// export default function App() {
//   const { accessToken } = useContext(AuthContext);

//   return <div>{accessToken ? <Dashboard /> : <Login />}</div>;
// }
