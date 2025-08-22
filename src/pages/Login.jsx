import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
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
import { Email, Lock, Visibility, VisibilityOff } from "@mui/icons-material";

export default function Login() {
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const [severity, setSeverity] = useState("success");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(form.email, form.password);
      setSeverity("success");
      setMsg("Login successful!");
    } catch {
      setSeverity("error");
      setMsg("Invalid credentials");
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
            p: 3,
          }}
        >
          <CardContent>
            <Typography
              variant="h4"
              align="center"
              fontWeight="bold"
              gutterBottom
              color="primary"
            >
              Welcome Back
            </Typography>
            <Typography
              variant="body2"
              align="center"
              sx={{ mb: 3, color: "text.secondary" }}
            >
              Please login to continue
            </Typography>

            {msg && (
              <Alert severity={severity} sx={{ mb: 2 }}>
                {msg}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              {/* Email */}
              <TextField
                fullWidth
                label="Email Address"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                margin="normal"
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email />
                    </InputAdornment>
                  ),
                }}
              />

              {/* Password */}
              <TextField
                fullWidth
                label="Password"
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                margin="normal"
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
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              {/* Button */}
              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                sx={{
                  mt: 3,
                  borderRadius: "50px",
                  textTransform: "none",
                  fontWeight: "bold",
                  py: 1.5,
                  background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
                }}
              >
                Login
              </Button>
            </form>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}









// import { useContext, useState } from "react";
// import { AuthContext } from "../context/AuthContext";
// import { Container, Row, Col, Form, Button, Card, Alert } from "react-bootstrap";

// export default function Login() {
//   const { login } = useContext(AuthContext);
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [msg, setMsg] = useState("");
//   const [variant, setVariant] = useState("success");

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await login(form.email, form.password);
//       setVariant("success");
//       setMsg("Login successful!");
//     } catch {
//       setVariant("danger");
//       setMsg("Invalid credentials");
//     }
//   };

//   return (
//     <Container className="d-flex justify-content-center align-items-center vh-100">
//       <Row className="w-100">
//         <Col md={{ span: 6, offset: 3 }}>
//           <Card className="p-4 shadow-lg rounded-4">
//             <Card.Body>
//               <h2 className="text-center mb-4">Login</h2>
//               {msg && <Alert variant={variant}>{msg}</Alert>}
//               <Form onSubmit={handleSubmit}>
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
//                   variant="primary"
//                   type="submit"
//                   className="w-100 rounded-pill"
//                 >
//                   Login
//                 </Button>
//               </Form>
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>
//     </Container>
//   );
// }











// import { useContext, useState } from "react";
// import { AuthContext } from "../context/AuthContext";

// export default function Login() {
//   const { login } = useContext(AuthContext);
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [msg, setMsg] = useState("");

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await login(form.email, form.password);
//       setMsg("Login successful!");
//     } catch {
//       setMsg("Invalid credentials");
//     }
//   };

//   return (
//     <div>
//       <h2>Login</h2>
//       <form onSubmit={handleSubmit}>
//         <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
//         <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} />
//         <button type="submit">Login</button>
//       </form>
//       <p>{msg}</p>
//     </div>
//   );
// }
