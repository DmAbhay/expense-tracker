import axios from "axios";

const API = axios.create({
  baseURL: "http://192.168.6.45:3030/api",
  withCredentials: true, // 👈 allow cookies to be sent/received
});

// Attach accessToken from memory (React Context)
export function attachToken(accessToken) {
  API.interceptors.request.use((config) => {
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  });
}

export default API;
