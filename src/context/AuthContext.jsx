
// src/context/AuthContext.jsx
import { createContext, useState, useEffect } from "react";
import axios from "axios";

// ✅ Always send cookies (refresh token in HttpOnly cookie)
axios.defaults.withCredentials = true;
axios.defaults.baseURL = "http://localhost:3030";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [accessToken, setAccessToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ------------------ LOGIN ------------------
  const login = async (email, password) => {
    const response = await axios.post("/api/auth/login", { email, password });
    setAccessToken(response.data.accessToken);

    // decode email/username from JWT
    const [, payload] = response.data.accessToken.split(".");
    const { sub: emailFromToken } = JSON.parse(atob(payload));
    setUser({ email: emailFromToken });
  };

  // ------------------ LOGOUT ------------------
  const logout = async () => {
    try {
      await axios.post("/api/auth/logout"); // clear refresh cookie on backend
    } catch (e) {
      console.error("Logout failed:", e);
    }
    setAccessToken(null);
    setUser(null);
  };

  // ------------------ REFRESH ACCESS TOKEN ------------------
  const refreshAccessToken = async () => {
    try {
      const response = await axios.post("/api/auth/refresh", {});
      const newToken = response.data.accessToken;
      setAccessToken(newToken);

      // decode email from token
      const [, payload] = newToken.split(".");
      const { sub: emailFromToken } = JSON.parse(atob(payload));
      setUser({ email: emailFromToken });

      return newToken;
    } catch (err) {
      logout();
      throw err;
    }
  };

  // ------------------ AUTO LOGIN ON PAGE LOAD ------------------
  useEffect(() => {
    (async () => {
      try {
        await refreshAccessToken(); // check refresh cookie
      } catch {
        // no valid refresh token, stay logged out
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // ------------------ AXIOS INTERCEPTOR ------------------
  useEffect(() => {
    const interceptor = axios.interceptors.request.use(
      async (config) => {
        if (!accessToken) return config;

        // check expiration
        const [, payload] = accessToken.split(".");
        const { exp } = JSON.parse(atob(payload));
        const isExpired = Date.now() >= exp * 1000;

        if (isExpired) {
          const newToken = await refreshAccessToken();
          config.headers["Authorization"] = `Bearer ${newToken}`;
        } else {
          config.headers["Authorization"] = `Bearer ${accessToken}`;
        }

        return config;
      },
      (error) => Promise.reject(error)
    );

    // cleanup interceptor
    return () => axios.interceptors.request.eject(interceptor);
  }, [accessToken]);

  // ------------------ RENDER ------------------
  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <AuthContext.Provider value={{ user, accessToken, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};


























// import { createContext, useState, useEffect } from "react";
// import axios from "axios";

// export const AuthContext = createContext();

// axios.defaults.withCredentials = true; // send cookies automatically
// axios.defaults.baseURL = "http://localhost:3030";

// export const AuthProvider = ({ children }) => {
//   const [accessToken, setAccessToken] = useState(null);
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true); // wait until we check refresh

//   const login = async (email, password) => {
//     const response = await axios.post("/api/auth/login", { email, password });
//     setAccessToken(response.data.accessToken);
//     setUser({ email });
//   };

//   const logout = () => {
//     setAccessToken(null);
//     setUser(null);
//   };

//   const refreshAccessToken = async () => {
//     try {
//       const response = await axios.post("/api/auth/refresh");
//       setAccessToken(response.data.accessToken);

//       // decode username/email from token
//       const [, payload] = response.data.accessToken.split(".");
//       const { sub: email } = JSON.parse(atob(payload));
//       setUser({ email });

//       return response.data.accessToken;
//     } catch (err) {
//       logout();
//       throw err;
//     }
//   };

//   // 🔹 Run once when app starts
//   useEffect(() => {
//     (async () => {
//       try {
//         await refreshAccessToken();
//       } catch {
//         // no valid refresh token
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, []);

//   // Axios interceptor for auto refresh
//   axios.interceptors.request.use(
//     async (config) => {
//       if (!accessToken) return config;

//       // decode expiration
//       const [, payload] = accessToken.split(".");
//       const { exp } = JSON.parse(atob(payload));
//       const isExpired = Date.now() >= exp * 1000;

//       if (isExpired) {
//         const newToken = await refreshAccessToken();
//         config.headers["Authorization"] = `Bearer ${newToken}`;
//       } else {
//         config.headers["Authorization"] = `Bearer ${accessToken}`;
//       }

//       return config;
//     },
//     (error) => Promise.reject(error)
//   );

//   if (loading) {
//     return <div>Loading...</div>; // wait until refresh check finishes
//   }

//   return (
//     <AuthContext.Provider value={{ user, accessToken, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };
