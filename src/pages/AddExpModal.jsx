import { useState, useContext, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Alert,
  CircularProgress,
  IconButton,
  InputAdornment,
  Box
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

function AddExpModal() {
  const { user, token } = useContext(AuthContext);
  const [open, setOpen] = useState(false);
  const [groups, setGroups] = useState([]);
  const [formData, setFormData] = useState({
    groupCode: '',
    expense: '',
    name: '',
    date: new Date().toISOString().split('T')[0],
  });
  const [msg, setMsg] = useState({ text: '', variant: '' });
  const [loading, setLoading] = useState(false);

  // fetch groups on modal open
  useEffect(() => {
    if (open && user?.email) {
      axios
        .get(`http://192.168.6.45:3030/api/expense-tracker/get-all-group-by-email?email=${user.email}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => setGroups(res.data || []))
        .catch((err) => {
          console.error(err);
          setGroups([]);
        });
    }
  }, [open, user, token]);

  const handleClose = () => {
    setOpen(false);
    setMsg({ text: '', variant: '' });
    setFormData({ groupCode: '', expense: '', name: '', date: new Date().toISOString().split('T')[0] });
  };

  const handleOpen = () => setOpen(true);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSave = async () => {
    if (!formData.expense || !formData.name || !formData.date) {
      setMsg({ text: 'All fields are required!', variant: 'error' });
      return;
    }

    try {
      setLoading(true);
      const payload = {
        email: user.email,
        groupCode: formData.groupCode || "Not Applicable",
        expense: parseFloat(formData.expense),
        name: formData.name,
        date: formData.date,
      };

      await axios.post('http://192.168.6.45:3030/api/expense-tracker', payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setMsg({ text: 'Expense added successfully!', variant: 'success' });
      setTimeout(() => handleClose(), 1500);
    } catch (err) {
      console.error(err);
      setMsg({ text: 'Error adding expense. Try again!', variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button
        variant="contained"
        onClick={handleOpen}
        sx={{
          borderRadius: '24px',
          px: 3,
          py: 1,
          textTransform: 'none',
          fontWeight: 'bold',
          fontSize: '16px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
          '&:hover': {
            boxShadow: '0 6px 14px rgba(0,0,0,0.15)',
            background: 'linear-gradient(45deg, #1976D2 30%, #03A9F4 90%)',
          }
        }}
      >
        + Add Expenses
      </Button>

      <Dialog 
        open={open} 
        onClose={handleClose} 
        maxWidth="xs" // Changed from "sm" to "xs" for smaller width
        fullWidth
        PaperProps={{
          sx: {
            width: '400px', // Explicitly set width
            maxWidth: '90vw', // Ensure it doesn't overflow on mobile
          }
        }}
      >
        <DialogTitle sx={{ 
          m: 0, 
          p: 2, 
          backgroundColor: '#ffff', 
          color: 'black',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          Add Expense
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{ color: 'gray' }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        
        <DialogContent dividers sx={{ p: 2 }}> {/* Reduced padding */}
          {msg.text && (
            <Alert severity={msg.variant} sx={{ mb: 2 }}>
              {msg.text}
            </Alert>
          )}
          
          {/* First row with two fields */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              select
              fullWidth
              label="Group"
              name="groupCode"
              value={formData.groupCode}
              onChange={handleChange}
              variant="outlined"
              size="small"
            >
              <MenuItem value="">-- Select Group --</MenuItem>
              {groups.map((g) => (
                <MenuItem key={g.groupCode} value={g.groupCode}>
                  {g.groupName}
                </MenuItem>
              ))}
            </TextField>
            
            <TextField
              fullWidth
              type="number"
              label="Expense Amount"
              name="expense"
              placeholder="Enter amount"
              value={formData.expense}
              onChange={handleChange}
              variant="outlined"
              size="small"
              InputProps={{
                startAdornment: <InputAdornment position="start">$</InputAdornment>,
              }}
            />
          
            <TextField
              fullWidth
              type="text"
              label="Name"
              name="name"
              placeholder="Enter name"
              value={formData.name}
              onChange={handleChange}
              variant="outlined"
              size="small"
            />
            
            <TextField
              fullWidth
              type="date"
              label="Date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              variant="outlined"
              size="small"
              InputLabelProps={{
                shrink: true,
              }}
            />
          </Box>
        </DialogContent>
        
        <DialogActions sx={{ p: 2 }}>
          <Button 
            onClick={handleClose} 
            variant="outlined"
            sx={{ borderRadius: '20px', px: 2 }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            variant="contained"
            disabled={loading}
            sx={{ 
              borderRadius: '20px', 
              px: 2,
              background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
            }}
          >
            {loading ? <CircularProgress size={24} /> : 'Save'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default AddExpModal;





// import { useState, useContext, useEffect } from 'react';
// import { Button, Modal, Form, Alert, Row, Col } from 'react-bootstrap';
// import axios from 'axios';
// import { AuthContext } from '../context/AuthContext';

// function AddExpModal() {
//   const { user, token } = useContext(AuthContext);
//   const [show, setShow] = useState(false);
//   const [groups, setGroups] = useState([]); // store groups
//   const [formData, setFormData] = useState({
//     groupCode: '',
//     expense: '',
//     name: '',
//     date: new Date().toISOString().split('T')[0], // autofill today
//   });
//   const [msg, setMsg] = useState({ text: '', variant: '' });
//   const [loading, setLoading] = useState(false);

//   // fetch groups on modal open
//   useEffect(() => {
//     if (show && user?.email) {
//       axios
//         .get(`http://192.168.6.45:3030/api/expense-tracker/get-all-group-by-email?email=${user.email}`, {
//           headers: { Authorization: `Bearer ${token}` },
//         })
//         .then((res) => setGroups(res.data || []))
//         .catch((err) => {
//           console.error(err);
//           setGroups([]);
//         });
//     }
//   }, [show, user, token]);

//   const handleClose = () => {
//     setShow(false);
//     setMsg({ text: '', variant: '' });
//     setFormData({ groupCode: '', expense: '', name: '', date: new Date().toISOString().split('T')[0] });
//   };
//   const handleShow = () => setShow(true);

//   const handleChange = (e) =>
//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleSave = async () => {
//     if (!formData.expense || !formData.name || !formData.date) {
//       setMsg({ text: 'All fields are required!', variant: 'danger' });
//       return;
//     }

//     try {
//       setLoading(true);
//       const payload = {
//         email: user.email,
//         groupCode: formData.groupCode || "Not Applicable", // from dropdown
//         expense: parseFloat(formData.expense),
//         name: formData.name,
//         date: formData.date,
//       };

//       await axios.post('http://192.168.6.45:3030/api/expense-tracker', payload, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       setMsg({ text: 'Expense added successfully!', variant: 'success' });
//       setTimeout(() => handleClose(), 1500);
//     } catch (err) {
//       console.error(err);
//       setMsg({ text: 'Error adding expense. Try again!', variant: 'danger' });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <Button variant="primary" onClick={handleShow} className="rounded-pill px-4 py-2 shadow-sm">
//         + Add Expenses
//       </Button>

//       <Modal show={show} onHide={handleClose} centered>
//         <Modal.Header closeButton>
//           <Modal.Title className="fw-bold">Add Expense</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           {msg.text && <Alert variant={msg.variant}>{msg.text}</Alert>}
//           <Form>
//             <Row className="mb-3">
//               <Col>
//                 <Form.Group controlId="groupCode">
//                   <Form.Label className="fw-semibold">Group</Form.Label>
//                   <Form.Select
//                     name="groupCode"
//                     value={formData.groupCode}
//                     onChange={handleChange}
//                     className="rounded-pill"
//                   >
//                     <option value="">-- Select Group --</option>
//                     {groups.map((g) => (
//                       <option key={g.groupCode} value={g.groupCode}>
//                         {g.groupName}
//                       </option>
//                     ))}
//                   </Form.Select>
//                 </Form.Group>
//               </Col>
//               <Col>
//                 <Form.Group controlId="expense">
//                   <Form.Label className="fw-semibold">Expense Amount</Form.Label>
//                   <Form.Control
//                     type="number"
//                     name="expense"
//                     placeholder="Enter amount"
//                     value={formData.expense}
//                     onChange={handleChange}
//                     className="rounded-pill"
//                   />
//                 </Form.Group>
//               </Col>
//             </Row>

//             <Row className="mb-3">
//               <Col>
//                 <Form.Group controlId="name">
//                   <Form.Label className="fw-semibold">Name</Form.Label>
//                   <Form.Control
//                     type="text"
//                     name="name"
//                     placeholder="Enter name"
//                     value={formData.name}
//                     onChange={handleChange}
//                     className="rounded-pill"
//                   />
//                 </Form.Group>
//               </Col>
//               <Col>
//                 <Form.Group controlId="date">
//                   <Form.Label className="fw-semibold">Date</Form.Label>
//                   <Form.Control
//                     type="date"
//                     name="date"
//                     value={formData.date}
//                     onChange={handleChange}
//                     className="rounded-pill"
//                   />
//                 </Form.Group>
//               </Col>
//             </Row>
//           </Form>
//         </Modal.Body>
//         <Modal.Footer className="d-flex justify-content-between">
//           <Button variant="secondary" onClick={handleClose} className="rounded-pill px-4">
//             Close
//           </Button>
//           <Button
//             variant="primary"
//             onClick={handleSave}
//             className="rounded-pill px-4"
//             disabled={loading}
//           >
//             {loading ? 'Saving...' : 'Save'}
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </>
//   );
// }

// export default AddExpModal;










// import { useState, useContext } from 'react';
// import { Button, Modal, Form, Alert, Row, Col } from 'react-bootstrap';
// import axios from 'axios';
// import { AuthContext } from '../context/AuthContext';

// function AddExpModal() {
//   const { user, token } = useContext(AuthContext);
//   const [show, setShow] = useState(false);
//   const [formData, setFormData] = useState({
//     groupCode: '',
//     expense: '',
//     name: '',
//     date: new Date().toISOString().split('T')[0], // autofill today
//   });
//   const [msg, setMsg] = useState({ text: '', variant: '' });
//   const [loading, setLoading] = useState(false);

//   const handleClose = () => {
//     setShow(false);
//     setMsg({ text: '', variant: '' });
//     setFormData({ groupCode: '', expense: '', name: '', date: new Date().toISOString().split('T')[0] });
//   };
//   const handleShow = () => setShow(true);

//   const handleChange = (e) =>
//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleSave = async () => {
//     if (!formData.expense || !formData.name || !formData.date) {
//       setMsg({ text: 'All fields are required!', variant: 'danger' });
//       return;
//     }

//     try {
//       setLoading(true);
//       const payload = {
//         email: user.email,
//         groupCode: formData.groupCode || "Not Applicable", // optional
//         expense: parseFloat(formData.expense),
//         name: formData.name,
//         date: formData.date,
//       };

//       await axios.post('http://192.168.6.45:3030/api/expense-tracker', payload, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       setMsg({ text: 'Expense added successfully!', variant: 'success' });
//       setTimeout(() => handleClose(), 1500);
//     } catch (err) {
//       console.error(err);
//       setMsg({ text: 'Error adding expense. Try again!', variant: 'danger' });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <Button variant="primary" onClick={handleShow} className="rounded-pill px-4 py-2 shadow-sm">
//         + Add Expenses
//       </Button>

//       <Modal show={show} onHide={handleClose} centered>
//         <Modal.Header closeButton>
//           <Modal.Title className="fw-bold">Add Expense</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           {msg.text && <Alert variant={msg.variant}>{msg.text}</Alert>}
//           <Form>
//             <Row className="mb-3">
//               <Col>
//                 <Form.Group controlId="groupCode">
//                   <Form.Label className="fw-semibold">Group Code</Form.Label>
//                   <Form.Control
//                     type="text"
//                     name="groupCode"
//                     placeholder="Enter group code"
//                     value={formData.groupCode}
//                     onChange={handleChange}
//                     className="rounded-pill"
//                   />
//                 </Form.Group>
//               </Col>
//               <Col>
//                 <Form.Group controlId="expense">
//                   <Form.Label className="fw-semibold">Expense Amount</Form.Label>
//                   <Form.Control
//                     type="number"
//                     name="expense"
//                     placeholder="Enter amount"
//                     value={formData.expense}
//                     onChange={handleChange}
//                     className="rounded-pill"
//                   />
//                 </Form.Group>
//               </Col>
//             </Row>

//             <Row className="mb-3">
//               <Col>
//                 <Form.Group controlId="name">
//                   <Form.Label className="fw-semibold">Name</Form.Label>
//                   <Form.Control
//                     type="text"
//                     name="name"
//                     placeholder="Enter name"
//                     value={formData.name}
//                     onChange={handleChange}
//                     className="rounded-pill"
//                   />
//                 </Form.Group>
//               </Col>
//               <Col>
//                 <Form.Group controlId="date">
//                   <Form.Label className="fw-semibold">Date</Form.Label>
//                   <Form.Control
//                     type="date"
//                     name="date"
//                     value={formData.date}
//                     onChange={handleChange}
//                     className="rounded-pill"
//                   />
//                 </Form.Group>
//               </Col>
//             </Row>
//           </Form>
//         </Modal.Body>
//         <Modal.Footer className="d-flex justify-content-between">
//           <Button variant="secondary" onClick={handleClose} className="rounded-pill px-4">
//             Close
//           </Button>
//           <Button
//             variant="primary"
//             onClick={handleSave}
//             className="rounded-pill px-4"
//             disabled={loading}
//           >
//             {loading ? 'Saving...' : 'Save'}
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </>
//   );
// }

// export default AddExpModal;









// import { useState, useContext } from 'react';
// import { Button, Modal, Form, Alert } from 'react-bootstrap';
// import axios from 'axios';
// import { AuthContext } from '../context/AuthContext';

// function AddExpModal() {
//   const { user, token } = useContext(AuthContext);
//   const [show, setShow] = useState(false);
//   const [formData, setFormData] = useState({
//     groupCode: '',
//     expense: '',
//     name: '',
//     date: new Date().toISOString().split('T')[0], // auto-fill today
//   });
//   const [msg, setMsg] = useState({ text: '', variant: '' });
//   const [loading, setLoading] = useState(false);

//   const handleClose = () => {
//     setShow(false);
//     setMsg({ text: '', variant: '' });
//     setFormData({ groupCode: '', expense: '', name: '', date: '' });
//   };
//   const handleShow = () => setShow(true);

//   const handleChange = (e) =>
//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleSave = async () => {
//     if (!formData.groupCode || !formData.expense || !formData.name || !formData.date) {
//       setMsg({ text: 'All fields are required!', variant: 'danger' });
//       return;
//     }

//     try {
//       setLoading(true);
//       const payload = {
//         email: user.email,
//         groupCode: formData.groupCode,
//         expense: parseFloat(formData.expense),
//         name: formData.name,
//         date: formData.date,
//       };

//       await axios.post('http://192.168.6.45:3030/api/expense-tracker', payload, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       setMsg({ text: 'Expense added successfully!', variant: 'success' });
//       setTimeout(() => handleClose(), 1500);
//     } catch (err) {
//       console.error(err);
//       setMsg({ text: 'Error adding expense. Try again!', variant: 'danger' });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <Button variant="primary" onClick={handleShow} className="rounded-pill px-4 py-2 shadow-sm">
//         + Add Expenses
//       </Button>

//       <Modal show={show} onHide={handleClose} centered>
//         <Modal.Header closeButton>
//           <Modal.Title className="fw-bold">Add Expense</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           {msg.text && <Alert variant={msg.variant}>{msg.text}</Alert>}
//           <Form>
//             <Form.Group className="mb-3" controlId="groupCode">
//               <Form.Label className="fw-semibold">Group Code</Form.Label>
//               <Form.Control
//                 type="text"
//                 name="groupCode"
//                 placeholder="Enter group code"
//                 value={formData.groupCode}
//                 onChange={handleChange}
//                 className="rounded-pill"
//               />
//             </Form.Group>

//             <Form.Group className="mb-3" controlId="expense">
//               <Form.Label className="fw-semibold">Expense Amount</Form.Label>
//               <Form.Control
//                 type="number"
//                 name="expense"
//                 placeholder="Enter amount"
//                 value={formData.expense}
//                 onChange={handleChange}
//                 className="rounded-pill"
//               />
//             </Form.Group>

//             <Form.Group className="mb-3" controlId="name">
//               <Form.Label className="fw-semibold">Name</Form.Label>
//               <Form.Control
//                 type="text"
//                 name="name"
//                 placeholder="Enter name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 className="rounded-pill"
//               />
//             </Form.Group>

//             <Form.Group className="mb-3" controlId="date">
//               <Form.Label className="fw-semibold">Date</Form.Label>
//               <Form.Control
//                 type="date"
//                 name="date"
//                 value={formData.date}
//                 onChange={handleChange}
//                 className="rounded-pill"
//               />
//             </Form.Group>
//           </Form>
//         </Modal.Body>
//         <Modal.Footer className="d-flex justify-content-between">
//           <Button variant="secondary" onClick={handleClose} className="rounded-pill px-4">
//             Close
//           </Button>
//           <Button
//             variant="primary"
//             onClick={handleSave}
//             className="rounded-pill px-4"
//             disabled={loading}
//           >
//             {loading ? 'Saving...' : 'Save'}
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </>
//   );
// }

// export default AddExpModal;










// import { useState, useContext } from 'react';
// import Button from 'react-bootstrap/Button';
// import Modal from 'react-bootstrap/Modal';
// import Form from 'react-bootstrap/Form';
// import axios from 'axios';
// import { AuthContext } from '../context/AuthContext';

// function AddExpModal() {
//   const { user, token } = useContext(AuthContext); // get user email and token
//   const [show, setShow] = useState(false);
//   const [formData, setFormData] = useState({
//     groupCode: '',
//     expense: '',
//     name: '',
//     date: '',
//   });

//   const handleClose = () => setShow(false);
//   const handleShow = () => setShow(true);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSave = async () => {
//     try {
//       const payload = {
//         email: user.email, // dynamic from logged-in user
//         groupCode: formData.groupCode,
//         expense: parseFloat(formData.expense),
//         name: formData.name,
//         date: formData.date,
//       };

//       await axios.post('http://192.168.6.45:3030/api/expense-tracker', payload, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       alert('Expense added successfully!');
//       handleClose();
//       // optionally, you can trigger a refresh in the parent component
//     } catch (err) {
//       console.error(err);
//       alert('Error adding expense');
//     }
//   };

//   return (
//     <>
//       <Button variant="primary" onClick={handleShow}>
//         Add Expenses
//       </Button>

//       <Modal show={show} onHide={handleClose}>
//         <Modal.Header closeButton>
//           <Modal.Title>Add Expense</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           <Form>
//             <Form.Group className="mb-3">
//               <Form.Label>Group Code</Form.Label>
//               <Form.Control
//                 type="text"
//                 name="groupCode"
//                 value={formData.groupCode}
//                 onChange={handleChange}
//               />
//             </Form.Group>
//             <Form.Group className="mb-3">
//               <Form.Label>Expense</Form.Label>
//               <Form.Control
//                 type="number"
//                 name="expense"
//                 value={formData.expense}
//                 onChange={handleChange}
//               />
//             </Form.Group>
//             <Form.Group className="mb-3">
//               <Form.Label>Name</Form.Label>
//               <Form.Control
//                 type="text"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//               />
//             </Form.Group>
//             <Form.Group className="mb-3">
//               <Form.Label>Date</Form.Label>
//               <Form.Control
//                 type="date"
//                 name="date"
//                 value={formData.date}
//                 onChange={handleChange}
//               />
//             </Form.Group>
//           </Form>
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={handleClose}>
//             Close
//           </Button>
//           <Button variant="primary" onClick={handleSave}>
//             Save
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </>
//   );
// }

// export default AddExpModal;









// import { useState } from 'react';
// import Button from 'react-bootstrap/Button';
// import Modal from 'react-bootstrap/Modal';

// function AddExpModal() {
//   const [show, setShow] = useState(false);

//   const handleClose = () => setShow(false);
//   const handleShow = () => setShow(true);

//   return (
//     <>
//       <Button variant="primary" onClick={handleShow}>
//         Add Expenses
//       </Button>

//       <Modal show={show} onHide={handleClose}>
//         <Modal.Header closeButton>
//           <Modal.Title>Modal heading</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>Woohoo, you are reading this text in a modal!</Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={handleClose}>
//             Close
//           </Button>
//           <Button variant="primary" onClick={handleClose}>
//             Save Changes
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </>
//   );
// }

// export default AddExpModal;