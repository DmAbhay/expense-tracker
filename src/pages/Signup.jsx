
import { useState } from "react";
import {
  Container,
  Box,
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  Alert,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Email, Lock, Person, Visibility, VisibilityOff } from "@mui/icons-material";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");
  const [severity, setSeverity] = useState("success");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:3030/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        setSeverity("success");
        setMsg("Signup successful! Please login.");
        setForm({ name: "", email: "", password: "" });
      } else {
        const errorText = await response.text();
        setSeverity("error");
        setMsg("Signup failed: " + errorText);
      }
    } catch (err) {
      setSeverity("error");
      setMsg("Something went wrong. Please try again.");
    }
  };

  return (

    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #ffff 0%, #ffff 100%)",
        p: 2,
      }}
    >

    <Container maxWidth="xs">
      <Card
        sx={{
            borderRadius: 4,
            boxShadow: 6,
            backdropFilter: "blur(10px)",
            p: 2,
          }}
      >
        <CardContent>
          <Typography variant="h4" align="center" gutterBottom>
            Signup
          </Typography>

          {msg && (
            <Alert severity={severity} sx={{ mb: 2 }}>
              {msg}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              margin="normal"
              label="Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Person />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              margin="normal"
              label="Email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              margin="normal"
              label="Password"
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword((prev) => !prev)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="success"
              sx={{ mt: 3, borderRadius: "30px", py: 1.2 }}
            >
              Signup
            </Button>
          </Box>

          <Typography align="center" sx={{ mt: 2 }}>
            Already have an account?{" "}
            <a href="/login" style={{ fontWeight: "bold", color: "#1976d2" }}>
              Login
            </a>
          </Typography>
        </CardContent>
      </Card>
    </Container>
    </Box>
  );
}










// import { useState } from "react";
// import { Container, Row, Col, Form, Button, Card, Alert } from "react-bootstrap";

// export default function Signup() {
//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const [msg, setMsg] = useState("");
//   const [variant, setVariant] = useState("success");

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await fetch("http://localhost:3030/api/auth/signup", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form),
//       });

//       if (response.ok) {
//         setVariant("success");
//         setMsg("Signup successful! Please login.");
//         setForm({ name: "", email: "", password: "" }); // reset form
//       } else {
//         const errorText = await response.text();
//         setVariant("danger");
//         setMsg("Signup failed: " + errorText);
//       }
//     } catch (err) {
//       setVariant("danger");
//       setMsg("Something went wrong. Please try again.");
//     }
//   };

//   return (
//     <Container className="d-flex justify-content-center align-items-center vh-100">
//       <Row className="w-100">
//         <Col md={{ span: 6, offset: 3 }}>
//           <Card className="p-4 shadow-lg rounded-4">
//             <Card.Body>
//               <h2 className="text-center mb-4">Signup</h2>
//               {msg && <Alert variant={variant}>{msg}</Alert>}
//               <Form onSubmit={handleSubmit}>
//                 <Form.Group className="mb-3" controlId="formName">
//                   <Form.Label>Name</Form.Label>
//                   <Form.Control
//                     type="text"
//                     placeholder="Enter your name"
//                     name="name"
//                     value={form.name}
//                     onChange={handleChange}
//                     required
//                   />
//                 </Form.Group>

//                 <Form.Group className="mb-3" controlId="formEmail">
//                   <Form.Label>Email address</Form.Label>
//                   <Form.Control
//                     type="email"
//                     placeholder="Enter email"
//                     name="email"
//                     value={form.email}
//                     onChange={handleChange}
//                     required
//                   />
//                 </Form.Group>

//                 <Form.Group className="mb-3" controlId="formPassword">
//                   <Form.Label>Password</Form.Label>
//                   <Form.Control
//                     type="password"
//                     placeholder="Password"
//                     name="password"
//                     value={form.password}
//                     onChange={handleChange}
//                     required
//                   />
//                 </Form.Group>

//                 <Button
//                   variant="success"
//                   type="submit"
//                   className="w-100 rounded-pill"
//                 >
//                   Signup
//                 </Button>
//               </Form>
//               <p className="text-center mt-3">
//                 Already have an account?{" "}
//                 <a href="/login" className="fw-bold">
//                   Login
//                 </a>
//               </p>
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>
//     </Container>
//   );
// }








// import { useState } from "react";

// export default function Signup() {
//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const [msg, setMsg] = useState("");

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const response = await fetch("http://localhost:3030/api/auth/signup", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(form),
//     });

//     if (response.ok) {
//       setMsg("Signup successful! Please login.");
//     } else {
//       setMsg("Signup failed: " + (await response.text()));
//     }
//   };

//   return (
//     <div>
//       <h2>Signup</h2>
//       <form onSubmit={handleSubmit}>
//         <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
//         <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
//         <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} />
//         <button type="submit">Signup</button>
//       </form>
//       <p>{msg}</p>
//     </div>
//   );
// }
