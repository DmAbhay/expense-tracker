import { useState, useContext } from "react";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Alert,
  CircularProgress,
  IconButton,
  Collapse,
  Box,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

function AddGroupModal() {
  const { user, token } = useContext(AuthContext);
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("create"); // "create" or "join"
  const [groupName, setGroupName] = useState("");
  const [groupCode, setGroupCode] = useState("");
  const [msg, setMsg] = useState({ text: "", variant: "" });
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    setOpen(false);
    setMsg({ text: "", variant: "" });
    setGroupName("");
    setGroupCode("");
    setMode("create");
  };

  const handleOpen = () => setOpen(true);

  const handleSave = async () => {
    try {
      setLoading(true);
      let payload = {};
      let url = "";

      if (mode === "create") {
        if (!groupName.trim()) {
          setMsg({ text: "Group name is required!", variant: "error" });
          return;
        }
        payload = { email: user.email, groupName: groupName.trim() };
        url = "http://192.168.6.45:3030/api/expense-tracker/add-group";
      } else {
        if (!groupCode.trim()) {
          setMsg({ text: "Group code is required!", variant: "error" });
          return;
        }
        payload = { email: user.email, groupCode: groupCode.trim() };
        url = "http://192.168.6.45:3030/api/expense-tracker/join-existing-group";
      }

      await axios.post(url, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setMsg({
        text:
          mode === "create"
            ? "Group created successfully!"
            : "Joined group successfully!",
        variant: "success",
      });
      setTimeout(() => handleClose(), 1200);
    } catch (err) {
      console.error(err);
      setMsg({ text: "Error. Try again!", variant: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Trigger button */}
      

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
        + Create / Join Group
      </Button>

      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="xs"
        PaperProps={{
          sx: { borderRadius: 2, p: 1 },
        }}
      >
        <DialogTitle
          sx={{
            fontSize: "1rem",
            fontWeight: "bold",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            py: 1,
          }}
        >
          {mode === "create" ? "Create Group" : "Join Group"}
          <IconButton onClick={handleClose} size="small">
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers sx={{ py: 1.5 }}>
          <Collapse in={Boolean(msg.text)}>
            <Alert
              severity={msg.variant}
              onClose={() => setMsg({ text: "", variant: "" })}
              sx={{ mb: 1, fontSize: "0.8rem", py: 0 }}
            >
              {msg.text}
            </Alert>
          </Collapse>

          <Box display="flex" justifyContent="center" mb={2}>
            <ToggleButtonGroup
              size="small"
              color="primary"
              exclusive
              value={mode}
              onChange={(e, val) => val && setMode(val)}
            >
              <ToggleButton value="create" sx={{ px: 2 }}>
                Create
              </ToggleButton>
              <ToggleButton value="join" sx={{ px: 2 }}>
                Join
              </ToggleButton>
            </ToggleButtonGroup>
          </Box>

          {mode === "create" ? (
            <TextField
              fullWidth
              size="small"
              label="Group Name"
              placeholder="Enter name"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              margin="dense"
            />
          ) : (
            <TextField
              fullWidth
              size="small"
              label="Group Code"
              placeholder="Enter code"
              value={groupCode}
              onChange={(e) => setGroupCode(e.target.value)}
              margin="dense"
            />
          )}
        </DialogContent>

        <DialogActions sx={{ px: 2, py: 1 }}>
          <Button
            variant="outlined"
            size="small"
            onClick={handleClose}
            sx={{ borderRadius: "30px", textTransform: "none", fontSize: "0.8rem" }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            size="small"
            onClick={handleSave}
            disabled={loading}
            sx={{
              borderRadius: "30px",
              px: 2.5,
              fontSize: "0.8rem",
              textTransform: "none",
            }}
          >
            {loading ? (
              <CircularProgress size={18} sx={{ color: "white" }} />
            ) : (
              "Save"
            )}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default AddGroupModal;








// import { useState, useContext } from 'react';
// import { Button, Modal, Form, Alert, ToggleButtonGroup, ToggleButton } from 'react-bootstrap';
// import axios from 'axios';
// import { AuthContext } from '../context/AuthContext';

// function AddGroupModal() {
//   const { user, token } = useContext(AuthContext);
//   const [show, setShow] = useState(false);
//   const [mode, setMode] = useState("create"); // "create" or "join"
//   const [groupName, setGroupName] = useState('');
//   const [groupCode, setGroupCode] = useState('');
//   const [msg, setMsg] = useState({ text: '', variant: '' });
//   const [loading, setLoading] = useState(false);

//   const handleClose = () => {
//     setShow(false);
//     setMsg({ text: '', variant: '' });
//     setGroupName('');
//     setGroupCode('');
//     setMode("create");
//   };

//   const handleShow = () => setShow(true);

//   const handleSave = async () => {
//     try {
//       setLoading(true);
//       let payload = {};
//       let url = "";

//       if (mode === "create") {
//         if (!groupName.trim()) {
//           setMsg({ text: 'Group name is required!', variant: 'danger' });
//           return;
//         }
//         payload = { email: user.email, groupName: groupName.trim() };
//         url = "http://192.168.6.45:3030/api/expense-tracker/add-group";
//       } else {
//         if (!groupCode.trim()) {
//           setMsg({ text: 'Group code is required!', variant: 'danger' });
//           return;
//         }
//         payload = { email: user.email, groupCode: groupCode.trim() };
//         url = "http://192.168.6.45:3030/api/expense-tracker/join-existing-group";
//       }

//       await axios.post(url, payload, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       setMsg({
//         text: mode === "create" ? 'Group created successfully!' : 'Joined group successfully!',
//         variant: 'success',
//       });
//       setTimeout(() => handleClose(), 1500);
//     } catch (err) {
//       console.error(err);
//       setMsg({ text: 'Error. Try again!', variant: 'danger' });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       {/* Single button */}
//       <Button
//         variant="primary"
//         onClick={handleShow}
//         className="rounded-pill px-4 py-2 shadow-sm"
//       >
//         Create / Join Group
//       </Button>

//       <Modal show={show} onHide={handleClose} centered>
//         <Modal.Header closeButton>
//           <Modal.Title className="fw-bold">
//             {mode === "create" ? "Create Group" : "Join Existing Group"}
//           </Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           {msg.text && <Alert variant={msg.variant}>{msg.text}</Alert>}

//           {/* Toggle between create/join */}
//           <ToggleButtonGroup
//             type="radio"
//             name="mode"
//             value={mode}
//             onChange={(val) => setMode(val)}
//             className="mb-3 w-100"
//           >
//             <ToggleButton id="tbg-create" value="create" variant="outline-primary">
//               Create
//             </ToggleButton>
//             <ToggleButton id="tbg-join" value="join" variant="outline-secondary">
//               Join
//             </ToggleButton>
//           </ToggleButtonGroup>

//           <Form>
//             {mode === "create" ? (
//               <Form.Group controlId="groupName">
//                 <Form.Label className="fw-semibold">Group Name</Form.Label>
//                 <Form.Control
//                   type="text"
//                   placeholder="Enter group name"
//                   value={groupName}
//                   onChange={(e) => setGroupName(e.target.value)}
//                   className="rounded-pill"
//                 />
//               </Form.Group>
//             ) : (
//               <Form.Group controlId="groupCode">
//                 <Form.Label className="fw-semibold">Group Code</Form.Label>
//                 <Form.Control
//                   type="text"
//                   placeholder="Enter group code"
//                   value={groupCode}
//                   onChange={(e) => setGroupCode(e.target.value)}
//                   className="rounded-pill"
//                 />
//               </Form.Group>
//             )}
//           </Form>
//         </Modal.Body>
//         <Modal.Footer className="d-flex justify-content-between">
//           <Button
//             variant="secondary"
//             onClick={handleClose}
//             className="rounded-pill px-4"
//           >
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

// export default AddGroupModal;




