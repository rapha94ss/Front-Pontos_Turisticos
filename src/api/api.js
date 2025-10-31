import axios from "axios";

const api = axios.create({
  baseURL: "https://localhost:7149/api",
  // Ajuste timeout se desejar
  timeout: 10000
});

export default api;