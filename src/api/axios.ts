import axios from "axios";

const api = axios.create({
  baseURL: "https://library-backend-production-b9cf.up.railway.app/api",
});

export default api;
