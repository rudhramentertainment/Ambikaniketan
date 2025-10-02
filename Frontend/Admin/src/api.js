import axios from "axios";

const api = axios.create({
     baseURL : "http://localhost:8000/api",
      // baseURL : "https://api.shriambikaniketantrust.org/api",
    withCredentials: true, // ✅ important
});

export default api