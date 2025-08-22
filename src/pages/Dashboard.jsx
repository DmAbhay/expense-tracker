import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

// Material UI imports
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
} from "@mui/material";

import AddExpModal from "./AddExpModal";
import AddGroupModal from "./AddGroupModal";
import GroupNotifications from "./GroupNotifications";

export default function Dashboard() {
  const { user, logout, token } = useContext(AuthContext);
  const [expenses, setExpenses] = useState([]);
  const [groups, setGroups] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editedExpense, setEditedExpense] = useState({});
  const [selectedExpense, setSelectedExpense] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);

  // 🔹 delete confirmation states
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // Fetch all expenses
  const fetchExpenses = async () => {
    try {
      const res = await axios.get(
        `http://192.168.6.45:3030/api/expense-tracker/find-all-by-email`,
        {
          params: { email: user?.email },
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setExpenses(res.data);
    } catch (err) {
      console.error("Error fetching expenses:", err);
    }
  };

  // Fetch groups
  const fetchGroups = async () => {
    try {
      const res = await axios.get(
        `http://192.168.6.45:3030/api/expense-tracker/get-all-group-by-email`,
        {
          params: { email: user?.email },
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setGroups(res.data || []);
    } catch (err) {
      console.error("Error fetching groups:", err);
    }
  };

  useEffect(() => {
    if (user?.email) {
      fetchExpenses();
      fetchGroups();
    }
  }, [user]);

  // Helpers
  const getGroupName = (code) => {
    const group = groups.find((g) => g.groupCode === code);
    return group ? group.groupName : code;
  };

  // 🔹 open confirm delete dialog
  const confirmDelete = (id) => {
    setDeleteId(id);
    setOpenDeleteDialog(true);
  };

  // 🔹 perform delete
  const handleConfirmDelete = async () => {
    try {
      await axios.delete(`http://192.168.6.45:3030/api/expense-tracker/${deleteId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setExpenses(expenses.filter((exp) => exp.transId !== deleteId));
    } catch (err) {
      console.error(err);
    } finally {
      setOpenDeleteDialog(false);
      setDeleteId(null);
    }
  };

  const handleEdit = (exp) => {
    setEditingId(exp.transId);
    setEditedExpense({ ...exp });
  };

  const handleSave = async () => {
    try {
      await axios.put(
        `http://192.168.6.45:3030/api/expense-tracker`,
        editedExpense,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEditingId(null);
      fetchExpenses();
    } catch (err) {
      console.error("Error updating:", err);
    }
  };

  const handleView = async (id) => {
    try {
      const res = await axios.get(
        `http://192.168.6.45:3030/api/expense-tracker/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSelectedExpense(res.data);
      setShowViewModal(true);
    } catch (err) {
      console.error("Error fetching expense:", err);
    }
  };

  return (
    <Container sx={{ mt: 10 }}>
      <Grid container justifyContent="center">
        <Grid item xs={12} md={10}>
          <Card sx={{ p: 3, borderRadius: 3, boxShadow: 4 }}>
            <CardContent>
              
              <Grid
                container
                justifyContent="space-between"
                alignItems="center"
                mb={3}
              >
                <Typography variant="h6">Welcome, {user?.email}</Typography>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <GroupNotifications />
                  <Button
                    variant="contained"
                    color="error"
                    onClick={logout}
                    sx={{ borderRadius: 5 }}
                  >
                    Logout
                  </Button>
                </div>
              </Grid>


              <Grid
                container
                justifyContent="space-between"
                alignItems="center"
                mb={3}
              >
                <AddExpModal onSuccess={fetchExpenses} />
                <AddGroupModal />
              </Grid>

              {/* Table */}
              <TableContainer
                component={Paper}
                sx={{
                  maxHeight: 300,
                  borderRadius: 2,
                  "& td, & th": { fontSize: { xs: "0.75rem", sm: "0.875rem" } },
                }}
              >
                <Table stickyHeader size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ width: 60 }}>ID</TableCell>
                      <TableCell sx={{ width: 120 }}>Group</TableCell>
                      <TableCell sx={{ width: 120 }}>Expense</TableCell>
                      <TableCell sx={{ width: 120 }}>Name</TableCell>
                      <TableCell sx={{ width: 120 }}>Date</TableCell>
                      <TableCell sx={{ width: 260 }} align="center">
                        Actions
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {expenses.map((exp) => (
                      <TableRow key={exp.transId} hover>
                        {/* ID */}
                        <TableCell
                          sx={{ width: 60, maxWidth: 60, whiteSpace: "nowrap" }}
                        >
                          {exp.transId}
                        </TableCell>

                        {/* Group */}
                        <TableCell
                          sx={{ width: 120, maxWidth: 120, whiteSpace: "nowrap" }}
                        >
                          {editingId === exp.transId ? (
                            <TextField
                              size="small"
                              value={editedExpense.groupCode}
                              onChange={(e) =>
                                setEditedExpense({
                                  ...editedExpense,
                                  groupCode: e.target.value,
                                })
                              }
                              sx={{ width: "100%" }}
                            />
                          ) : (
                            getGroupName(exp.groupCode)
                          )}
                        </TableCell>

                        {/* Expense */}
                        <TableCell
                          sx={{ width: 120, maxWidth: 120, whiteSpace: "nowrap" }}
                        >
                          {editingId === exp.transId ? (
                            <TextField
                              size="small"
                              type="number"
                              value={editedExpense.expense}
                              onChange={(e) =>
                                setEditedExpense({
                                  ...editedExpense,
                                  expense: e.target.value,
                                })
                              }
                              sx={{ width: "100%" }}
                            />
                          ) : (
                            exp.expense
                          )}
                        </TableCell>

                        {/* Name */}
                        <TableCell
                          sx={{ width: 120, maxWidth: 120, whiteSpace: "nowrap" }}
                        >
                          {editingId === exp.transId ? (
                            <TextField
                              size="small"
                              value={editedExpense.name}
                              onChange={(e) =>
                                setEditedExpense({
                                  ...editedExpense,
                                  name: e.target.value,
                                })
                              }
                              sx={{ width: "100%" }}
                            />
                          ) : (
                            exp.name
                          )}
                        </TableCell>

                        {/* Date */}
                        <TableCell
                          sx={{ width: 120, maxWidth: 120, whiteSpace: "nowrap" }}
                        >
                          {editingId === exp.transId ? (
                            <TextField
                              size="small"
                              type="date"
                              value={editedExpense.date}
                              onChange={(e) =>
                                setEditedExpense({
                                  ...editedExpense,
                                  date: e.target.value,
                                })
                              }
                              sx={{ width: "100%" }}
                            />
                          ) : (
                            exp.date
                          )}
                        </TableCell>

                        {/* Actions */}
                        <TableCell
                          align="center"
                          sx={{
                            width: 260,
                            maxWidth: 260,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {editingId === exp.transId ? (
                            <>
                              <Button
                                variant="contained"
                                color="success"
                                size="small"
                                sx={{ mr: 1 }}
                                onClick={handleSave}
                              >
                                Save
                              </Button>
                              <Button
                                variant="outlined"
                                size="small"
                                onClick={() => setEditingId(null)}
                              >
                                Cancel
                              </Button>
                            </>
                          ) : (
                            <>
                              <Button
                                variant="contained"
                                color="warning"
                                size="small"
                                sx={{ mr: 1 }}
                                onClick={() => handleEdit(exp)}
                              >
                                Update
                              </Button>
                              <Button
                                variant="contained"
                                color="info"
                                size="small"
                                sx={{ mr: 1 }}
                                onClick={() => handleView(exp.transId)}
                              >
                                View
                              </Button>
                              <Button
                                variant="contained"
                                color="error"
                                size="small"
                                onClick={() => confirmDelete(exp.transId)}
                              >
                                Delete
                              </Button>
                            </>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* View Modal */}
      <Dialog
        open={showViewModal}
        onClose={() => setShowViewModal(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Transaction Details</DialogTitle>
        <DialogContent>
          {selectedExpense ? (
            <div>
              <Typography><strong>ID:</strong> {selectedExpense.transId}</Typography>
              <Typography><strong>Email:</strong> {selectedExpense.email}</Typography>
              <Typography><strong>Group:</strong> {getGroupName(selectedExpense.groupCode)}</Typography>
              <Typography><strong>Expense:</strong> {selectedExpense.expense}</Typography>
              <Typography><strong>Name:</strong> {selectedExpense.name}</Typography>
              <Typography><strong>Date:</strong> {selectedExpense.date}</Typography>
              <Typography><strong>Created At:</strong> {selectedExpense.created_at}</Typography>
              <Typography><strong>Updated At:</strong> {selectedExpense.updated_at}</Typography>
            </div>
          ) : (
            <Typography>Loading...</Typography>
          )}
        </DialogContent>
      </Dialog>

      {/* 🔹 Delete Confirmation Dialog */}
      <Dialog
        open={openDeleteDialog}
        onClose={() => setOpenDeleteDialog(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete this expense?
          </Typography>
          <Grid container justifyContent="flex-end" spacing={2} sx={{ mt: 2 }}>
            <Grid item>
              <Button
                variant="outlined"
                onClick={() => setOpenDeleteDialog(false)}
              >
                Cancel
              </Button>
            </Grid>
            <Grid item>
              <Button
                variant="contained"
                color="error"
                onClick={handleConfirmDelete}
              >
                Delete
              </Button>
            </Grid>
          </Grid>
        </DialogContent>
      </Dialog>

    </Container>
  );
}







// import { useContext, useEffect, useState } from "react";
// import axios from "axios";
// import { AuthContext } from "../context/AuthContext";
// import { Container, Row, Col, Card, Button, Table, Form, Modal } from "react-bootstrap";
// import AddExpModal from "./AddExpModal";
// import AddGroupModal from "./AddGroupModal";

// export default function Dashboard() {
//   const { user, logout, token } = useContext(AuthContext);
//   const [expenses, setExpenses] = useState([]);
//   const [groups, setGroups] = useState([]); // store groups
//   const [editingId, setEditingId] = useState(null);
//   const [editedExpense, setEditedExpense] = useState({});
//   const [selectedExpense, setSelectedExpense] = useState(null);
//   const [showViewModal, setShowViewModal] = useState(false);

//   // Fetch all expenses
//   const fetchExpenses = async () => {
//     try {
//       const res = await axios.get(
//         `http://192.168.6.45:3030/api/expense-tracker/find-all-by-email`,
//         {
//           params: { email: user?.email },
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );
//       setExpenses(res.data);
//     } catch (err) {
//       console.error("Error fetching expenses:", err);
//     }
//   };

//   // Fetch all groups for user
//   const fetchGroups = async () => {
//     try {
//       const res = await axios.get(
//         `http://192.168.6.45:3030/api/expense-tracker/get-all-group-by-email`,
//         {
//           params: { email: user?.email },
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );
//       setGroups(res.data || []);
//     } catch (err) {
//       console.error("Error fetching groups:", err);
//     }
//   };

//   useEffect(() => {
//     if (user?.email) {
//       fetchExpenses();
//       fetchGroups();
//     }
//   }, [user]);

//   // Helper: get groupName by groupCode
//   const getGroupName = (code) => {
//     const group = groups.find((g) => g.groupCode === code);
//     return group ? group.groupName : code; // fallback to code
//   };

//   // Delete expense
//   const handleDelete = async (id) => {
//     try {
//       await axios.delete(`http://192.168.6.45:3030/api/expense-tracker/${id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setExpenses(expenses.filter((exp) => exp.transId !== id));
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // Start editing row
//   const handleEdit = (exp) => {
//     setEditingId(exp.transId);
//     setEditedExpense({ ...exp });
//   };

//   // Save update
//   const handleSave = async () => {
//     try {
//       await axios.put(
//         `http://192.168.6.45:3030/api/expense-tracker`,
//         editedExpense,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setEditingId(null);
//       fetchExpenses();
//     } catch (err) {
//       console.error("Error updating:", err);
//     }
//   };

//   // View expense details
//   const handleView = async (id) => {
//     try {
//       const res = await axios.get(`http://192.168.6.45:3030/api/expense-tracker/${id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setSelectedExpense(res.data);
//       setShowViewModal(true);
//     } catch (err) {
//       console.error("Error fetching expense:", err);
//     }
//   };

//   return (
//     <Container className="mt-5 p-5">
//       <Row className="justify-content-center">
//         <Col md={10}>
//           <Card className="p-4 shadow-lg rounded-4">
//             <Card.Body>
//               <div className="d-flex justify-content-between align-items-center mb-4">
//                 <h2 className="mb-0">Welcome, {user?.email}</h2>
//                 <Button variant="danger" onClick={logout} className="rounded-pill">
//                   Logout
//                 </Button>
//               </div>

//               <div className="d-flex justify-content-between align-items-center mb-4">
//                 {/* Pass callback so Dashboard refreshes after new expense */}
//                 <AddExpModal onSuccess={fetchExpenses} />
//                 <AddGroupModal />
//               </div>

//               {/* Scrollable Table with Sticky Header */}
//               <div
//                 style={{
//                   maxHeight: "250px", // Height for 5 rows approx
//                   overflowY: "auto",
//                   display: "block",
//                 }}
//               >
//                 <Table striped bordered hover className="mb-0">
//                   <thead
//                     style={{
//                       position: "sticky",
//                       top: 0,
//                       backgroundColor: "#fff",
//                       zIndex: 100,
//                     }}
//                   >
//                     <tr>
//                       <th>ID</th>
//                       <th>Group</th>
//                       <th>Expense</th>
//                       <th>Name</th>
//                       <th>Date</th>
//                       <th className="text-center">Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {expenses.map((exp) => (
//                       <tr key={exp.transId}>
//                         <td>{exp.transId}</td>
//                         <td>
//                           {editingId === exp.transId ? (
//                             <Form.Control
//                               type="text"
//                               value={editedExpense.groupCode}
//                               onChange={(e) =>
//                                 setEditedExpense({ ...editedExpense, groupCode: e.target.value })
//                               }
//                             />
//                           ) : (
//                             getGroupName(exp.groupCode) // 👈 show groupName here
//                           )}
//                         </td>
//                         <td>
//                           {editingId === exp.transId ? (
//                             <Form.Control
//                               type="number"
//                               value={editedExpense.expense}
//                               onChange={(e) =>
//                                 setEditedExpense({ ...editedExpense, expense: e.target.value })
//                               }
//                             />
//                           ) : (
//                             exp.expense
//                           )}
//                         </td>
//                         <td>
//                           {editingId === exp.transId ? (
//                             <Form.Control
//                               type="text"
//                               value={editedExpense.name}
//                               onChange={(e) =>
//                                 setEditedExpense({ ...editedExpense, name: e.target.value })
//                               }
//                             />
//                           ) : (
//                             exp.name
//                           )}
//                         </td>
//                         <td>
//                           {editingId === exp.transId ? (
//                             <Form.Control
//                               type="text"
//                               value={editedExpense.date}
//                               onChange={(e) =>
//                                 setEditedExpense({ ...editedExpense, date: e.target.value })
//                               }
//                             />
//                           ) : (
//                             exp.date
//                           )}
//                         </td>
//                         <td className="d-flex justify-content-center align-items-center">
//                           {editingId === exp.transId ? (
//                             <div className="d-flex gap-2">
//                               <Button variant="success" size="sm" onClick={handleSave}>
//                                 Save
//                               </Button>
//                               <Button
//                                 variant="secondary"
//                                 size="sm"
//                                 onClick={() => setEditingId(null)}
//                               >
//                                 Cancel
//                               </Button>
//                             </div>
//                           ) : (
//                             <>
//                               <Button
//                                 variant="warning"
//                                 size="sm"
//                                 className="me-2"
//                                 onClick={() => handleEdit(exp)}
//                               >
//                                 Update
//                               </Button>
//                               <Button
//                                 variant="info"
//                                 size="sm"
//                                 className="me-2"
//                                 onClick={() => handleView(exp.transId)}
//                               >
//                                 View
//                               </Button>
//                               <Button
//                                 variant="danger"
//                                 size="sm"
//                                 onClick={() => handleDelete(exp.transId)}
//                               >
//                                 Delete
//                               </Button>
//                             </>
//                           )}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </Table>
//               </div>
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>

//       {/* View Modal */}
//       <Modal show={showViewModal} onHide={() => setShowViewModal(false)}>
//         <Modal.Header closeButton>
//           <Modal.Title>Transaction Details</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           {selectedExpense ? (
//             <div>
//               <p><strong>ID:</strong> {selectedExpense.transId}</p>
//               <p><strong>Email:</strong> {selectedExpense.email}</p>
//               <p><strong>Group:</strong> {getGroupName(selectedExpense.groupCode)}</p>
//               <p><strong>Expense:</strong> {selectedExpense.expense}</p>
//               <p><strong>Name:</strong> {selectedExpense.name}</p>
//               <p><strong>Date:</strong> {selectedExpense.date}</p>
//               <p><strong>Created At:</strong> {selectedExpense.created_at}</p>
//               <p><strong>Updated At:</strong> {selectedExpense.updated_at}</p>
//             </div>
//           ) : (
//             <p>Loading...</p>
//           )}
//         </Modal.Body>
//       </Modal>
//     </Container>
//   );
// }









