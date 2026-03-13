import axios from "axios";

const api = axios.create({
      //  baseURL : "https://api.shriambikaniketantrust.org/api"
     //   baseURL : "https://ambikaniketanbackend-5.onrender.com/api"
        baseURL : "http://localhost:8000/api"

});

export default api