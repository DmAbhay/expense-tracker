import { useEffect, useRef, useState } from "react";
import SockJS from "sockjs-client";
import Stomp from "stompjs";
import {
  Badge,
  IconButton,
  Menu,
  MenuItem,
  Typography,
  Divider,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";

const GROUPS = ["GROUP1", "GROUP2", "GROUP3", "GROUP4", "GROUP5"];

export default function GroupNotifications() {
  const [messages, setMessages] = useState({});
  const [anchorEl, setAnchorEl] = useState(null);
  const [unread, setUnread] = useState(true); // track unread state
  const stompClientRef = useRef(null);

  // useEffect(() => {
  //   const socket = new SockJS("http://localhost:9090/ws");
  //   const stomp = Stomp.over(socket);
  //   stomp.debug = () => {};

  //   stomp.connect({}, () => {
  //     console.log("✅ Connected to WebSocket");
  //     stompClientRef.current = stomp;

  //     // Subscribe to ALL groups
  //     GROUPS.forEach((g) => {
  //       stomp.subscribe(`/topic/groups/${g}`, (msg) => {
  //         if (msg.body) {
  //           const notification = JSON.parse(msg.body);
  //           setMessages((prev) => ({
  //             ...prev,
  //             [g]: [...(prev[g] || []), notification],
  //           }));
  //           setUnread(true); // mark as unread when new comes in
  //         }
  //       });
  //     });
  //   });

  //   return () => {
  //     if (stompClientRef.current?.connected) {
  //       stompClientRef.current.disconnect(() =>
  //         console.log("🔌 Disconnected")
  //       );
  //     }
  //   };
  // }, []);


  useEffect(() => {
    if (stompClientRef.current) return; // ✅ prevent double init

    const socket = new SockJS("http://localhost:9090/ws");
    const stomp = Stomp.over(socket);
    stomp.debug = () => { };

    stomp.connect({}, () => {
      console.log("✅ Connected to WebSocket");
      stompClientRef.current = stomp;

      // Subscribe to ALL groups
      GROUPS.forEach((g) => {
        stomp.subscribe(`/topic/groups/${g}`, (msg) => {
          if (msg.body) {
            const notification = JSON.parse(msg.body);
            setMessages((prev) => ({
              ...prev,
              [g]: [...(prev[g] || []), notification],
            }));
            setUnread(true);
          }
        });
      });
    });

    return () => {
      if (stompClientRef.current?.connected) {
        stompClientRef.current.disconnect(() =>
          console.log("🔌 Disconnected")
        );
        stompClientRef.current = null; // reset ref
      }
    };
  }, []);


  const totalCount = Object.values(messages).reduce(
    (acc, arr) => acc + arr.length,
    0
  );

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
    setUnread(false); // user opened, clear badge
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div>
      {/* Notification Bell with Badge */}
      <IconButton color="inherit" onClick={handleOpen}>
        <Badge badgeContent={unread ? totalCount : 0} color="error">
          <NotificationsIcon />
        </Badge>
      </IconButton>

      {/* Dropdown with messages (expand left) */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        PaperProps={{
          style: { maxHeight: 300, width: "350px" },
        }}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <Typography sx={{ p: 1, fontWeight: "bold" }}>
          🔔 Notifications
        </Typography>
        <Divider />
        {totalCount === 0 ? (
          <MenuItem>No new notifications</MenuItem>
        ) : (
          Object.entries(messages).map(([group, groupMsgs]) => (
            <div key={group}>
              <Typography
                variant="body2"
                sx={{ px: 2, pt: 1, fontWeight: "bold", color: "primary.main" }}
              >
                {group}
              </Typography>
              {groupMsgs.map((msg, i) => (
                <MenuItem key={i} sx={{ whiteSpace: "normal" }}>
                  <Typography
                    variant="body2"
                    sx={{ whiteSpace: "normal", wordBreak: "break-word" }}
                  >
                    <strong>{msg.sender || "Message"}:</strong>{" "}
                    {msg.message || JSON.stringify(msg)}
                  </Typography>
                </MenuItem>
              ))}
              <Divider />
            </div>
          ))
        )}
      </Menu>
    </div>
  );
}







// import { useEffect, useRef, useState } from "react";
// import SockJS from "sockjs-client";
// import Stomp from "stompjs";
// import {
//   Badge,
//   IconButton,
//   Menu,
//   MenuItem,
//   Typography,
//   Divider,
// } from "@mui/material";
// import NotificationsIcon from "@mui/icons-material/Notifications";

// const GROUPS = ["GROUP1", "GROUP2", "GROUP3", "GROUP4", "GROUP5"];

// export default function GroupNotifications() {
//   const [messages, setMessages] = useState({});
//   const [anchorEl, setAnchorEl] = useState(null);
//   const stompClientRef = useRef(null);

//   useEffect(() => {
//     const socket = new SockJS("http://localhost:9090/ws");
//     const stomp = Stomp.over(socket);
//     stomp.debug = () => {};

//     stomp.connect({}, () => {
//       console.log("✅ Connected to WebSocket");
//       stompClientRef.current = stomp;

//       // Subscribe to ALL groups
//       GROUPS.forEach((g) => {
//         stomp.subscribe(`/topic/groups/${g}`, (msg) => {
//           if (msg.body) {
//             const notification = JSON.parse(msg.body);
//             setMessages((prev) => ({
//               ...prev,
//               [g]: [...(prev[g] || []), notification],
//             }));
//           }
//         });
//       });
//     });

//     return () => {
//       if (stompClientRef.current?.connected) {
//         stompClientRef.current.disconnect(() =>
//           console.log("🔌 Disconnected")
//         );
//       }
//     };
//   }, []);

//   const totalCount = Object.values(messages).reduce(
//     (acc, arr) => acc + arr.length,
//     0
//   );

//   const handleOpen = (event) => {
//     setAnchorEl(event.currentTarget);
//   };
//   const handleClose = () => {
//     setAnchorEl(null);
//   };

//   return (
//     <div>
//       {/* Notification Bell with Badge */}
//       <IconButton color="inherit" onClick={handleOpen}>
//         <Badge badgeContent={totalCount} color="error">
//           <NotificationsIcon />
//         </Badge>
//       </IconButton>

//       {/* Dropdown with messages (expand left) */}
//       <Menu
//         anchorEl={anchorEl}
//         open={Boolean(anchorEl)}
//         onClose={handleClose}
//         PaperProps={{
//           style: { maxHeight: 300, width: "350px" },
//         }}
//         anchorOrigin={{
//           vertical: "bottom",
//           horizontal: "left", // anchor position
//         }}
//         transformOrigin={{
//           vertical: "top",
//           horizontal: "right", // menu grows to left
//         }}
//       >
//         <Typography sx={{ p: 1, fontWeight: "bold" }}>
//           🔔 Notifications
//         </Typography>
//         <Divider />
//         {totalCount === 0 ? (
//           <MenuItem>No new notifications</MenuItem>
//         ) : (
//           Object.entries(messages).map(([group, groupMsgs]) => (
//             <div key={group}>
//               <Typography
//                 variant="body2"
//                 sx={{ px: 2, pt: 1, fontWeight: "bold", color: "primary.main" }}
//               >
//                 {group}
//               </Typography>
//               {groupMsgs.map((msg, i) => (
//                 <MenuItem key={i}>
//                   <strong>{msg.sender || "Message"}:</strong>{" "}
//                   {msg.message || JSON.stringify(msg)}
//                 </MenuItem>
//               ))}
//               <Divider />
//             </div>
//           ))
//         )}
//       </Menu>
//     </div>
//   );
// }









// import { useEffect, useRef, useState } from "react";
// import SockJS from "sockjs-client";
// import Stomp from "stompjs";
// import {
//   Badge,
//   IconButton,
//   Menu,
//   MenuItem,
//   Typography,
//   Divider,
// } from "@mui/material";
// import NotificationsIcon from "@mui/icons-material/Notifications";

// const GROUPS = ["GROUP1", "GROUP2", "GROUP3", "GROUP4", "GROUP5"];

// export default function GroupNotifications() {
//   const [messages, setMessages] = useState({}); // {GROUP1: [..], GROUP2: [..]}
//   const [anchorEl, setAnchorEl] = useState(null);
//   const stompClientRef = useRef(null);

//   useEffect(() => {
//     const socket = new SockJS("http://localhost:9090/ws");
//     const stomp = Stomp.over(socket);
//     stomp.debug = () => {};

//     stomp.connect({}, () => {
//       console.log("✅ Connected to WebSocket");
//       stompClientRef.current = stomp;

//       // Subscribe to ALL groups
//       GROUPS.forEach((g) => {
//         stomp.subscribe(`/topic/groups/${g}`, (msg) => {
//           if (msg.body) {
//             const notification = JSON.parse(msg.body);
//             setMessages((prev) => ({
//               ...prev,
//               [g]: [...(prev[g] || []), notification],
//             }));
//           }
//         });
//       });
//     });

//     return () => {
//       if (stompClientRef.current?.connected) {
//         stompClientRef.current.disconnect(() =>
//           console.log("🔌 Disconnected")
//         );
//       }
//     };
//   }, []);

//   // Total unread count
//   const totalCount = Object.values(messages).reduce(
//     (acc, arr) => acc + arr.length,
//     0
//   );

//   const handleOpen = (event) => {
//     setAnchorEl(event.currentTarget);
//   };
//   const handleClose = () => {
//     setAnchorEl(null);
//   };

//   return (
//     <div>
//       {/* Notification Bell with Badge */}
//       <IconButton color="inherit" onClick={handleOpen}>
//         <Badge badgeContent={totalCount} color="error">
//           <NotificationsIcon />
//         </Badge>
//       </IconButton>

//       {/* Dropdown with messages */}
//       <Menu
//         anchorEl={anchorEl}
//         open={Boolean(anchorEl)}
//         onClose={handleClose}
//         PaperProps={{
//           style: { maxHeight: 300, width: "350px" },
//         }}
//       >
//         <Typography sx={{ p: 1, fontWeight: "bold" }}>
//           🔔 Notifications
//         </Typography>
//         <Divider />
//         {totalCount === 0 ? (
//           <MenuItem>No new notifications</MenuItem>
//         ) : (
//           Object.entries(messages).map(([group, groupMsgs]) => (
//             <div key={group}>
//               <Typography
//                 variant="body2"
//                 sx={{ px: 2, pt: 1, fontWeight: "bold", color: "primary.main" }}
//               >
//                 {group}
//               </Typography>
//               {groupMsgs.map((msg, i) => (
//                 <MenuItem key={i}>
//                   <strong>{msg.sender || "Message"}:</strong>{" "}
//                   {msg.message || JSON.stringify(msg)}
//                 </MenuItem>
//               ))}
//               <Divider />
//             </div>
//           ))
//         )}
//       </Menu>
//     </div>
//   );
// }






// import { useEffect, useRef, useState } from "react";
// import SockJS from "sockjs-client";
// import Stomp from "stompjs";

// const GROUPS = ["GROUP1", "GROUP2", "GROUP3", "GROUP4", "GROUP5"];

// export default function GroupNotifications() {
//   const [messages, setMessages] = useState({}); // store messages per group
//   const [group, setGroup] = useState(""); // currently viewed group
//   const stompClientRef = useRef(null);

//   useEffect(() => {
//     const socket = new SockJS("http://localhost:9090/ws");
//     const stomp = Stomp.over(socket);
//     stomp.debug = () => {}; // silence logs

//     stomp.connect({}, () => {
//       console.log("✅ Connected to WebSocket");
//       stompClientRef.current = stomp;

//       // Subscribe to ALL groups
//       GROUPS.forEach((g) => {
//         stomp.subscribe(`/topic/groups/${g}`, (msg) => {
//           if (msg.body) {
//             const notification = JSON.parse(msg.body);
//             console.log(`📩 Received for ${g}:`, notification);

//             setMessages((prev) => ({
//               ...prev,
//               [g]: [...(prev[g] || []), notification],
//             }));
//           }
//         });
//       });
//     });

//     return () => {
//       if (stompClientRef.current && stompClientRef.current.connected) {
//         stompClientRef.current.disconnect(() =>
//           console.log("🔌 Disconnected")
//         );
//       }
//     };
//   }, []);

//   const currentMessages = messages[group] || [];

//   return (
//     <div style={{ padding: "1rem", border: "1px solid #ccc", width: "500px" }}>
//       <h3>🔔 Group Notifications</h3>

//       <div style={{ marginBottom: "1rem" }}>
//         <input
//           type="text"
//           placeholder="Enter group (e.g., GROUP1)"
//           value={group}
//           onChange={(e) => setGroup(e.target.value)}
//           style={{ marginRight: "0.5rem" }}
//         />
//       </div>

//       {group ? (
//         <>
//           <p>📡 Viewing messages for: <b>{group}</b></p>
//           {currentMessages.length === 0 ? (
//             <p>No messages yet...</p>
//           ) : (
//             <ul>
//               {currentMessages.map((msg, i) => (
//                 <li key={i}>
//                   <strong>{msg.sender || "Message"}:</strong>{" "}
//                   {msg.message || JSON.stringify(msg)}
//                 </li>
//               ))}
//             </ul>
//           )}
//         </>
//       ) : (
//         <p>Enter a group name to view its notifications.</p>
//       )}
//     </div>
//   );
// }



