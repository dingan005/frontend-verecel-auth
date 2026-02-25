import axios from "axios";

const api = axios.create({
  baseURL: "https://backend-sample-render-auth.onrender.com/api",
});

export default api;
