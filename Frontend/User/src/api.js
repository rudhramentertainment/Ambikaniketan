import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.DEV
    ? "/api"
    : "https://api.shriambikaniketantrust.org/api",
});

export default api;