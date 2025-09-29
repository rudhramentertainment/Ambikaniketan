import axios from "axios";

const api = axios.create({
    baseURL : "http://localhost:8000/api",
    //  baseURL : "https://ambikaniketanbackend-5.onrender.com/api"
    withCredentials: true, // ✅ important
});

export default api