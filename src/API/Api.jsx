import axios from "axios";

// LOCAL
// export const CHAT_API_URL = "http://localhost:4000/api";
// export const SOCKET_URL = "http://localhost:4000";
// export const IMAGE_URL = "http://localhost:4000/uploads/";

// LIVE 
export const CHAT_API_URL = "https://api.ataloptical.org/api";
export const SOCKET_URL = "https://api.ataloptical.org";
export const IMAGE_URL = "https://api.ataloptical.org/uploads/";


const API = axios.create({
  baseURL: CHAT_API_URL,
  withCredentials: true,
});

// Attach the saved login token to every request, including pages opened in a
// new tab (e.g. the manifest viewer) before AuthContext has run.
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token && !config.headers?.Authorization) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;